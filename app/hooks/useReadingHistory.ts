'use client';

import { useState, useEffect, useCallback } from 'react';

interface ReadingHistory {
    [manhwaId: string]: number[]; // array of chapter numbers
}

const STORAGE_KEY = 'manhwa-reading-history';

export function useReadingHistory() {
    const [history, setHistory] = useState<ReadingHistory>({});
    const [isLoaded, setIsLoaded] = useState(false);

    // Load from localStorage on mount
    useEffect(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored) {
                setHistory(JSON.parse(stored));
            }
        } catch (error) {
            console.error('Error loading reading history:', error);
        }
        setIsLoaded(true);
    }, []);

    // Save to localStorage when history changes
    useEffect(() => {
        if (isLoaded) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
            } catch (error) {
                console.error('Error saving reading history:', error);
            }
        }
    }, [history, isLoaded]);

    const markAsRead = useCallback((manhwaId: string, chapterNumber: number) => {
        setHistory(prev => {
            const chapters = prev[manhwaId] || [];
            if (chapters.includes(chapterNumber)) {
                return prev;
            }
            return {
                ...prev,
                [manhwaId]: [...chapters, chapterNumber].sort((a, b) => a - b)
            };
        });
    }, []);

    const isRead = useCallback((manhwaId: string, chapterNumber: number): boolean => {
        return history[manhwaId]?.includes(chapterNumber) || false;
    }, [history]);

    const getReadChapters = useCallback((manhwaId: string): number[] => {
        return history[manhwaId] || [];
    }, [history]);

    const getLastReadChapter = useCallback((manhwaId: string): number | null => {
        const chapters = history[manhwaId];
        if (!chapters || chapters.length === 0) return null;
        return Math.max(...chapters);
    }, [history]);

    const clearHistory = useCallback((manhwaId?: string) => {
        if (manhwaId) {
            setHistory(prev => {
                const newHistory = { ...prev };
                delete newHistory[manhwaId];
                return newHistory;
            });
        } else {
            setHistory({});
        }
    }, []);

    return {
        history,
        isLoaded,
        markAsRead,
        isRead,
        getReadChapters,
        getLastReadChapter,
        clearHistory
    };
}
