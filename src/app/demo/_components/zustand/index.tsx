'use client';
import type { FC, PropsWithChildren } from 'react';
import type { DeepPartial } from 'utility-types';

import { Layout as AntdLayout, Menu as AntdMenu, Select, Switch, theme } from 'antd';
import {
    Content as AntdContent,
    Footer as AntdFooter,
    Header as AntdHeader,
} from 'antd/es/layout/layout';
import { default as AntdSider } from 'antd/es/layout/Sider';
import clsx from 'clsx';
import { isNil } from 'lodash';
import { useCallback, useEffect, useRef } from 'react';

import type { LayoutOptions, LayoutStoreType } from './types';

import $styles from '../style.module.css';
import { LayoutContext, LayoutMode } from './constants';
import { useLayoutContext } from './hooks';
import { createLayoutStore } from './store';

/**
 * 生成一些菜单数据
 */
const items = Array.from({ length: 15 })
    .fill(null)
    .map((_, index) => ({
        key: index + 1,
        label: `nav ${index + 1}`,
    }));

/**
 * 菜单组件
 */
const Menu: FC = () => {
    const mode = useLayoutContext((s) => s.mode);
    const layoutTheme = useLayoutContext((s) => s.theme);
    return (
        <AntdMenu
            // 当顶栏菜单时，菜单颜色跟随header，否则跟随sidebar
            theme={mode === 'top' ? layoutTheme.header : layoutTheme.sidebar}
            mode={mode === 'top' ? 'horizontal' : 'inline'}
            defaultSelectedKeys={['2']}
            items={items}
            style={{ flex: 1, minWidth: 0 }}
        />
    );
};

/**
 * 侧边栏组件
 */
const Sider: FC = () => {
    // 这里又做了一层封装，在useLayoutContext里面使用了userstore
    const mode = useLayoutContext((s) => s.mode);
    const { sidebar } = useLayoutContext((s) => ({ ...s.theme }));
    const {
        // colorBgContainer 就是白色
        token: { colorBgContainer },
    } = theme.useToken();
    return (
        <AntdSider style={{ background: sidebar === 'dark' ? '' : colorBgContainer }}>
            {mode === 'side' && <div className="bg-slate-500 w-3/4 h-10 mx-auto my-7" />}
            <Menu />
        </AntdSider>
    );
};
const Header: FC = () => {
    const mode = useLayoutContext((s) => s.mode);
    const { header } = useLayoutContext((s) => ({ ...s.theme }));
    const {
        token: { colorBgContainer },
    } = theme.useToken();
    return (
        <AntdHeader
            style={{ background: header === 'dark' ? '' : colorBgContainer }}
            className="flex items-center px-0"
        >
            {mode !== 'side' && <div className="mx-3 h-10 w-44 bg-slate-500" />}
            {mode === 'top' && <Menu />}
        </AntdHeader>
    );
};

/**
 * 内容组件
 */
const Content: FC = () => {
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();
    return (
        <AntdLayout className="p-6">
            <AntdContent
                style={{
                    padding: 24,
                    margin: 0,
                    minHeight: 280,
                    background: colorBgContainer,
                    borderRadius: borderRadiusLG,
                }}
            >
                Content
            </AntdContent>
        </AntdLayout>
    );
};

/**
 * 底部组件
 */
const Footer: FC = () => (
    <AntdFooter style={{ textAlign: 'center' }}>
        Ant Design ©{new Date().getFullYear()} Created by Ant UED
    </AntdFooter>
);

/**
 * 布局模式控制组件
 */
const ModeCtrol: FC = () => {
    // 这个时候获取到的mode是store里面的mode的值，就是最新的mode的值了
    const mode = useLayoutContext((s) => s.mode);
    // 当调用这个changeMode的时候，就会调用store里面的changeMode函数，然后更新store里面的mode的值
    const changeMode = useLayoutContext((s) => s.changeMode);
    return (
        <Select defaultValue={mode} style={{ width: 300 }} onChange={changeMode}>
            <Select.Option value={LayoutMode.SIDE}>左栏菜单【LOGO在边栏】</Select.Option>
            <Select.Option value={LayoutMode.CONTENT}>左栏菜单【LOGO在顶栏】</Select.Option>
            <Select.Option value={LayoutMode.TOP}>顶栏菜单</Select.Option>
        </Select>
    );
};

/**
 * 顶栏和侧边栏控制组件
 */
const ThemeCtrol: FC = () => {
    const { header, sidebar } = useLayoutContext((s) => ({ ...s.theme }));
    const changeTheme = useLayoutContext((s) => s.changeTheme);
    const changeSidebarTheme = useCallback(
        (value: boolean) => changeTheme({ sidebar: value ? 'dark' : 'light' }),
        [],
    );
    const changeHeaderTheme = useCallback(
        (value: boolean) => changeTheme({ header: value ? 'dark' : 'light' }),
        [],
    );
    return (
        <>
            <div>
                <span>切换侧边栏主题：</span>
                <Switch
                    checkedChildren="🌛"
                    unCheckedChildren="☀️"
                    onChange={changeSidebarTheme}
                    checked={sidebar === 'dark'}
                    defaultChecked={sidebar === 'dark'}
                />
            </div>
            <div>
                <span>切换顶栏主题：</span>
                <Switch
                    checkedChildren="🌛"
                    unCheckedChildren="☀️"
                    onChange={changeHeaderTheme}
                    checked={header === 'dark'}
                    defaultChecked={header === 'dark'}
                />
            </div>
        </>
    );
};

/**
 * 布局组件
 */
export const ZustandDemo: FC = () => {
    const mode = useLayoutContext((s) => s.mode);

    return (
        <div className="flex flex-auto justify-center items-center flex-col">
            <div className={clsx($styles.container, 'w-[100rem] flex justify-between')}>
                <ModeCtrol />
                <ThemeCtrol />
            </div>
            <div className={clsx($styles.container, 'w-[100rem]')}>
                <AntdLayout>
                    {mode !== 'side' && <Header />}
                    {mode === 'side' && <Sider />}
                    <AntdLayout>
                        {mode === 'side' && <Header />}
                        {mode === 'content' && <Sider />}
                        {mode !== 'content' && <Content />}
                        {mode !== 'content' && <Footer />}
                        {mode === 'content' && (
                            <AntdLayout>
                                <Content />
                                <Footer />
                            </AntdLayout>
                        )}
                    </AntdLayout>
                </AntdLayout>
            </div>
        </div>
    );
};

/**
 * 状态池包装器
 * @param param0
 */
// 那么什么时候createLayoutStore里面的值会变化呢，就是调用LayoutStore的时候会变化
export const LayoutStore: FC<PropsWithChildren<DeepPartial<LayoutOptions>>> = ({
    children,
    ...props
}) => {
    const storeRef = useRef<LayoutStoreType>(null);
    if (isNil(storeRef.current)) {
        // 这里是创造了store的实例
        // 这里为什么要创造一个store的实例，就是因为LayoutContext里面要传的就是createLayoutStore返回的类型
        storeRef.current = createLayoutStore(props);
    }
    // 在 LayoutStore 内部，这样就能调用store里面定义的subscribe了
    useEffect(() => {
        const unsub = storeRef.current!.subscribe(
        (s) => s.theme,
        (cur, prev) => console.log('theme changed:', prev, '->', cur)
        );
        return () => unsub();
    }, []);
    // 然后把实例传入到LayoutContext里面，这样就可以在子组件里面使用store了
    return <LayoutContext value={storeRef.current}>{children}</LayoutContext>;
};
