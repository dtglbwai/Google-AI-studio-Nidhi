
import React, { useState, useMemo } from 'react';
import { ExternalLinkIcon, ApiIcon } from './icons';
import { usePublicApis } from '../hooks/usePublicApis';

export const PublicApiExplorerView: React.FC = () => {
    const { apis, categories, isLoading, error } = usePublicApis();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    
    const filteredApis = useMemo(() => {
        if (!apis) return [];
        return apis.filter(api => {
            const matchesCategory = selectedCategory === 'All' || api.Category === selectedCategory;
            const matchesSearch = api.API.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                  api.Description.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [apis, searchTerm, selectedCategory]);
    
    const openInBrowser = (url: string) => {
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="flex-grow flex flex-col h-full bg-app">
            <header className="flex-shrink-0 bg-surface border-b border-border-primary p-4 md:p-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center space-x-3">
                        <ApiIcon className="w-8 h-8 text-accent" />
                        <div>
                            <h1 className="text-2xl font-bold text-primary tracking-tight">Public API Explorer</h1>
                            <p className="text-secondary">Discover thousands of free public APIs for your next project.</p>
                        </div>
                    </div>
                </div>
            </header>
            <main className="flex-grow overflow-y-auto p-4 md:p-8">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-6 flex flex-col md:flex-row gap-4 sticky top-0 bg-app py-4 z-10">
                        <input
                            type="text"
                            placeholder="Search APIs by name or description..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full md:flex-grow bg-surface border border-border-secondary rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                            aria-label="Search APIs"
                        />
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-full md:w-72 bg-surface border border-border-secondary rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                            aria-label="Filter by category"
                        >
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>
                    
                    {isLoading && (
                        <div className="text-center py-16">
                            <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto"></div>
                            <p className="text-secondary mt-4">Loading APIs...</p>
                        </div>
                    )}

                    {error && (
                         <div className="mt-6 bg-red-50 text-red-700 border border-red-200 rounded-lg p-4 text-sm" role="alert">
                            <p className="font-bold">Failed to load APIs</p>
                            <p>{error}</p>
                        </div>
                    )}
                    
                    {!isLoading && !error && (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {filteredApis.length > 0 ? filteredApis.map((api, index) => (
                                <div key={`${api.API}-${index}`} className="bg-surface rounded-2xl border border-border-primary shadow-sm p-5 flex flex-col justify-between hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                                    <div>
                                        <h3 className="font-bold text-primary">{api.API}</h3>
                                        <p className="text-sm text-secondary mt-1 text-balance line-clamp-3 h-[60px]">{api.Description}</p>
                                        <p className="text-xs text-accent font-medium mt-3 bg-accent-light px-2 py-1 rounded-full inline-block">{api.Category}</p>
                                    </div>
                                    <div className="mt-4">
                                        <div className="flex items-center justify-between text-xs text-secondary border-t border-border-primary pt-3">
                                             <div className="flex items-center gap-3">
                                                <span>Auth: <span className="font-semibold text-primary">{api.Auth ? api.Auth : 'None'}</span></span>
                                                <span>HTTPS: <span className={`font-semibold ${api.HTTPS ? 'text-green-600' : 'text-red-600'}`}>{api.HTTPS ? 'Yes' : 'No'}</span></span>
                                            </div>
                                            <button onClick={() => openInBrowser(api.Link)} className="flex items-center gap-1.5 text-accent hover:underline font-semibold">
                                                Visit <ExternalLinkIcon className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )) : (
                                <div className="md:col-span-2 lg:col-span-3 xl:col-span-4 text-center py-16 text-secondary">
                                    <p className="text-lg font-semibold">No APIs found.</p>
                                    <p>Try adjusting your search or category filter.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};
