/**
 * 获取系统当前主题
 */
export const getSystemTheme = () => {
    // 直接通过window来获取系统上面的主题
    if (typeof window === 'undefined') return 'light';
    const isDarkTheme = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return isDarkTheme ? 'dark' : 'light';
};
