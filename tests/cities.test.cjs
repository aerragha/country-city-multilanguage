const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { getCities, getCitiesByCountry, getCityByLabel } = require('..');
const citiesData = require('../src/data/cities.min.json');

describe('cities module', () => {
    it('should return all cities data', () => {
        assert.deepStrictEqual(getCities(), citiesData);
    });

    it('should return cities for a valid country', () => {
        const country = citiesData[0];
        assert.deepStrictEqual(getCitiesByCountry(country.country), country.cities);
    });

    it('should return an empty array for an invalid country', () => {
        assert.deepStrictEqual(getCitiesByCountry('NonExistentCountry'), []);
    });

    it('should return the correct city by label (case-insensitive)', () => {
        const country = citiesData[0];
        const city = country.cities[0];
        assert.deepStrictEqual(getCityByLabel(country.country, city.label.toUpperCase()), city);
    });

    it('should return undefined for a non-existent city', () => {
        const country = citiesData[0];
        assert.equal(getCityByLabel(country.country, 'NonExistentCity'), undefined);
    });

    it('should return undefined for a non-existent country', () => {
        assert.equal(getCityByLabel('NonExistentCountry', 'AnyCity'), undefined);
    });
});

it('should include Palestinian cities with multilingual labels', () => {
    assert.equal(getCitiesByCountry('Palestine').length, 20);
    assert.deepStrictEqual(getCityByLabel('Palestine', 'gaza'), {
        label: 'Gaza',
        label_ar: 'غزة',
        label_fr: 'Gaza'
    });
    assert.equal(getCityByLabel('Palestine', 'Jerusalem').label_ar, 'القدس');
    assert.ok(getCityByLabel('Israel', 'Jerusalem'));
});
