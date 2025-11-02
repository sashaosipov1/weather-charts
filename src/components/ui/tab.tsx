import React from 'react';
import { Tabs } from 'antd';
import type { TabsProps } from 'antd';

const Tab: React.FC<{ items: TabsProps['items'], defaultActiveKey: string, onChange: (key: string) => void }> = (props) => {
    return (
        <Tabs defaultActiveKey={props.defaultActiveKey} items={props.items} onChange={props.onChange} />
    );
};

export default Tab;