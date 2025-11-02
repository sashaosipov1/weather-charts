import { useEffect, useState } from "react";
import Chart from "./ui/chart";
import type { EChartsOption } from 'echarts';
import type { GeocodingResponse, ForecastResponse, LocationResult } from "../models/weather";

import { getLocation, getWeather } from "../api/weatherApi";

import { Empty, Input, Spin, notification } from 'antd';
import type { GetProps } from 'antd';
import { LoadingOutlined } from '@ant-design/icons';


type SearchProps = GetProps<typeof Input.Search>;

const WeatherPanel: React.FC<{ forecastDays: string }> = (props) => {
    const [data, setData] = useState<ForecastResponse>({
        latitude: 0,
        longitude: 0,
        generationtime_ms: 0,
        utc_offset_seconds: 0,
        timezone: '',
        timezone_abbreviation: '',
        elevation: 0,
        hourly_units: {
            time: '',
            temperature_2m: '',
        },
        hourly: {
            time: [],
            temperature_2m: [],
        },
    });
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>('');
    const [options, setOptions] = useState<EChartsOption>({
        xAxis: {
            type: 'category',
            data: []
        },
        yAxis: {
            type: 'value'
        },
        series: [
            {
                data: [],
                type: 'line',
                name: 'Температура'
            }
        ],
        title: {
            textStyle: {
                fontSize: 15
            },
            subtextStyle: {
                fontSize: 10
            }
        },
        tooltip: {
            trigger: 'axis',
        },
    });
    const [cityData, setCityData] = useState<LocationResult>({
        id: 0,
        name: '',
        latitude: 0,
        longitude: 0,
        elevation: 0,
        feature_code: '',
        country_code: '',
        country: '',
        timezone: ''
    })
    const [searchCity, setSearchCity] = useState<string>('');
    const [api, contextHolder] = notification.useNotification();

    const { Search } = Input;

    const onSearch: SearchProps['onSearch'] = (value, _e) => setSearchCity(value);

    const getWeatherData = async (name: string) => {
        if (!name) {
            setTimeout(() => {
                setLoading(false);
            }, 1000);
            return;
        }
        try {
            setLoading(true);
            setError('');

            const result: GeocodingResponse = await getLocation(name);
            console.log(result);
            const currentCity = result.results[0];
            if (!currentCity) {
                throw new Error('Город не найден');
            }
            setCityData(currentCity);

            const obj = {
                hourly: 'temperature_2m',
                latitude: currentCity.latitude,
                longitude: currentCity.longitude,
                forecast_days: '7'
            };

            const res: ForecastResponse = await getWeather(obj);
            console.log(res);
            setData(res);
        } catch (error: any) {
            const message = error.message || 'Неизвестная ошибка';
            setError(message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        getWeatherData(searchCity);
    }, [searchCity])

    useEffect(() => {
        if (error) {
            api.error({
                message: 'Ошибка',
                description: error,
                placement: 'topRight',
                duration: 3,
            });
        } else if (data && data.hourly.time.length > 0) {
            const pointMap: { [key: string]: number } = {
                '1': 6,
                '2': 24,
                '3': 72,
                '4': 168
            };

            const sliceCount = pointMap[props.forecastDays] || 0;
            console.log(sliceCount);

            // Обрезаем данные
            const slicedTimes = data.hourly.time.slice(0, sliceCount);
            const slicedTemps = data.hourly.temperature_2m.slice(0, sliceCount);

            console.log(slicedTimes);
            console.log(slicedTemps);

            const formattedTimes = slicedTimes.map(t =>
                new Date(t).toLocaleTimeString([], {
                    year: '2-digit',
                    month: 'numeric',
                    day: 'numeric',
                    hour: 'numeric',
                    minute: 'numeric'
                })
            );

            setOptions({
                xAxis: {
                    type: 'category',
                    data: formattedTimes
                },
                yAxis: {
                    type: 'value'
                },
                series: [
                    {
                        type: 'line',
                        name: 'Температура',
                        data: slicedTemps
                    }
                ],
                title: {
                    textStyle: {
                        fontSize: 15
                    },
                    subtextStyle: {
                        fontSize: 10
                    },
                    text: cityData.name,
                    subtext: cityData.country,
                },
                tooltip: {
                    trigger: 'axis',
                    formatter: function (params: any) {
                        const param = params[0];
                        return `${param.axisValue}<br/>${param.seriesName}: ${param.value}°C`;
                    }
                }
            });
        }
    }, [data, props.forecastDays, error])

    if (loading) return <Spin indicator={<LoadingOutlined spin />} size="large" />;
    if (error) return (
        <>
            {contextHolder}
            <Search placeholder="Введите город" allowClear onSearch={onSearch} style={{ width: 200, padding: 10 }} />
            <Empty />
        </>
    );
    if (data.hourly.time.length == 0) return (
        <>
            <Search placeholder="Введите город" allowClear onSearch={onSearch} style={{ width: 200, padding: 10 }} />
            <Empty />
        </>
    );
    return (
        <>
            {contextHolder}
            <Search placeholder="Введите город" allowClear onSearch={onSearch} style={{ width: 200, padding: 10 }} />
            <Chart option={options} />
        </>
    );
};

export default WeatherPanel;