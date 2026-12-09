const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { getCountries, getCountryByLabel } = require('..');
const countriesData = require('../src/data/countries.min.json');

describe('countries module', () => {
    it('should return all countries data', () => {
        assert.deepStrictEqual(getCountries(), countriesData);
    });

    it('should return the correct country by label (case-insensitive)', () => {
        const country = countriesData[0];
        assert.deepStrictEqual(getCountryByLabel(country.label.toUpperCase()), country);
    });

    it('should return undefined for a non-existent country label', () => {
        assert.equal(getCountryByLabel('NonExistentCountry'), undefined);
    });
});
