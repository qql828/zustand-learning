import deepmerge from 'deepmerge';

/**
 * 深度合并对象
 * @param x 初始值
 * @param y 新值
 * @param arrayMode 对于数组采取的策略,`replace`为直接替换,`merge`为合并数组
 */
export const deepMerge = <T1, T2>(
    x: Partial<T1>,
    y: Partial<T2>,
    arrayMode: 'replace' | 'merge' = 'merge',
) => {
    const options: deepmerge.Options = {};
    if (arrayMode === 'replace') {
        // 这里就是直接替换数组，把原来的数组替换为新的数组
        options.arrayMerge = (_d, s, _o) => s;
    } else if (arrayMode === 'merge') {
        // 这里就是合并数组，把两个数组合并为一个数组，然后去重
        options.arrayMerge = (_d, s, _o) => Array.from(new Set([..._d, ...s]));
    }
    // 所以options相当于是一个合并的方法，deepmerge将x, y利用options进行合并，然后返回合并后的结果
    return deepmerge(x, y, options) as T2 extends T1 ? T1 : T1 & T2;
};
