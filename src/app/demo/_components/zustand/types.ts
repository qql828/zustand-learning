import type { LayoutComponent, LayoutMode } from './constants';
import type { createLayoutStore } from './store';

/**
 * 主题颜色模式
 */
export enum ThemeMode {
    LIGHT = 'light',
    DARK = 'dark',
}
/**
 * 布局配置
 */
// 接口都定义在单独的文件里面
export interface LayoutOptions {
    /** 布局模式 */
    mode: `${LayoutMode}`;
    /** 布局组件主题色 */
    theme: Partial<LayoutTheme>;
}

export interface LayoutActions {
    /** 更改布局模式 */
    changeMode: (value: `${LayoutMode}`) => void;
    /** 更改主题 */
    changeTheme: (value: Partial<LayoutTheme>) => void;
}

/**
 * 布局组件主题色
 */
export type LayoutTheme = { [key in `${LayoutComponent}`]: `${ThemeMode}` };
// 这个LayoutState是为了在LayoutStore里面使用，因为LayoutStore里面需要同时包含LayoutOptions和LayoutActions
export type LayoutState = LayoutOptions & LayoutActions;
// LayoutStoreType是createLayoutStore返回的类型，是“Zustand 的 vanilla store 实例类型”
export type LayoutStoreType = ReturnType<typeof createLayoutStore>;
