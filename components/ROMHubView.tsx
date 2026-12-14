import React, { useState, useEffect, useRef } from 'react';
import {
  SearchIcon, DownloadIcon, CpuIcon, StarIcon,
  ArrowLeftIcon, PlayIcon, LayersIcon, XIcon
} from './icons';

interface ROMAsset {
  id: string;
  name: string;
  console: string;
  size: string;
  region: string;
  rating: number;
  downloads: string;
  description: string;
  releaseDate: string;
}

const consoleCategories = ['All', 'Nintendo DS', 'Gameboy Advance', 'PlayStation Portable', 'Nintendo 64', 'Built-In Arcade'];

const romDatabase: ROMAsset[] = [
  { id: 'r1', name: 'Pokémon Emerald Version', console: 'Gameboy Advance', size: '16 MB', region: 'USA', rating: 4.9, downloads: '12.5M', description: 'Classic Gen 3 RPG with Battle Frontier.', releaseDate: '2004' },
  { id: 'r2', name: 'Super Mario 64', console: 'Nintendo 64', size: '12 MB', region: 'Global', rating: 4.9, downloads: '8.2M', description: 'Iconic 3D platformer.', releaseDate: '1996' },
  { id: 'r3', name: 'The Legend of Zelda: Ocarina of Time', console: 'Nintendo 64', size: '32 MB', region: 'USA', rating: 5.0, downloads: '9.1M', description: 'Timeless action-adventure classic.', releaseDate: '1998' },
  { id: 'r4', name: 'Mario Kart DS', console: 'Nintendo DS', size: '64 MB', region: 'Global', rating: 4.8, downloads: '10.2M', description: 'Retro handheld kart racing.', releaseDate: '2005' },
  { id: 'r5', name: 'Retro Brick Breaker (Playable)', console: 'Built-In Arcade', size: 'In-Browser', region: 'Global', rating: 4.9, downloads: 'Live', description: 'Playable HTML5 retro brick breaker cartridge directly in your browser.', releaseDate: '2026' },
];

export const ROMHubView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedConsole, setSelectedConsole] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedROM, setSelectedROM] = useState<ROMAsset | null>(null);
  const [showEmulator, setShowEmulator] = useState(false);
  const [showBiosInfo, setShowBiosInfo] = useState(false);

  // Playable Retro Brick Breaker state
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameOver, setGameOver] = useState(false);
  const [resetTick, setResetTick] = useState(0);

  useEffect(() => {
    if (!showEmulator) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let paddleX = (canvas.width - 80) / 2;
    const paddleW = 80;
    let ballX = canvas.width / 2;
    let ballY = canvas.height - 40;
    let dx = 3.2;
    let dy = -3.2;
    let localScore = 0;
    let localLives = 3;
    let active = true;
    let raf = 0;

    const cols = 7;
    const rows = 4;
    const bricks = Array.from({ length: rows }, (_, r) =>
      Array.from({ length: cols }, (_, c) => ({ x: 18 + c * 70, y: 36 + r * 24, alive: true }))
    );

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
      paddleX = Math.max(0, Math.min(canvas.width - paddleW, x - paddleW / 2));
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') paddleX = Math.max(0, paddleX - 24);
      if (e.key === 'ArrowRight') paddleX = Math.min(canvas.width - paddleW, paddleX + 24);
    };
    canvas.addEventListener('pointermove', onMove);
    window.addEventListener('keydown', onKey);

    setScore(0);
    setLives(3);
    setGameOver(false);

    const step = () => {
      if (!active) return;
      ctx.fillStyle = '#09090d';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const b = bricks[r][c];
          if (!b.alive) continue;
          ctx.fillStyle = r % 2 === 0 ? '#e11d48' : '#f59e0b';
          ctx.fillRect(b.x, b.y, 60, 14);
          if (ballX > b.x && ballX < b.x + 60 && ballY > b.y && ballY < b.y + 14) {
            dy = -dy;
            b.alive = false;
            localScore += 20;
            setScore(localScore);
          }
        }
      }

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(paddleX, canvas.height - 20, paddleW, 10);

      ctx.beginPath();
      ctx.arc(ballX, ballY, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#38bdf8';
      ctx.fill();

      ballX += dx;
      ballY += dy;

      if (ballX < 7 || ballX > canvas.width - 7) dx = -dx;
      if (ballY < 7) dy = -dy;
      else if (ballY > canvas.height - 24 && ballX >= paddleX && ballX <= paddleX + paddleW) {
        dy = -Math.abs(dy);
      } else if (ballY > canvas.height) {
        localLives -= 1;
        setLives(localLives);
        if (localLives <= 0) {
          active = false;
          setGameOver(true);
          return;
        }
        ballX = canvas.width / 2;
        ballY = canvas.height - 40;
        dy = -3.2;
      }

      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);

    return () => {
      active = false;
      cancelAnimationFrame(raf);
      canvas.removeEventListener('pointermove', onMove);
      window.removeEventListener('keydown', onKey);
    };
  }, [showEmulator, resetTick]);

  const filteredROMs = romDatabase.filter((r) => {
    const matchesConsole = selectedConsole === 'All' || r.console === selectedConsole;
    const matchesSearch =
      r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesConsole && matchesSearch;
  });

  const downloadRomMeta = (rom: ROMAsset) => {
    const blob = new Blob([JSON.stringify({ ...rom, exportedAt: new Date().toISOString() }, null, 2)], {
      type: 'application/json',
    });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${rom.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.rommeta.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0c] text-slate-300 relative overflow-hidden font-sans">
      <header className="bg-[#111114] border-b border-white/10 p-6 md:p-8 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={selectedROM ? () => setSelectedROM(null) : onBack}
              className="p-3 bg-white/5 rounded-2xl border border-white/10 hover:bg-rose-500 hover:text-white transition-all"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <div>
              <span className="text-[10px] font-black uppercase tracking-[0.35em] text-rose-500 font-mono">Retro Archive</span>
              <h2 className="text-3xl font-black text-white tracking-tight italic uppercase">ROM & Emulator Hub</h2>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-grow md:w-72">
              <SearchIcon className="w-4 h-4 text-white/30 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search ROM catalog..."
                className="w-full pl-11 pr-4 py-2.5 bg-white/5 border-white/10 border rounded-xl text-white text-sm outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              onClick={() => setShowEmulator(true)}
              className="px-5 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-black uppercase text-xs tracking-wider flex items-center gap-2 shrink-0"
            >
              <PlayIcon className="w-4 h-4" /> Play Cartridge
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow p-6 md:p-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {!selectedROM ? (
            <div className="space-y-10">
              <div className="flex gap-3 overflow-x-auto pb-2">
                {consoleCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedConsole(cat)}
                    className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all border ${
                      selectedConsole === cat
                        ? 'bg-rose-600 border-rose-500 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:text-rose-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredROMs.map((rom) => (
                  <div
                    key={rom.id}
                    onClick={() => (rom.id === 'r5' ? setShowEmulator(true) : setSelectedROM(rom))}
                    className="group p-7 bg-white/5 border border-white/10 rounded-3xl hover:border-rose-500/40 transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-5">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center">
                          <PlayIcon className="w-6 h-6 text-white fill-current" />
                        </div>
                        <span className="text-[10px] font-black uppercase text-rose-400 px-3 py-1 bg-rose-500/10 rounded-lg border border-rose-500/20">
                          {rom.region}
                        </span>
                      </div>
                      <h3 className="text-xl font-black text-white uppercase italic group-hover:text-rose-400">{rom.name}</h3>
                      <p className="text-[10px] font-mono text-rose-400/70 uppercase mt-1">{rom.console}</p>
                      <p className="text-xs text-slate-400 mt-3 mb-6">{rom.description}</p>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-white/10 text-xs">
                      <span className="font-bold text-white">{rom.size}</span>
                      <span className="text-rose-400 font-black uppercase">{rom.id === 'r5' ? 'Launch Now →' : 'Inspect →'}</span>
                    </div>
                  </div>
                ))}
              </div>

              <section className="pt-8 border-t border-white/10">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-black text-white uppercase italic flex items-center gap-2">
                    <CpuIcon className="w-5 h-5 text-indigo-400" /> Emulator Cores
                  </h3>
                  <button onClick={() => setShowBiosInfo((v) => !v)} className="text-xs font-black text-indigo-400 uppercase hover:underline">
                    {showBiosInfo ? 'Hide BIOS Guide' : 'BIOS Compatibility Guide'}
                  </button>
                </div>
                {showBiosInfo && (
                  <div className="mb-6 p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 text-xs text-slate-200">
                    Web-safe RetroArch & mGBA WASM cores require user-supplied ROM dumps; click &quot;Play Cartridge&quot; above to run our built-in HTML5 retro engine immediately.
                  </div>
                )}
              </section>
            </div>
          ) : (
            <div className="bg-[#111114] rounded-3xl p-8 md:p-12 border border-white/10 flex flex-col lg:flex-row gap-10">
              <div className="lg:w-1/3 space-y-5 text-center">
                <div className="w-40 h-40 mx-auto rounded-3xl bg-gradient-to-br from-rose-600 to-amber-600 flex items-center justify-center">
                  <PlayIcon className="w-20 h-20 text-white fill-current" />
                </div>
                <h2 className="text-3xl font-black text-white uppercase italic">{selectedROM.name}</h2>
                <button
                  onClick={() => downloadRomMeta(selectedROM)}
                  className="w-full py-4 bg-rose-600 hover:bg-rose-500 text-white rounded-2xl font-black uppercase text-xs flex items-center justify-center gap-2"
                >
                  <DownloadIcon className="w-5 h-5" /> Download Metadata Bundle
                </button>
                <button
                  onClick={() => setShowEmulator(true)}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black uppercase text-xs flex items-center justify-center gap-2"
                >
                  <PlayIcon className="w-4 h-4" /> Launch Built-in Emulator
                </button>
              </div>
              <div className="lg:w-2/3 space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-4 bg-white/5 rounded-2xl"><div className="text-[10px] text-slate-400">Release</div><div className="font-black text-white">{selectedROM.releaseDate}</div></div>
                  <div className="p-4 bg-white/5 rounded-2xl"><div className="text-[10px] text-slate-400">Size</div><div className="font-black text-white">{selectedROM.size}</div></div>
                  <div className="p-4 bg-white/5 rounded-2xl"><div className="text-[10px] text-slate-400">Rating</div><div className="font-black text-amber-400">{selectedROM.rating}/5</div></div>
                  <div className="p-4 bg-white/5 rounded-2xl"><div className="text-[10px] text-slate-400">Console</div><div className="font-black text-rose-400 text-xs">{selectedROM.console}</div></div>
                </div>
                <div className="space-y-2">
                  <h4 className="text-xs font-black text-rose-400 uppercase flex items-center gap-2"><LayersIcon className="w-4 h-4" /> Archive Notes</h4>
                  <p className="text-sm text-slate-300 border-l-4 border-rose-500 pl-4">{selectedROM.description}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {showEmulator && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setShowEmulator(false)}>
          <div onClick={(e) => e.stopPropagation()} className="bg-[#111114] border border-rose-500/30 rounded-3xl p-6 max-w-xl w-full space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-black uppercase text-white">Retro Brick Breaker Cartridge</h3>
                <p className="text-xs text-slate-400">Control paddle with Mouse/Pointer or Left/Right Arrows</p>
              </div>
              <button onClick={() => setShowEmulator(false)} className="p-2 rounded-xl hover:bg-white/10"><XIcon className="w-5 h-5" /></button>
            </div>
            <div className="flex justify-between text-xs font-black uppercase bg-black/40 px-4 py-2.5 rounded-xl">
              <span className="text-cyan-400">Score: {score}</span>
              <span className="text-rose-400">Lives: {lives}</span>
            </div>
            <div className="relative rounded-2xl overflow-hidden border border-white/10">
              <canvas ref={canvasRef} width={510} height={330} className="w-full h-auto block bg-[#09090d] touch-none" />
              {gameOver && (
                <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center gap-4">
                  <div className="text-2xl font-black text-rose-400 uppercase">Game Over • Score {score}</div>
                  <button
                    onClick={() => setResetTick((t) => t + 1)}
                    className="px-6 py-2.5 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-black uppercase text-xs"
                  >
                    Restart Cartridge
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
