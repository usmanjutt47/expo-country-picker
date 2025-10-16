import countries from './country-data.js';
import CountryPicker from './CountryPicker.js';
import PhoneInput from './PhoneInput.js';

export function getCountryList() {
  return countries;
}

export { countries, CountryPicker, PhoneInput };
