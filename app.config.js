const { readFileSync } = require('node:fs');
const { join } = require('node:path');

const source = JSON.parse(readFileSync(join(__dirname, 'app.json'), 'utf8'));
const apiUrl = process.env.EXPO_PUBLIC_API_URL ?? '';
const cleartext = apiUrl.length === 0 || apiUrl.startsWith('http://');
const expo = source.expo;

module.exports = {
  ...expo,
  ios: {
    ...expo.ios,
    infoPlist: {
      ...expo.ios?.infoPlist,
      ...(cleartext ? { NSAppTransportSecurity: { NSAllowsLocalNetworking: true } } : {}),
    },
  },
  android: {
    ...expo.android,
    usesCleartextTraffic: cleartext,
  },
};
