import { useEffect } from 'react';

export const useKeyboardShortcuts = (handlers) => {
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.altKey && event.key === 's') handlers.onSales(); // ALT+S for Sales
            if (event.altKey && event.key === 'p') handlers.onPurchase(); // ALT+P for Purchase
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handlers]);
};