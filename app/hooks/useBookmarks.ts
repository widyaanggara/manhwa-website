'use client';

import { useState, useEffect, useCallback } from 'react';

const STORAGE_KEY = 'manhwa-bookmarks';

export function useBookmarks() {
    const [bookmarks, setBookmarks] = useState<string[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                setBookmarks(JSON.parse(stored));
            }
        } catch (error) {
            console.error('Error loading bookmarks:', error);
        }
        setIsLoaded(true);
    }, []);

    // Save to localStorage when bookmarks change
    useEffect(() => {
        if (isLoaded) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
            } catch (error) {
                console.error('Error saving bookmarks:', error);
            }
        }
    }, [bookmarks, isLoaded]);

    const toggleBookmark = useCallback((manhwaId: string) => {
        setBookmarks(prev => {
            if (prev.includes(manhwaId)) {
                return prev.filter(id => id !== manhwaId);
            }
            return [...prev, manhwaId];
        });
    }, []);

    const isBookmarked = useCallback((manhwaId: string): boolean => {
        return bookmarks.includes(manhwaId);
    }, [bookmarks]);

    const addBookmark = useCallback((manhwaId: string) => {
        setBookmarks(prev => {
            if (prev.includes(manhwaId)) return prev;
            return [...prev, manhwaId];
        });
    }, []);

    const removeBookmark = useCallback((manhwaId: string) => {
        setBookmarks(prev => prev.filter(id => id !== manhwaId));
    }, []);

    const clearAllBookmarks = useCallback(() => {
        setBookmarks([]);
    }, []);

    return {
        bookmarks,
        isLoaded,
        toggleBookmark,
        isBookmarked,
        addBookmark,
        removeBookmark,
        clearAllBookmarks
    };
}
