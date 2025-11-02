import React, { useEffect, useState } from 'react';
import type { TabsProps } from 'antd';
import { Splitter } from 'antd';

import Tab from '../components/ui/tab';
import WeatherPanel from '../components/WeatherPanel';


const ChartsPage: React.FC = () => {
    const [forecastDays, setForecastDays] = useState<string>('1');
    const [splitterDirection, setSplitterDirection] = useState<'horizontal' | 'vertical'>('vertical');

    const onTabChange = (key: string) => {
        console.log(key);
        setForecastDays(key);
    };

    const items: TabsProps['items'] = [
        {
            key: '1',
            label: '6 ч',
        },
        {
            key: '2',
            label: '1 д'
        },
        {
            key: '3',
            label: '3 д'
        },
        {
            key: '4',
            label: '7 д'
        },
    ];

    useEffect(() => {
        const handleResize = () => {
            setSplitterDirection(window.innerWidth < 600 ? 'vertical' : 'horizontal');
        };

        handleResize();

        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);


    return (
        <>
            <Tab items={items} defaultActiveKey={forecastDays} onChange={onTabChange}></Tab>
            <Splitter style={{ height: 'auto', boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)' }} layout={splitterDirection}>
                <Splitter.Panel>
                    <WeatherPanel forecastDays={forecastDays} />
                </Splitter.Panel>
                <Splitter.Panel>
                    <WeatherPanel forecastDays={forecastDays} />
                </Splitter.Panel>
                <Splitter.Panel>
                    <WeatherPanel forecastDays={forecastDays} />
                </Splitter.Panel>
            </Splitter>
        </>
    );
};

export default ChartsPage;