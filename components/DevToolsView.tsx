import React, { useState } from 'react';
import { 
    CodeIcon, KeyIcon, FileIcon, GlobeIcon, WrenchScrewdriverIcon, 
    CopyIcon, Trash2Icon, PaletteIcon, DatabaseIcon, RefreshCwIcon,
    CodeXmlIcon
} from './icons';

type ToolCategory = 'json' | 'xml' | 'css' | 'sql' | 'web' | 'crypto' | 'text' | 'generator' | 'color';
type ToolType = 
    // JSON
    'json-formatter' | 'json-minify' | 'json-xml' |
    // XML
    'xml-formatter' | 'xml-minify' | 'xml-json' |
    // CSS
    'css-formatter' | 'css-minify' |
    // SQL
    'sql-formatter' |
    // Web
    'base64' | 'url-encode' | 'html-entity' |
    // Crypto
    'md5' | 'sha256' | 'sha512' |
    // Text
    'word-count' | 'case-converter' |
    // Generator
    'uuid' | 'lorem-ipsum' |
    // Color
    'hex-rgb';

interface ToolDef {
    id: ToolType;
    label: string;
    description: string;
}

const TOOL_CATEGORIES: Record<ToolCategory, { label: string, icon: React.ElementType, tools: ToolDef[] }> = {
    json: {
        label: 'JSON Tools',
        icon: CodeIcon,
        tools: [
            { id: 'json-formatter', label: 'JSON Formatter', description: 'Prettify and validate JSON.' },
            { id: 'json-minify', label: 'JSON Minifier', description: 'Remove whitespace from JSON.' },
            { id: 'json-xml', label: 'JSON to XML', description: 'Convert JSON object to XML format.' },
        ]
    },
    xml: {
        label: 'XML Tools',
        icon: CodeXmlIcon,
        tools: [
            { id: 'xml-formatter', label: 'XML Formatter', description: 'Prettify XML string.' },
            { id: 'xml-minify', label: 'XML Minifier', description: 'Remove whitespace from XML.' },
            { id: 'xml-json', label: 'XML to JSON', description: 'Convert XML string to JSON.' },
        ]
    },
    css: {
        label: 'CSS Tools',
        icon: FileIcon, // Using generic file icon or maybe Wrench
        tools: [
            { id: 'css-formatter', label: 'CSS Beautifier', description: 'Format CSS code.' },
            { id: 'css-minify', label: 'CSS Minifier', description: 'Compress CSS code.' },
        ]
    },
    sql: {
        label: 'SQL Tools',
        icon: DatabaseIcon,
        tools: [
            { id: 'sql-formatter', label: 'SQL Formatter', description: 'Format SQL queries.' },
        ]
    },
    web: {
        label: 'Web Encoders',
        icon: GlobeIcon,
        tools: [
            { id: 'base64', label: 'Base64', description: 'Encode/Decode Base64.' },
            { id: 'url-encode', label: 'URL Encode', description: 'Encode/Decode URLs.' },
            { id: 'html-entity', label: 'HTML Entity', description: 'Encode/Decode HTML Entities.' },
        ]
    },
    crypto: {
        label: 'Cryptography',
        icon: KeyIcon,
        tools: [
            { id: 'sha256', label: 'SHA-256', description: 'Generate SHA-256 hash.' },
            { id: 'sha512', label: 'SHA-512', description: 'Generate SHA-512 hash.' },
        ]
    },
    text: {
        label: 'Text Utilities',
        icon: FileIcon,
        tools: [
            { id: 'word-count', label: 'Word Counter', description: 'Count words, chars, lines.' },
            { id: 'case-converter', label: 'Case Converter', description: 'Transform text case.' },
        ]
    },
    generator: {
        label: 'Generators',
        icon: RefreshCwIcon,
        tools: [
            { id: 'uuid', label: 'UUID Generator', description: 'Generate Random UUIDs.' },
            { id: 'lorem-ipsum', label: 'Lorem Ipsum', description: 'Generate placeholder text.' },
        ]
    },
    color: {
        label: 'Color Tools',
        icon: PaletteIcon,
        tools: [
            { id: 'hex-rgb', label: 'HEX <> RGB', description: 'Convert between HEX and RGB.' },
        ]
    }
};

// --- Helper Functions ---

const formatXml = (xml: string) => {
    let formatted = '';
    let reg = /(>)(<)(\/*)/g;
    xml = xml.replace(reg, '$1\r\n$2$3');
    let pad = 0;
    xml.split('\r\n').forEach((node) => {
        let indent = 0;
        if (node.match(/.+<\/\w[^>]*>$/)) {
            indent = 0;
        } else if (node.match(/^<\/\w/)) {
            if (pad !== 0) {
                pad -= 1;
            }
        } else if (node.match(/^<\w[^>]*[^\/]>.*$/)) {
            indent = 1;
        } else {
            indent = 0;
        }

        let padding = '';
        for (let i = 0; i < pad; i++) {
            padding += '  ';
        }

        formatted += padding + node + '\r\n';
        pad += indent;
    });
    return formatted.trim();
};

const jsonToXml = (json: any): string => {
    let xml = '';
    for (let prop in json) {
        xml += json[prop] instanceof Array ? '' : '<' + prop + '>';
        if (json[prop] instanceof Array) {
            for (let array in json[prop]) {
                xml += '<' + prop + '>';
                xml += jsonToXml(new Object(json[prop][array]));
                xml += '</' + prop + '>';
            }
        } else if (typeof json[prop] == 'object') {
            xml += jsonToXml(new Object(json[prop]));
        } else {
            xml += json[prop];
        }
        xml += json[prop] instanceof Array ? '' : '</' + prop + '>';
    }
    var result = xml.replace(/<\/?[0-9]{1,}>/g, '');
    return result;
}

const xmlToJson = (xml: string): string => {
    // Basic XML to JSON parser using DOMParser
    try {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xml, "text/xml");
        
        function xmlNodeToJson(node: Element): any {
            let obj: any = {};
            if (node.nodeType === 1) { // element
                if (node.attributes.length > 0) {
                    obj["@attributes"] = {};
                    for (let j = 0; j < node.attributes.length; j++) {
                        const attribute = node.attributes.item(j);
                        if (attribute) obj["@attributes"][attribute.nodeName] = attribute.nodeValue;
                    }
                }
            } else if (node.nodeType === 3) { // text
                obj = node.nodeValue;
            }

            if (node.hasChildNodes()) {
                for (let i = 0; i < node.childNodes.length; i++) {
                    const item = node.childNodes.item(i);
                    const nodeName = item.nodeName;
                    if (item.nodeType === 3 && item.nodeValue?.trim() === "") continue; // skip whitespace text nodes

                    if (typeof(obj[nodeName]) == "undefined") {
                        if (item.nodeName === "#text") {
                             // If it's a pure text node, just return the string
                             return item.nodeValue; 
                        }
                        obj[nodeName] = xmlNodeToJson(item as Element);
                    } else {
                        if (typeof(obj[nodeName].push) == "undefined") {
                            const old = obj[nodeName];
                            obj[nodeName] = [];
                            obj[nodeName].push(old);
                        }
                        obj[nodeName].push(xmlNodeToJson(item as Element));
                    }
                }
            }
            return obj;
        }
        
        const json = xmlNodeToJson(xmlDoc.documentElement);
        return JSON.stringify({ [xmlDoc.documentElement.nodeName]: json }, null, 4);
    } catch (e) {
        throw new Error("Invalid XML");
    }
}

const loremIpsum = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";

export const DevToolsView: React.FC = () => {
    const [activeTool, setActiveTool] = useState<ToolType>('json-formatter');
    const [input, setInput] = useState('');
    const [output, setOutput] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [mode, setMode] = useState<'encode' | 'decode'>('encode'); // For bidirectional tools

    const handleToolChange = (toolId: ToolType) => {
        setActiveTool(toolId);
        setInput('');
        setOutput('');
        setError(null);
        setMode('encode');
        
        // Auto-generate for generators
        if(toolId === 'uuid') {
             const uuid = crypto.randomUUID();
             setOutput(uuid);
        } else if (toolId === 'lorem-ipsum') {
            setOutput(loremIpsum);
        }
    };

    const processTool = async () => {
        setError(null);
        try {
            switch (activeTool) {
                // --- JSON ---
                case 'json-formatter':
                    setOutput(JSON.stringify(JSON.parse(input), null, 4));
                    break;
                case 'json-minify':
                    setOutput(JSON.stringify(JSON.parse(input)));
                    break;
                case 'json-xml':
                    const xml = jsonToXml(JSON.parse(input));
                    setOutput(formatXml(xml));
                    break;

                // --- XML ---
                case 'xml-formatter':
                    setOutput(formatXml(input));
                    break;
                case 'xml-minify':
                    setOutput(input.replace(/>\s*</g, '><').trim());
                    break;
                case 'xml-json':
                    setOutput(xmlToJson(input));
                    break;

                // --- CSS ---
                case 'css-formatter':
                    const beautified = input.replace(/\{/g, " {\n  ").replace(/\;/g, ";\n  ").replace(/\}/g, "\n}\n").replace(/\s*\{\s*/g, " {\n  ");
                    setOutput(beautified);
                    break;
                case 'css-minify':
                    setOutput(input.replace(/\s+/g, ' ').replace(/ ?\{ ?/g, '{').replace(/ ?\} ?/g, '}').replace(/ ?\; ?/g, ';').replace(/ ?\: ?/g, ':'));
                    break;

                // --- SQL ---
                case 'sql-formatter':
                    // Very basic formatter
                    const sql = input
                        .replace(/\s+/g, ' ')
                        .replace(/SELECT/gi, '\nSELECT')
                        .replace(/FROM/gi, '\nFROM')
                        .replace(/WHERE/gi, '\nWHERE')
                        .replace(/AND/gi, '\n  AND')
                        .replace(/OR/gi, '\n  OR')
                        .replace(/ORDER BY/gi, '\nORDER BY')
                        .replace(/GROUP BY/gi, '\nGROUP BY')
                        .replace(/INSERT INTO/gi, '\nINSERT INTO')
                        .replace(/VALUES/gi, '\nVALUES')
                        .replace(/UPDATE/gi, '\nUPDATE')
                        .replace(/SET/gi, '\nSET')
                        .replace(/DELETE FROM/gi, '\nDELETE FROM')
                        .trim();
                    setOutput(sql);
                    break;

                // --- Web ---
                case 'base64':
                    if (mode === 'encode') setOutput(btoa(unescape(encodeURIComponent(input))));
                    else setOutput(decodeURIComponent(escape(atob(input))));
                    break;
                case 'url-encode':
                    if (mode === 'encode') setOutput(encodeURIComponent(input));
                    else setOutput(decodeURIComponent(input));
                    break;
                case 'html-entity':
                    if (mode === 'encode') {
                        const div = document.createElement('div');
                        div.innerText = input;
                        setOutput(div.innerHTML);
                    } else {
                        const div = document.createElement('div');
                        div.innerHTML = input;
                        setOutput(div.innerText);
                    }
                    break;

                // --- Crypto ---
                case 'sha256':
                    const msgBuffer256 = new TextEncoder().encode(input);
                    const hashBuffer256 = await crypto.subtle.digest('SHA-256', msgBuffer256);
                    setOutput(Array.from(new Uint8Array(hashBuffer256)).map(b => b.toString(16).padStart(2, '0')).join(''));
                    break;
                case 'sha512':
                    const msgBuffer512 = new TextEncoder().encode(input);
                    const hashBuffer512 = await crypto.subtle.digest('SHA-512', msgBuffer512);
                    setOutput(Array.from(new Uint8Array(hashBuffer512)).map(b => b.toString(16).padStart(2, '0')).join(''));
                    break;

                // --- Text ---
                case 'case-converter':
                    if (mode === 'encode') setOutput(input.toUpperCase());
                    else setOutput(input.toLowerCase());
                    break;
                
                // --- Color ---
                case 'hex-rgb':
                    if (input.startsWith('#')) {
                        // Hex to RGB
                        const r = parseInt(input.slice(1, 3), 16);
                        const g = parseInt(input.slice(3, 5), 16);
                        const b = parseInt(input.slice(5, 7), 16);
                        if(isNaN(r) || isNaN(g) || isNaN(b)) throw new Error("Invalid Hex");
                        setOutput(`rgb(${r}, ${g}, ${b})`);
                    } else if (input.startsWith('rgb')) {
                        // RGB to Hex
                        const parts = input.match(/\d+/g);
                        if(!parts || parts.length < 3) throw new Error("Invalid RGB");
                        const toHex = (n: string) => parseInt(n).toString(16).padStart(2, '0');
                        setOutput(`#${toHex(parts[0])}${toHex(parts[1])}${toHex(parts[2])}`);
                    } else {
                        throw new Error("Invalid Color format. Use #RRGGBB or rgb(r, g, b)");
                    }
                    break;

                // --- Generators ---
                case 'uuid':
                    setOutput(crypto.randomUUID());
                    break;
                case 'lorem-ipsum':
                    setOutput(loremIpsum); // Static for now, could multiply
                    break;

                default:
                    break;
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred processing the input.');
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(output);
    };

    const activeCategory = (Object.keys(TOOL_CATEGORIES) as ToolCategory[]).find(cat => 
        TOOL_CATEGORIES[cat].tools.some(t => t.id === activeTool)
    );

    return (
        <div className="flex h-full bg-app overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 flex-shrink-0 bg-surface border-r border-border-primary flex flex-col overflow-y-auto">
                <div className="p-4 border-b border-border-primary">
                    <h2 className="text-lg font-bold text-primary flex items-center">
                        <WrenchScrewdriverIcon className="w-5 h-5 mr-2 text-accent" />
                        DevUtils
                    </h2>
                    <p className="text-xs text-secondary mt-1">Inspired by Exlize</p>
                </div>
                <div className="p-2 space-y-4">
                    {(Object.keys(TOOL_CATEGORIES) as ToolCategory[]).map(catKey => (
                        <div key={catKey}>
                            <h3 className="px-3 text-xs font-semibold text-tertiary uppercase tracking-wider mb-2 mt-2 flex items-center gap-2">
                                {React.createElement(TOOL_CATEGORIES[catKey].icon, { className: "w-3 h-3" })}
                                {TOOL_CATEGORIES[catKey].label}
                            </h3>
                            <ul className="space-y-1">
                                {TOOL_CATEGORIES[catKey].tools.map(tool => (
                                    <li key={tool.id}>
                                        <button
                                            onClick={() => handleToolChange(tool.id)}
                                            className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center ${
                                                activeTool === tool.id 
                                                ? 'bg-accent text-white' 
                                                : 'text-secondary hover:bg-hover-subtle hover:text-primary'
                                            }`}
                                        >
                                            {tool.label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow flex flex-col overflow-hidden">
                <header className="flex-shrink-0 bg-surface border-b border-border-primary p-4">
                    <h1 className="text-xl font-bold text-primary">
                        {Object.values(TOOL_CATEGORIES).flatMap(c => c.tools).find(t => t.id === activeTool)?.label}
                    </h1>
                    <p className="text-sm text-secondary">
                        {Object.values(TOOL_CATEGORIES).flatMap(c => c.tools).find(t => t.id === activeTool)?.description}
                    </p>
                </header>

                <div className="flex-grow p-4 md:p-6 overflow-y-auto space-y-6">
                    {/* Tool specific controls */}
                    {(['base64', 'url-encode', 'html-entity', 'case-converter'].includes(activeTool)) && (
                        <div className="flex space-x-2 bg-surface p-1 rounded-lg border border-border-secondary w-fit">
                            <button 
                                onClick={() => { setMode('encode'); if(['uuid', 'lorem-ipsum', 'hex-rgb'].includes(activeTool)){ processTool(); } }}
                                className={`px-4 py-1.5 text-sm rounded-md transition-colors ${mode === 'encode' ? 'bg-accent-light text-accent font-medium' : 'text-secondary hover:text-primary'}`}
                            >
                                {activeTool === 'case-converter' ? 'UPPERCASE' : 'Encode'}
                            </button>
                            <button 
                                onClick={() => { setMode('decode'); if(['uuid', 'lorem-ipsum', 'hex-rgb'].includes(activeTool)){ processTool(); } }}
                                className={`px-4 py-1.5 text-sm rounded-md transition-colors ${mode === 'decode' ? 'bg-accent-light text-accent font-medium' : 'text-secondary hover:text-primary'}`}
                            >
                                {activeTool === 'case-converter' ? 'lowercase' : 'Decode'}
                            </button>
                        </div>
                    )}
                    
                    {['uuid', 'lorem-ipsum'].includes(activeTool) && (
                         <div className="flex space-x-2 bg-surface p-1 rounded-lg border border-border-secondary w-fit">
                            <button 
                                onClick={processTool}
                                className="px-4 py-1.5 text-sm rounded-md transition-colors bg-accent-light text-accent font-medium flex items-center"
                            >
                                <RefreshCwIcon className="w-4 h-4 mr-2" />
                                Regenerate
                            </button>
                        </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full min-h-[400px]">
                        {/* Input Area */}
                        { !['uuid', 'lorem-ipsum'].includes(activeTool) && (
                            <div className="flex flex-col h-full">
                                <label className="text-sm font-medium text-secondary mb-2">Input</label>
                                <textarea
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    className="flex-grow p-4 bg-surface border border-border-primary rounded-xl focus:outline-none focus:ring-2 focus:ring-accent font-mono text-sm resize-none"
                                    // FIX: Changed 'color-converter' to 'hex-rgb' to match ToolType ID.
                                    placeholder={activeTool === 'hex-rgb' ? '#FFFFFF or rgb(255, 255, 255)' : "Paste your content here..."}
                                />
                                <div className="mt-4 flex justify-between items-center">
                                    <button onClick={() => setInput('')} className="text-sm text-red-500 hover:text-red-600 flex items-center">
                                        <Trash2Icon className="w-4 h-4 mr-1" /> Clear
                                    </button>
                                    
                                    {activeTool !== 'word-count' && (
                                        <button 
                                            onClick={processTool}
                                            className="bg-accent hover:bg-accent-hover text-white px-6 py-2 rounded-lg font-medium transition-colors"
                                        >
                                            Process
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}

                        {/* Output Area */}
                        <div className={`flex flex-col h-full ${['uuid', 'lorem-ipsum'].includes(activeTool) ? 'col-span-2' : ''}`}>
                            <label className="text-sm font-medium text-secondary mb-2">Output</label>
                            {activeTool === 'word-count' ? (
                                <div className="flex-grow bg-surface border border-border-primary rounded-xl p-6">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-app p-4 rounded-lg text-center">
                                            <p className="text-3xl font-bold text-primary">{input.trim() === '' ? 0 : input.trim().split(/\s+/).length}</p>
                                            <p className="text-sm text-secondary">Words</p>
                                        </div>
                                        <div className="bg-app p-4 rounded-lg text-center">
                                            <p className="text-3xl font-bold text-primary">{input.length}</p>
                                            <p className="text-sm text-secondary">Characters</p>
                                        </div>
                                        <div className="bg-app p-4 rounded-lg text-center">
                                            <p className="text-3xl font-bold text-primary">{input.split(/\r\n|\r|\n/).length}</p>
                                            <p className="text-sm text-secondary">Lines</p>
                                        </div>
                                        <div className="bg-app p-4 rounded-lg text-center">
                                            <p className="text-3xl font-bold text-primary">{input.replace(/\s/g, '').length}</p>
                                            <p className="text-sm text-secondary">Chars (no spaces)</p>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="relative flex-grow">
                                    <textarea
                                        readOnly
                                        value={error || output}
                                        className={`w-full h-full p-4 bg-app border ${error ? 'border-red-300 text-red-600' : 'border-border-primary text-primary'} rounded-xl focus:outline-none font-mono text-sm resize-none`}
                                        placeholder="Result will appear here..."
                                    />
                                    {output && !error && (
                                        <button 
                                            onClick={copyToClipboard}
                                            className="absolute top-4 right-4 p-2 bg-surface border border-border-secondary rounded-lg hover:bg-hover-subtle text-secondary transition-colors"
                                            title="Copy to Clipboard"
                                        >
                                            <CopyIcon className="w-4 h-4" />
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};