
import { useState, useEffect } from 'react';

interface ApiEntry {
    API: string;
    Description: string;
    Auth: string;
    HTTPS: boolean;
    Cors: string;
    Link: string;
    Category: string;
}

interface ApiCache {
    entries: ApiEntry[];
    categories: string[];
    timestamp: number;
}

// Cache data for 24 hours
const CACHE_DURATION = 24 * 60 * 60 * 1000;

export const usePublicApis = () => {
    const [apis, setApis] = useState<ApiEntry[]>([]);
    const [categories, setCategories] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchApis = async () => {
            setIsLoading(true);
            setError(null);

            // Check cache first
            try {
                const cachedData = localStorage.getItem('publicApisCache');
                if (cachedData) {
                    const parsedCache: ApiCache = JSON.parse(cachedData);
                    if (Date.now() - parsedCache.timestamp < CACHE_DURATION) {
                        setApis(parsedCache.entries);
                        setCategories(parsedCache.categories);
                        setIsLoading(false);
                        return;
                    }
                }
            } catch (e) {
                console.error("Failed to read from API cache", e);
            }

            // If no valid cache, fetch from network
            try {
                const [entriesRes, categoriesRes] = await Promise.all([
                    fetch('https://api.publicapis.org/entries'),
                    fetch('https://api.publicapis.org/categories')
                ]);

                if (!entriesRes.ok || !categoriesRes.ok) {
                    throw new Error('Failed to fetch data from Public APIs service');
                }

                const entriesData = await entriesRes.json();
                const categoriesData = await categoriesRes.json();

                const sortedCategories = ['All', ...categoriesData.categories.sort()];
                
                setApis(entriesData.entries);
                setCategories(sortedCategories);

                // Update cache
                const newCache: ApiCache = {
                    entries: entriesData.entries,
                    categories: sortedCategories,
                    timestamp: Date.now()
                };
                localStorage.setItem('publicApisCache', JSON.stringify(newCache));

            } catch (err) {
                setError(err instanceof Error ? err.message : 'An unknown error occurred');
            } finally {
                setIsLoading(false);
            }
        };

        fetchApis();
    }, []);

    return { apis, categories, isLoading, error };
};
