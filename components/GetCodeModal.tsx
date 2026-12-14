
import React, { useState, useMemo } from 'react';
import type { ModelConfig } from '../types';
import { XIcon, CopyIcon } from './icons';

interface GetCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  modelConfig: ModelConfig;
}

type CodeLang = 'js-sdk' | 'js-fetch';

const generateJsSdkCode = (config: ModelConfig): string => `
// Run on your Node.js/Express server (never expose GEMINI_API_KEY in browser code)
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } },
});

async function run() {
  const response = await ai.models.generateContent({
    model: "${config.model}",
    contents: "YOUR_PROMPT_HERE",
    ${config.systemInstruction ? `config: { systemInstruction: \`${config.systemInstruction}\` },` : ''}
  });
  console.log(response.text);
}

run();
`;

const generateJsFetchCode = (config: ModelConfig): string => `
async function run() {
  const response = await fetch("/api/gemini/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      prompt: "YOUR_PROMPT_HERE",
      files: [],
      modelConfig: {
        model: "${config.model}",
        systemInstruction: \`${config.systemInstruction || ''}\`,
      },
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(err.error || \`HTTP error! status: \${response.status}\`);
  }

  const data = await response.json();
  console.log(data.text);
}

run();
`;


const CodeBlock: React.FC<{ code: string }> = ({ code }) => {
    const [isCopied, setIsCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(code).then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        });
    };

    return (
        <div className="relative bg-app rounded-md border border-border-primary">
            <button onClick={handleCopy} className="absolute top-2 right-2 flex items-center gap-1.5 bg-surface border border-border-secondary rounded-md px-2 py-1 text-xs text-secondary hover:bg-hover-subtle hover:text-primary">
                <CopyIcon className="w-3.5 h-3.5" />
                {isCopied ? 'Copied!' : 'Copy'}
            </button>
            <pre className="p-4 overflow-x-auto text-sm text-primary font-mono">{code.trim()}</pre>
        </div>
    );
};

export const GetCodeModal: React.FC<GetCodeModalProps> = ({ isOpen, onClose, modelConfig }) => {
  const [activeTab, setActiveTab] = useState<CodeLang>('js-sdk');

  const code = useMemo(() => {
    switch (activeTab) {
        case 'js-sdk':
            return generateJsSdkCode(modelConfig);
        case 'js-fetch':
            return generateJsFetchCode(modelConfig);
        default:
            return '';
    }
  }, [activeTab, modelConfig]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4" onClick={onClose} role="dialog" aria-modal="true">
      <div className="bg-surface rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        <header className="flex items-center justify-between p-4 border-b border-border-primary flex-shrink-0">
          <h2 className="text-lg font-semibold text-primary">Get Code</h2>
          <button onClick={onClose} className="p-1 text-secondary hover:text-primary hover:bg-hover-subtle rounded-full" aria-label="Close">
            <XIcon className="w-5 h-5" />
          </button>
        </header>

        <main className="p-4 overflow-y-auto">
            <div className="border-b border-border-primary mb-4">
                 <nav className="-mb-px flex space-x-4">
                    <button 
                        onClick={() => setActiveTab('js-sdk')}
                        className={`py-2 px-1 border-b-2 text-sm font-medium ${activeTab === 'js-sdk' ? 'border-accent text-accent' : 'border-transparent text-secondary hover:text-primary'}`}
                    >
                       @google/genai
                    </button>
                     <button 
                        onClick={() => setActiveTab('js-fetch')}
                        className={`py-2 px-1 border-b-2 text-sm font-medium ${activeTab === 'js-fetch' ? 'border-accent text-accent' : 'border-transparent text-secondary hover:text-primary'}`}
                    >
                       JavaScript
                    </button>
                 </nav>
            </div>
            <CodeBlock code={code} />
        </main>
      </div>
    </div>
  );
};
