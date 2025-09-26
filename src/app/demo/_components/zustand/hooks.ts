import { use } from 'react';
import { useStore } from 'zustand';
import { useShallow } from 'zustand/shallow';

import type { LayoutState } from './types';

import { LayoutContext } from './constants';

/**
 * 状态选择器
 * @param selector
 */
// selector是一个函数，接收参数是state，类型是LayoutState，返回值是T。
export function useLayoutContext<T>(selector: (state: LayoutState) => T): T {
    // 这个store// ← 接收到的就是上面的 storeRef.current
    // 就是index.tsx里面创建的LayoutContext里面传的value
    // 因为已经把store的实例传入到了LayoutContext里面，所以可以通过use方法来获取这个store实例
    const store = use(LayoutContext);
    if (!store) throw new Error('Missing LayoutContext in the tree');
    // useShallow的执行过程是，第一次调用selector函数，返回一个对象，然后把这个对象缓存起来，当第二次调用selector函数的时候，如果参数和第一次调用的时候一样，那么就直接返回缓存的对象，如果不一样，那么就重新调用selector函数，然后返回新的对象，然后缓存起来
    // 首先store就是调用createLayoutStore组件所得到的store的值，格式是createLayoutStore里面定义的
    // 然后selector就是我们要获取store里面的什么值，我们不一定要获取所有的值。
    // useStore其实就是获取store里面的值，后面加条件就是获取具体的值
    return useStore(store, useShallow(selector));
}
