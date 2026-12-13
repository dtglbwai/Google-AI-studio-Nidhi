import React, { useState, useMemo } from 'react';
import * as Icons from './icons';
import { SearchIcon, CheckCircleIcon, CopyIcon } from './icons';

export const IconGrid: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedIcon, setCopiedIcon] = useState<string | null>(null);

  const sortedIconEntries = useMemo(() => {
    return Object.entries(Icons)
      .filter(([key, value]) => typeof value === 'function' || (typeof value === 'object' && value !== null))
      .sort(([nameA], [nameB]) => nameA.localeCompare(nameB))
      .filter(([name]) => name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [searchTerm]);

  const handleCopy = (name: string) => {
    const textToCopy = `<${name} />`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopiedIcon(name);
      setTimeout(() => setCopiedIcon(null), 2000);
    });
  };

  return (
    <div className="p-6 md:p-12 bg-app h-full flex flex-col overflow-y-auto custom-scrollbar">
      <div className="max-w-7xl mx-auto w-full">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-16 gap-10">
          <div>
            <h1 className="text-5xl font-black text-primary tracking-tighter uppercase bharat-3d-text">Asset Library</h1>
            <p className="text-xl text-secondary mt-3 font-medium">
              Explore {sortedIconEntries.length} premium 3D embossed system icons.
            </p>
          </div>
          
          {/* Search Bar */}
          <div className="relative w-full md:w-[450px]">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <SearchIcon className="h-6 w-6 text-tertiary" />
            </div>
            <input
              type="text"
              className="block w-full pl-14 pr-6 py-4 border-2 border-border-primary rounded-[2rem] bg-surface text-primary placeholder-text-tertiary focus:outline-none focus:ring-4 focus:ring-accent/10 focus:border-accent transition-all shadow-lg font-bold text-lg"
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* UPSCALED: Grid Layout from 120px to 180px minmax */}
        {sortedIconEntries.length > 0 ? (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(180px,1fr))] gap-8 pb-32">
            {sortedIconEntries.map(([name, IconComponent]) => {
              const Component = IconComponent as React.ElementType;
              const isCopied = copiedIcon === name;

              return (
                <button
                  key={name}
                  onClick={() => handleCopy(name)}
                  className={`
                    group relative flex flex-col items-center justify-center p-10
                    bg-surface border-2 rounded-[3rem]
                    transition-all duration-500 ease-in-out
                    aspect-square w-full shadow-sm hover:shadow-2xl
                    ${isCopied 
                        ? 'ring-8 ring-green-500/10 border-green-500 bg-green-50/50' 
                        : 'border-border-primary hover:border-accent hover:-translate-y-2'
                    }
                  `}
                  title={`Copy <${name} />`}
                >
                  {/* UPSCALED: Icon container from 14 to 20, Icon from 10 to 14 */}
                  <div className={`
                    flex items-center justify-center w-20 h-20 rounded-[2rem] transition-all duration-500
                    ${isCopied ? 'scale-110' : 'group-hover:scale-110 group-hover:rotate-6'}
                  `}>
                    {isCopied ? (
                      <CheckCircleIcon className="w-14 h-14 text-green-500" />
                    ) : (
                      <Component className="w-14 h-14 group-hover:drop-shadow-[0_8px_12px_rgba(0,0,0,0.15)] transition-all" />
                    )}
                  </div>

                  <span className="mt-6 text-[11px] font-black text-secondary uppercase tracking-[0.2em] truncate w-full text-center opacity-60 group-hover:opacity-100 transition-opacity">
                    {name.replace('Icon', '')}
                  </span>

                  {/* Copy Icon Overlay */}
                  {!isCopied && (
                      <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-0 translate-x-2">
                          <CopyIcon className="w-5 h-5 text-accent" />
                      </div>
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          // Empty State
          <div className="flex flex-col items-center justify-center py-40 border-4 border-dashed border-border-primary rounded-[4rem] bg-surface/50 text-center">
            <div className="w-32 h-32 bg-white rounded-[2.5rem] shadow-2xl flex items-center justify-center mb-8">
              <SearchIcon className="w-16 h-16 text-tertiary" />
            </div>
            <h3 className="text-3xl font-black text-primary uppercase tracking-tighter">No assets found</h3>
            <p className="text-xl text-secondary mt-4 max-w-sm mx-auto font-medium">
              We couldn't find any icons matching "{searchTerm}".
            </p>
            <button 
                onClick={() => setSearchTerm('')}
                className="mt-8 text-accent hover:text-accent-hover font-black uppercase tracking-widest text-sm border-b-2 border-accent/20 pb-1"
            >
                Reset Search Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};