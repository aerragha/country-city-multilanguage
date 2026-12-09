import { City, CityObj } from './types';
export declare const getCities: () => CityObj[];
export declare const getCitiesByCountry: (countryLabel: string) => City[];
export declare const getCityByLabel: (countryLabel: string, cityLabel: string) => City | undefined;
