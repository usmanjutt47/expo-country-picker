# Expo Country Picker

[![npm version](https://badge.fury.io/js/expo-country-picker.svg)](https://badge.fury.io/js/expo-country-picker)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React Native](https://img.shields.io/badge/React%20Native-0.60%2B-blue.svg)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-45%2B-black.svg)](https://expo.dev/)

A fully customizable, performant country picker component for Expo and React Native applications. Features a complete list of countries with flags, names, and dial codes. Includes search functionality, multi-select support, and extensive customization options.

## ✨ Features

- 🚀 **Fast & Lightweight**: Optimized for performance with minimal bundle size
- 🔍 **Search Functionality**: Real-time search through countries
- 🎯 **Multi-select Support**: Select multiple countries when needed
- 🏳️ **Flag Display**: Country flags using reliable CDN
- 📞 **Dial Codes**: International dialing codes included
- 🎨 **Highly Customizable**: Extensive styling and theming options
- 📱 **Expo Compatible**: Works seamlessly with Expo and bare React Native
- 🔧 **TypeScript Ready**: Full TypeScript support included

## 📦 Installation

```bash
npm install expo-country-picker
```

```bash
yarn add expo-country-picker
```

```bash
pnpm add expo-country-picker
```

### Peer Dependencies

This package requires the following peer dependencies:

```json
{
  "react": ">=16.8.0",
  "react-native": ">=0.60.0"
}
```

## 🚀 Quick Start

### Basic Country Picker

```jsx
import React, { useState } from 'react';
import { View, Button, Text } from 'react-native';
import { CountryPicker } from 'expo-country-picker';

export default function App() {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(null);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Button
        title="Select Country"
        onPress={() => setModalVisible(true)}
      />
      {selectedCountry && (
        <Text style={{ marginTop: 20 }}>
          Selected: {selectedCountry.name} ({selectedCountry.dial_code})
        </Text>
      )}

      <CountryPicker
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        onSelect={setSelectedCountry}
      />
    </View>
  );
}
```

### Phone Input Component

```jsx
import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { PhoneInput } from 'expo-country-picker';

export default function App() {
  const [phoneNumber, setPhoneNumber] = useState('');

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ marginBottom: 10 }}>Enter your phone number:</Text>
      <PhoneInput
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        placeholder="Enter phone number"
        defaultCountry="US"
      />
      <Text style={{ marginTop: 10 }}>Full number: {phoneNumber}</Text>
    </View>
  );
}
```

## 📚 API Reference

### CountryPicker

A modal-based country picker with search and selection capabilities.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `visible` | `boolean` | - | Controls modal visibility (required) |
| `onClose` | `function` | - | Called when modal should close (required) |
| `onSelect` | `function` | - | Called with selected country object (required) |
| `onChange` | `function` | - | Called during multi-select updates |
| `initialValue` | `string \| string[]` | `null` | Pre-selected country code(s) |
| `multiSelect` | `boolean` | `false` | Enable multiple country selection |
| `style` | `object` | `{}` | Modal container style |
| `itemStyle` | `object` | `{}` | Individual country item style |
| `textStyle` | `object` | `{}` | Text styling for country names |
| `selectedStyle` | `object` | `{}` | Style for selected items |
| `searchPlaceholder` | `string` | `'Search countries...'` | Search input placeholder text |
| `filterFunction` | `function` | - | Custom country filtering function |
| `showDialCode` | `boolean` | `true` | Display dial codes in list |
| `showFlag` | `boolean` | `true` | Display country flags |
| `flagStyle` | `object` | `{}` | Flag image styling |

#### Example with Advanced Customization

```jsx
<CountryPicker
  visible={modalVisible}
  onClose={() => setModalVisible(false)}
  onSelect={handleCountrySelect}
  multiSelect={true}
  initialValue={['USA', 'GBR']}
  style={{ backgroundColor: '#f8f9fa' }}
  itemStyle={{ padding: 15, borderRadius: 8 }}
  textStyle={{ fontSize: 16, fontWeight: '500' }}
  selectedStyle={{ backgroundColor: '#e3f2fd' }}
  searchPlaceholder="Find your country..."
  showDialCode={true}
  showFlag={true}
  filterFunction={(country) => country.name.length > 3}
/>
```

### PhoneInput

A complete phone number input with integrated country selection.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `value` | `string` | `''` | Current phone number value |
| `onChangeText` | `function` | - | Called when value changes (required) |
| `placeholder` | `string` | `'Enter phone number'` | Input placeholder text |
| `defaultCountry` | `string` | `'PK'` | Default country code (ISO 3166-1 alpha-3) |
| `style` | `object` | `{}` | Container style |
| `inputStyle` | `object` | `{}` | TextInput style |
| `countryButtonStyle` | `object` | `{}` | Country selector button style |
| `textStyle` | `object` | `{}` | Text styling |
| `flagStyle` | `object` | `{}` | Flag image styling |
| `...pickerProps` | - | - | All CountryPicker props |

## 🌍 Country Data Structure

Each country object contains:

```typescript
{
  name: string;        // Full country name (e.g., "United States")
  code: string;        // ISO 3166-1 alpha-3 code (e.g., "USA")
  dial_code: string;   // International dial code (e.g., "+1")
}
```

### Accessing Country Data

```jsx
import { getCountryList } from 'expo-country-picker';

const countries = getCountryList();
console.log(countries.length); // Total number of countries
console.log(countries[0]);     // First country object
```

## 🎯 Advanced Usage Examples

### Custom Country Filtering

```jsx
const europeanCountries = countries.filter(country =>
  ['AUT', 'BEL', 'FRA', 'DEU', 'ITA'].includes(country.code)
);

<CountryPicker
  visible={visible}
  onClose={onClose}
  onSelect={onSelect}
  filterFunction={(country) => europeanCountries.some(c => c.code === country.code)}
/>
```

### Multi-Select with Custom Handling

```jsx
const [selectedCountries, setSelectedCountries] = useState([]);

const handleMultiSelect = (countries) => {
  setSelectedCountries(countries);
  console.log('Selected countries:', countries.map(c => c.name));
};

<CountryPicker
  visible={visible}
  onClose={onClose}
  onSelect={handleMultiSelect}
  onChange={setSelectedCountries}
  multiSelect={true}
  initialValue={['USA', 'CAN']}
/>
```

### Styled Phone Input

```jsx
<PhoneInput
  value={phone}
  onChangeText={setPhone}
  placeholder="Your phone number"
  defaultCountry="US"
  style={{ marginVertical: 10 }}
  inputStyle={{
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 8,
    padding: 12
  }}
  countryButtonStyle={{
    backgroundColor: '#f0f0f0',
    borderRadius: 8
  }}
  textStyle={{ color: '#333' }}
/>
```

## 🧪 Testing

Since this is a React Native component, testing should be done within your Expo/React Native project. We recommend using `@testing-library/react-native`:

```bash
npm install --save-dev @testing-library/react-native
```

Example test:

```jsx
import { render, fireEvent } from '@testing-library/react-native';
import { CountryPicker } from 'expo-country-picker';

test('renders country picker', () => {
  const { getByText } = render(
    <CountryPicker
      visible={true}
      onClose={() => {}}
      onSelect={() => {}}
    />
  );

  expect(getByText('Search countries...')).toBeTruthy();
});
```

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Setup

```bash
git clone https://github.com/usmanjutt47/expo-country-picker.git
cd expo-country-picker
npm install
npm run test  # Run tests
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Country data sourced from ISO 3166-1 standards
- Flag images provided by [FlagCDN](https://flagcdn.com/)
- Built with ❤️ for the React Native community

## 📞 Support

- 📧 **Email**: usmanjutt47@gmail.com
- 🐛 **Issues**: [GitHub Issues](https://github.com/usmanjutt47/expo-country-picker/issues)
- 💬 **Discussions**: [GitHub Discussions](https://github.com/usmanjutt47/expo-country-picker/discussions)

---

**Made with ❤️ by [M.Usman Tariq](https://github.com/usmanjutt47)**