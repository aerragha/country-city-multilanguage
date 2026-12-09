# country-city-multilanguage

An offline country and city list for JavaScript and TypeScript with names in **English, French and Arabic**. Use it to fill a country dropdown, show cities for the selected country, or display a place name in the user's language. The package bundles 229 country and territory entries and 74,158 city entries as JSON. Lookups are synchronous and work without an API key or network connection.

[View the package on npm](https://www.npmjs.com/package/country-city-multilanguage)

## Installation

```sh
npm install country-city-multilanguage
```

## Show Moroccan cities in Arabic

Filter cities using the English country name, then choose the label to display. Each country and city has the fields `label` (English), `label_fr` (French) and `label_ar` (Arabic).

```js
import { getCitiesByCountry, getCityByLabel, getCountryByLabel } from 'country-city-multilanguage';

const country = getCountryByLabel('morocco');
// { label: 'Morocco', label_ar: 'المغرب', label_fr: 'Maroc' }

const options = getCitiesByCountry(country.label).map(city => ({
  value: city.label,
  text: city.label_ar
}));

const city = getCityByLabel('Morocco', 'khouribga');
console.log(city.label_ar); // خريبكة
```

CommonJS applications can also use `require('country-city-multilanguage')`.

## API

| Function | Result |
| --- | --- |
| `getCountries()` | All country and territory entries. |
| `getCountryByLabel(label)` | A country matching the English label (case-insensitive), or `undefined`. |
| `getCities()` | All city groups, each with a `country` name and a `cities` array. |
| `getCitiesByCountry(countryLabel)` | Cities for the exact English country label (case-sensitive), or an empty array. |
| `getCityByLabel(countryLabel, cityLabel)` | A city matching the English city label (case-insensitive) within the exact country, or `undefined`. |

## Contributing

Run `npm ci`, `npm run lint` and `npm test` before submitting a pull request. The tests build the package and check its public functions against the bundled dataset.

## License

[MIT](LICENSE)
