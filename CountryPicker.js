import React, { useState, useEffect } from 'react';
import { Modal, View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { countries } from './index.js';

const alpha3ToAlpha2 = {
  'AFG': 'af', 'ALA': 'ax', 'ALB': 'al', 'DZA': 'dz', 'ASM': 'as', 'AND': 'ad', 'AGO': 'ao', 'AIA': 'ai', 'ATA': 'aq',
  'ATG': 'ag', 'ARG': 'ar', 'ARM': 'am', 'ABW': 'aw', 'AUS': 'au', 'AUT': 'at', 'AZE': 'az', 'BHS': 'bs', 'BHR': 'bh',
  'BGD': 'bd', 'BRB': 'bb', 'BLR': 'by', 'BEL': 'be', 'BLZ': 'bz', 'BEN': 'bj', 'BMU': 'bm', 'BTN': 'bt', 'BOL': 'bo',
  'BES': 'bq', 'BIH': 'ba', 'BWA': 'bw', 'BVT': 'bv', 'BRA': 'br', 'IOT': 'io', 'BRN': 'bn', 'BGR': 'bg', 'BFA': 'bf',
  'BDI': 'bi', 'CPV': 'cv', 'KHM': 'kh', 'CMR': 'cm', 'CAN': 'ca', 'CYM': 'ky', 'CAF': 'cf', 'TCD': 'td', 'CHL': 'cl',
  'CHN': 'cn', 'CXR': 'cx', 'CCK': 'cc', 'COL': 'co', 'COM': 'km', 'COG': 'cg', 'COD': 'cd', 'COK': 'ck', 'CRI': 'cr',
  'CIV': 'ci', 'HRV': 'hr', 'CUB': 'cu', 'CUW': 'cw', 'CYP': 'cy', 'CZE': 'cz', 'DNK': 'dk', 'DJI': 'dj', 'DMA': 'dm',
  'DOM': 'do', 'ECU': 'ec', 'EGY': 'eg', 'SLV': 'sv', 'GNQ': 'gq', 'ERI': 'er', 'EST': 'ee', 'SWZ': 'sz', 'ETH': 'et',
  'FLK': 'fk', 'FRO': 'fo', 'FJI': 'fj', 'FIN': 'fi', 'FRA': 'fr', 'GUF': 'gf', 'PYF': 'pf', 'ATF': 'tf', 'GAB': 'ga',
  'GMB': 'gm', 'GEO': 'ge', 'DEU': 'de', 'GHA': 'gh', 'GIB': 'gi', 'GRC': 'gr', 'GRL': 'gl', 'GRD': 'gd', 'GLP': 'gp',
  'GUM': 'gu', 'GTM': 'gt', 'GGY': 'gg', 'GIN': 'gn', 'GNB': 'gw', 'GUY': 'gy', 'HTI': 'ht', 'HMD': 'hm', 'VAT': 'va',
  'HND': 'hn', 'HKG': 'hk', 'HUN': 'hu', 'ISL': 'is', 'IND': 'in', 'IDN': 'id', 'IRN': 'ir', 'IRQ': 'iq', 'IRL': 'ie',
  'IMN': 'im', 'ISR': 'il', 'ITA': 'it', 'JAM': 'jm', 'JPN': 'jp', 'JEY': 'je', 'JOR': 'jo', 'KAZ': 'kz', 'KEN': 'ke',
  'KIR': 'ki', 'PRK': 'kp', 'KOR': 'kr', 'KWT': 'kw', 'KGZ': 'kg', 'LAO': 'la', 'LVA': 'lv', 'LBN': 'lb', 'LSO': 'ls',
  'LBR': 'lr', 'LBY': 'ly', 'LIE': 'li', 'LTU': 'lt', 'LUX': 'lu', 'MAC': 'mo', 'MDG': 'mg', 'MWI': 'mw', 'MYS': 'my',
  'MDV': 'mv', 'MLI': 'ml', 'MLT': 'mt', 'MHL': 'mh', 'MTQ': 'mq', 'MRT': 'mr', 'MUS': 'mu', 'MYT': 'yt', 'MEX': 'mx',
  'FSM': 'fm', 'MDA': 'md', 'MCO': 'mc', 'MNG': 'mn', 'MNE': 'me', 'MSR': 'ms', 'MAR': 'ma', 'MOZ': 'mz', 'MMR': 'mm',
  'NAM': 'na', 'NRU': 'nr', 'NPL': 'np', 'NLD': 'nl', 'NCL': 'nc', 'NZL': 'nz', 'NIC': 'ni', 'NER': 'ne', 'NGA': 'ng',
  'NIU': 'nu', 'NFK': 'nf', 'MKD': 'mk', 'MNP': 'mp', 'NOR': 'no', 'OMN': 'om', 'PAK': 'pk', 'PLW': 'pw', 'PSE': 'ps',
  'PAN': 'pa', 'PNG': 'pg', 'PRY': 'py', 'PER': 'pe', 'PHL': 'ph', 'PCN': 'pn', 'POL': 'pl', 'PRT': 'pt', 'PRI': 'pr',
  'QAT': 'qa', 'REU': 're', 'ROU': 'ro', 'RUS': 'ru', 'RWA': 'rw', 'BLM': 'bl', 'SHN': 'sh', 'KNA': 'kn', 'LCA': 'lc',
  'MAF': 'mf', 'SPM': 'pm', 'VCT': 'vc', 'WSM': 'ws', 'SMR': 'sm', 'STP': 'st', 'SAU': 'sa', 'SEN': 'sn', 'SRB': 'rs',
  'SYC': 'sc', 'SLE': 'sl', 'SGP': 'sg', 'SXM': 'sx', 'SVK': 'sk', 'SVN': 'si', 'SLB': 'sb', 'SOM': 'so', 'ZAF': 'za',
  'SGS': 'gs', 'SSD': 'ss', 'ESP': 'es', 'LKA': 'lk', 'SDN': 'sd', 'SUR': 'sr', 'SJM': 'sj', 'SWE': 'se', 'CHE': 'ch',
  'SYR': 'sy', 'TWN': 'tw', 'TJK': 'tj', 'TZA': 'tz', 'THA': 'th', 'TLS': 'tl', 'TGO': 'tg', 'TKL': 'tk', 'TON': 'to',
  'TTO': 'tt', 'TUN': 'tn', 'TUR': 'tr', 'TKM': 'tm', 'TCA': 'tc', 'TUV': 'tv', 'UGA': 'ug', 'UKR': 'ua', 'ARE': 'ae',
  'GBR': 'gb', 'USA': 'us', 'UMI': 'um', 'URY': 'uy', 'UZB': 'uz', 'VUT': 'vu', 'VEN': 've', 'VNM': 'vn', 'VGB': 'vg',
  'VIR': 'vi', 'WLF': 'wf', 'ESH': 'eh', 'YEM': 'ye', 'ZMB': 'zm', 'ZWE': 'zw'
};

const getFlagUrl = (code) => {
  const alpha2 = alpha3ToAlpha2[code] || code.toLowerCase();
  return `https://flagcdn.com/w40/${alpha2}.png`;
};

const CountryPicker = ({
  visible,
  onClose,
  onSelect,
  onChange, // For multi-select or continuous updates
  initialValue = null,
  multiSelect = false,
  style = {},
  searchPlaceholder = 'Search countries...',
  itemStyle = {},
  textStyle = {},
  selectedStyle = {},
  filterFunction, // Custom filter function
  showDialCode = true,
  showFlag = true,
  flagStyle = {},
}) => {
  const [search, setSearch] = useState('');
  const [filteredCountries, setFilteredCountries] = useState(countries);
  const [selected, setSelected] = useState(multiSelect ? [] : initialValue);

  useEffect(() => {
    let filtered = countries;
    if (filterFunction) {
      filtered = countries.filter(filterFunction);
    }
    if (search) {
      filtered = filtered.filter(country =>
        country.name.toLowerCase().includes(search.toLowerCase()) ||
        country.code.toLowerCase().includes(search.toLowerCase()) ||
        country.dial_code.includes(search)
      );
    }
    setFilteredCountries(filtered);
  }, [search, filterFunction]);

  const handleSelect = (item) => {
    if (multiSelect) {
      const newSelected = selected.includes(item.code)
        ? selected.filter(code => code !== item.code)
        : [...selected, item.code];
      setSelected(newSelected);
      onChange && onChange(newSelected.map(code => countries.find(c => c.code === code)));
    } else {
      setSelected(item.code);
      onSelect && onSelect(item);
      onClose();
    }
  };

  const isSelected = (code) => multiSelect ? selected.includes(code) : selected === code;

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.item,
        itemStyle,
        isSelected(item.code) && [styles.selectedItem, selectedStyle]
      ]}
      onPress={() => handleSelect(item)}
    >
      {showFlag && <Image source={{ uri: getFlagUrl(item.code) }} style={[styles.flagImage, flagStyle]} />}
      <Text style={[styles.name, textStyle]}>{item.name}</Text>
      {showDialCode && <Text style={[styles.code, textStyle]}>({item.dial_code})</Text>}
    </TouchableOpacity>
  );

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.container, style]}>
        <TextInput
          style={styles.search}
          placeholder={searchPlaceholder}
          value={search}
          onChangeText={setSearch}
        />
        <FlatList
          data={filteredCountries}
          keyExtractor={(item) => item.code}
          renderItem={renderItem}
        />
        {multiSelect && (
          <TouchableOpacity style={styles.doneButton} onPress={() => {
            onSelect && onSelect(selected.map(code => countries.find(c => c.code === code)));
            onClose();
          }}>
            <Text style={styles.doneText}>Done</Text>
          </TouchableOpacity>
        )}
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeText}>Close</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  search: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  selectedItem: {
    backgroundColor: '#e0f7fa',
  },
  flagImage: {
    width: 30,
    height: 20,
    marginRight: 10,
  },
  name: {
    flex: 1,
    fontSize: 16,
  },
  code: {
    fontSize: 14,
    color: '#666',
  },
  closeButton: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#dc3545',
    borderRadius: 5,
    alignItems: 'center',
  },
  closeText: {
    color: '#fff',
    fontSize: 16,
  },
  doneButton: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#28a745',
    borderRadius: 5,
    alignItems: 'center',
  },
  doneText: {
    color: '#fff',
    fontSize: 16,
  },
});

export default CountryPicker;