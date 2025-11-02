import React, { useEffect, useRef } from 'react';
import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';

const Chart: React.FC<{ option: EChartsOption }> = (props) => {
    const chartRef = useRef<ReactECharts>(null);

    useEffect(() => {
        const chart = chartRef.current?.getEchartsInstance();
        if (chart) {
            // Костыль что бы графики рендерились нужного размера
            // После монтирования — вызвать resize
            setTimeout(() => {
                chart.resize();
            }, 1);

            // При изменении размера окна — вызывать resize
            const handleResize = () => {
                chart.resize();
            };

            window.addEventListener('resize', handleResize);

            return () => {
                window.removeEventListener('resize', handleResize);
            };
        }
    }, []);

    return (
        <ReactECharts
            ref={chartRef}
            option={props.option}
        />
    );
};

export default Chart;