import axios from 'axios';
import type { ForecastResponse, GeocodingResponse } from '../models/weather';

export async function getWeather(obj: {}): Promise<ForecastResponse> {
    const params = new URLSearchParams(obj);

    const url = `https://api.open-meteo.com/v1/forecast`;

    const response = await axios.get(url, {
        params: params
    });

    const result = response.data;

    return result;
}


export async function getLocation(name: string): Promise<GeocodingResponse> {
    const params = {
        name: name,
        count: '1',
        language: 'ru',
        format: 'json'
    }

    const response = await axios.get('https://geocoding-api.open-meteo.com/v1/search', {
        params: new URLSearchParams(params)
    });

    const result: GeocodingResponse = response.data;

    return result;
}