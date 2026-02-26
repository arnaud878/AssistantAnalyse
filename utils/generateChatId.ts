/**
 * Generate a unique chat ID using UUID v4 format
 * Format: xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx
 */
export const generateChatId = (): string => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
};

/**
 * Generate a short chat ID (8 characters)
 * Useful for display purposes
 */
export const generateShortChatId = (): string => {
    return Math.random().toString(36).substring(2, 10).toUpperCase();
};
