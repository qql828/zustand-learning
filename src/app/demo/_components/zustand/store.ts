'use client';
import type { DeepPartial } from 'utility-types';

import { isNil } from 'lodash';
import { createStore } from 'zustand';
import { devtools, persist, subscribeWithSelector } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';

import { deepMerge } from '@/libs/utils';

import type { LayoutOptions, LayoutState } from './types';

/**
 * 状态池创建函数
 */
export const createLayoutStore = (options: DeepPartial<LayoutOptions> = {}) =>
    // 这里用了LayoutState，说明set 函数必须返回完整的 LayoutState
// 就是要包含LayoutOptions和LayoutActions这两个类型的值
// createStore返回的是实例，但是create 返回的是“绑定 React 的单例 hook”，不便做实例化与注入
    createStore<LayoutState>()(
        subscribeWithSelector(
            immer(
                devtools(
                    // 这个persist函数是用来持久化状态的，就是当用户刷新页面的时候，状态不会丢失
                    // 它传入两个参数
                    persist(
                        // 这个set函数里面又传入三个函数
                        (set) => ({
                            // 这里LayoutOptions, DeepPartial<LayoutOptions>表示的是传进去的参数的类型
                            // DeepPartial<LayoutOptions>表示灵活的配置传入：用户可以只传入部分配置
                            ...deepMerge<LayoutOptions, DeepPartial<LayoutOptions>>(
                                {
                                    mode: 'side',
                                    theme: {
                                        header: 'light',
                                        sidebar: 'dark',
                                    },
                                },
                                options,
                                'replace',
                            ),
                            changeMode: (value) => set(() => ({ mode: value })),
                            changeTheme: (value) =>
                                set((state) => {
                                    if (!isNil(value.sidebar)) {
                                        state.theme.sidebar = value.sidebar;
                                        state.theme.header =
                                            state.theme.sidebar === 'light' ? 'dark' : 'light';
                                    } else if (!isNil(value.header)) {
                                        state.theme.header = value.header;
                                        state.theme.sidebar =
                                            state.theme.header === 'light' ? 'dark' : 'light';
                                    }
                                }),
                        }),
                        // 指定数据在浏览器本地存储中的键名
                        {
                            name: 'zustand-demo',
                        },
                    ),
                    // 在 Redux DevTools 浏览器扩展中显示的 store 名称
                    { name: 'zustandDemo' },
                ),
            ),
        ),
    );
/**
 * 创建布局状态池
 */
// const useLayoutStore = createLayoutStore();

// useLayoutStore.subscribe(
//     (state) => state.theme,
//     (value) => {
//         console.log(value);
//     },
// );
// export { useLayoutStore };
