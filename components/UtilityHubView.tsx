
import React, { useState, useRef, useEffect } from 'react';
import { 
    CalculatorIcon, ScaleIcon, CropIcon, PercentIcon, 
    RefreshCwIcon, DownloadIcon, ImageIcon, Trash2Icon 
} from './icons';

type UtilityCategory = 'calculators' | 'converters' | 'image' | 'text';
type UtilityTool = 
    // Calculators
    'age-calc' | 'bmi-calc' | 'gst-calc' |
    // Converters
    'length-conv' | 'weight-conv' | 'temp-conv' |
    // Image
    'image-resize' | 'image-compress';

const UTILITIES = {
    calculators: { label: 'Calculators', icon: CalculatorIcon, tools: ['age-calc', 'bmi-calc', 'gst-calc'] },
    converters: { label: 'Converters', icon: RefreshCwIcon, tools: ['length-conv', 'weight-conv', 'temp-conv'] },
    image: { label: 'Image Tools', icon: ImageIcon, tools: ['image-resize'] }
};

export const UtilityHubView: React.FC = () => {
    const [activeTool, setActiveTool] = useState<UtilityTool>('age-calc');
    
    // --- State for Calculators ---
    const [calcResult, setCalcResult] = useState<string>('');
    // Age
    const [dob, setDob] = useState('');
    // BMI
    const [weight, setWeight] = useState('');
    const [height, setHeight] = useState('');
    // GST
    const [amount, setAmount] = useState('');
    const [gstRate, setGstRate] = useState('18');

    // --- State for Converters ---
    const [convInput, setConvInput] = useState('');
    const [convFrom, setConvFrom] = useState('');
    const [convTo, setConvTo] = useState('');
    const [convResult, setConvResult] = useState('');

    // --- State for Image Tools ---
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [resizeWidth, setResizeWidth] = useState('');
    const [resizeHeight, setResizeHeight] = useState('');
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // --- Calculator Logic ---
    const calculateAge = () => {
        if (!dob) return;
        const birthDate = new Date(dob);
        const today = new Date();
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) age--;
        setCalcResult(`${age} years old`);
    };

    const calculateBMI = () => {
        const w = parseFloat(weight);
        const h = parseFloat(height) / 100; // cm to m
        if (w && h) {
            const bmi = (w / (h * h)).toFixed(2);
            let status = '';
            if (parseFloat(bmi) < 18.5) status = 'Underweight';
            else if (parseFloat(bmi) < 25) status = 'Normal';
            else if (parseFloat(bmi) < 30) status = 'Overweight';
            else status = 'Obese';
            setCalcResult(`BMI: ${bmi} (${status})`);
        }
    };

    const calculateGST = () => {
        const amt = parseFloat(amount);
        const rate = parseFloat(gstRate);
        if (amt && rate) {
            const gst = (amt * rate) / 100;
            const total = amt + gst;
            setCalcResult(`GST: ₹${gst.toFixed(2)} | Total: ₹${total.toFixed(2)}`);
        }
    };

    // --- Converter Logic ---
    useEffect(() => {
        if (!convInput || !convFrom || !convTo) {
            setConvResult('');
            return;
        }
        const val = parseFloat(convInput);
        if (isNaN(val)) return;

        let res = 0;
        // Simple conversion logic (expand as needed)
        if (activeTool === 'length-conv') {
            // Base unit: meters
            const factors: Record<string, number> = { m: 1, cm: 0.01, km: 1000, inch: 0.0254, ft: 0.3048 };
            res = val * factors[convFrom] / factors[convTo];
        } else if (activeTool === 'weight-conv') {
            // Base unit: kg
            const factors: Record<string, number> = { kg: 1, g: 0.001, lb: 0.453592, oz: 0.0283495 };
            res = val * factors[convFrom] / factors[convTo];
        } else if (activeTool === 'temp-conv') {
            if (convFrom === 'c' && convTo === 'f') res = (val * 9/5) + 32;
            else if (convFrom === 'f' && convTo === 'c') res = (val - 32) * 5/9;
            else res = val;
        }
        setConvResult(res.toFixed(4));
    }, [convInput, convFrom, convTo, activeTool]);

    // --- Image Logic ---
    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
            // Get original dimensions
            const img = new Image();
            img.onload = () => {
                setResizeWidth(img.width.toString());
                setResizeHeight(img.height.toString());
            };
            img.src = URL.createObjectURL(file);
        }
    };

    const processImage = () => {
        if (!selectedImage || !canvasRef.current || !resizeWidth || !resizeHeight) return;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const img = new Image();
        img.onload = () => {
            canvas.width = parseInt(resizeWidth);
            canvas.height = parseInt(resizeHeight);
            ctx?.drawImage(img, 0, 0, canvas.width, canvas.height);
        };
        img.src = URL.createObjectURL(selectedImage);
    };

    const downloadImage = () => {
        if (!canvasRef.current) return;
        const link = document.createElement('a');
        link.download = 'resized-image.png';
        link.href = canvasRef.current.toDataURL();
        link.click();
    };

    const renderToolContent = () => {
        switch (activeTool) {
            case 'age-calc':
                return (
                    <div className="space-y-4">
                        <label className="block text-sm font-bold text-secondary">Date of Birth</label>
                        <input type="date" className="input-field" value={dob} onChange={e => setDob(e.target.value)} />
                        <button onClick={calculateAge} className="btn-primary w-full">Calculate Age</button>
                        {calcResult && <div className="p-4 bg-accent/10 text-accent font-bold rounded-xl text-center text-xl">{calcResult}</div>}
                    </div>
                );
            case 'bmi-calc':
                return (
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-bold text-secondary">Weight (kg)</label>
                                <input type="number" className="input-field" value={weight} onChange={e => setWeight(e.target.value)} />
                            </div>
                            <div>
                                <label className="block text-sm font-bold text-secondary">Height (cm)</label>
                                <input type="number" className="input-field" value={height} onChange={e => setHeight(e.target.value)} />
                            </div>
                        </div>
                        <button onClick={calculateBMI} className="btn-primary w-full">Calculate BMI</button>
                        {calcResult && <div className="p-4 bg-accent/10 text-accent font-bold rounded-xl text-center text-xl">{calcResult}</div>}
                    </div>
                );
            case 'gst-calc':
                return (
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-bold text-secondary">Amount (₹)</label>
                            <input type="number" className="input-field" value={amount} onChange={e => setAmount(e.target.value)} />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-secondary">GST Rate (%)</label>
                            <select className="input-field" value={gstRate} onChange={e => setGstRate(e.target.value)}>
                                <option value="5">5%</option>
                                <option value="12">12%</option>
                                <option value="18">18%</option>
                                <option value="28">28%</option>
                            </select>
                        </div>
                        <button onClick={calculateGST} className="btn-primary w-full">Calculate GST</button>
                        {calcResult && <div className="p-4 bg-accent/10 text-accent font-bold rounded-xl text-center text-xl">{calcResult}</div>}
                    </div>
                );
            case 'length-conv':
            case 'weight-conv':
            case 'temp-conv':
                const units = activeTool === 'length-conv' ? ['m', 'cm', 'km', 'ft', 'inch'] : 
                              activeTool === 'weight-conv' ? ['kg', 'g', 'lb', 'oz'] : ['c', 'f'];
                return (
                    <div className="space-y-4">
                        <input type="number" className="input-field text-xl" placeholder="Value" value={convInput} onChange={e => setConvInput(e.target.value)} />
                        <div className="grid grid-cols-[1fr,auto,1fr] gap-2 items-center">
                            <select className="input-field" value={convFrom} onChange={e => setConvFrom(e.target.value)}>
                                <option value="">From</option>
                                {units.map(u => <option key={u} value={u}>{u.toUpperCase()}</option>)}
                            </select>
                            <span className="text-secondary font-bold">=</span>
                            <select className="input-field" value={convTo} onChange={e => setConvTo(e.target.value)}>
                                <option value="">To</option>
                                {units.map(u => <option key={u} value={u}>{u.toUpperCase()}</option>)}
                            </select>
                        </div>
                        {convResult && <div className="p-4 bg-green-50 text-green-700 font-bold rounded-xl text-center text-2xl">{convResult}</div>}
                    </div>
                );
            case 'image-resize':
                return (
                    <div className="space-y-6">
                        <div className="border-2 border-dashed border-border-secondary rounded-2xl p-8 text-center hover:bg-hover-subtle transition-colors cursor-pointer relative">
                            <input type="file" accept="image/*" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" />
                            <ImageIcon className="w-12 h-12 text-secondary mx-auto mb-2" />
                            <p className="text-sm text-secondary font-medium">Click or Drop Image Here</p>
                        </div>

                        {selectedImage && (
                            <div className="space-y-4">
                                <div className="flex gap-4">
                                    <div className="flex-1">
                                        <label className="block text-xs font-bold text-secondary mb-1 uppercase">Width (px)</label>
                                        <input type="number" className="input-field" value={resizeWidth} onChange={e => setResizeWidth(e.target.value)} />
                                    </div>
                                    <div className="flex-1">
                                        <label className="block text-xs font-bold text-secondary mb-1 uppercase">Height (px)</label>
                                        <input type="number" className="input-field" value={resizeHeight} onChange={e => setResizeHeight(e.target.value)} />
                                    </div>
                                </div>
                                <button onClick={processImage} className="btn-primary w-full">Resize Image</button>
                                
                                <div className="border border-border-primary rounded-xl overflow-hidden bg-white/50 flex justify-center p-2 relative group">
                                    <canvas ref={canvasRef} className="max-w-full h-auto" />
                                    <button onClick={downloadImage} className="absolute bottom-4 right-4 p-3 bg-white shadow-xl rounded-full text-accent hover:scale-110 transition-transform">
                                        <DownloadIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="flex h-full bg-app overflow-hidden">
            <style>{`
                .input-field {
                    width: 100%;
                    background-color: var(--surface);
                    border: 1px solid var(--border-secondary);
                    color: var(--text-primary);
                    border-radius: 0.75rem;
                    padding: 0.75rem 1rem;
                    font-weight: 500;
                    outline: none;
                    transition: all 0.2s;
                }
                .input-field:focus {
                    border-color: var(--accent);
                    box-shadow: 0 0 0 3px var(--accent-light);
                }
                .btn-primary {
                    background-color: var(--accent);
                    color: white;
                    font-weight: 700;
                    padding: 0.75rem;
                    border-radius: 0.75rem;
                    transition: all 0.2s;
                }
                .btn-primary:hover {
                    transform: translateY(-1px);
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                }
            `}</style>
            
            <aside className="w-72 bg-surface border-r border-border-primary flex-col hidden md:flex overflow-y-auto">
                <div className="p-6 border-b border-border-primary">
                    <h2 className="text-xl font-black text-primary tracking-tight flex items-center gap-2">
                        <CalculatorIcon className="w-6 h-6 text-fuchsia-600" />
                        Sadhan Kendra
                    </h2>
                    <p className="text-xs text-secondary mt-1 font-medium">Utility Tools Suite</p>
                </div>
                <div className="p-4 space-y-6">
                    {Object.entries(UTILITIES).map(([key, cat]) => (
                        <div key={key}>
                            <h3 className="px-3 text-xs font-black text-tertiary uppercase tracking-widest mb-3 flex items-center gap-2">
                                <cat.icon className="w-4 h-4" /> {cat.label}
                            </h3>
                            <div className="space-y-1">
                                {cat.tools.map((toolId) => (
                                    <button
                                        key={toolId}
                                        onClick={() => { setActiveTool(toolId as UtilityTool); setCalcResult(''); setConvResult(''); }}
                                        className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                                            activeTool === toolId 
                                            ? 'bg-fuchsia-50 text-fuchsia-700 shadow-sm' 
                                            : 'text-secondary hover:bg-hover-subtle hover:text-primary'
                                        }`}
                                    >
                                        {toolId.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </aside>

            <main className="flex-grow flex flex-col h-full bg-app/50 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
                <div className="flex-grow flex items-center justify-center p-6 overflow-y-auto">
                    <div className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl rounded-[2.5rem] p-8 animate-in zoom-in-95 duration-300">
                        <h2 className="text-2xl font-black text-primary mb-6 text-center capitalize">
                            {activeTool.replace(/-/g, ' ')}
                        </h2>
                        {renderToolContent()}
                    </div>
                </div>
            </main>
        </div>
    );
};
