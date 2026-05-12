const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const appJson = require('./app.json');

module.exports = {
  expo: {
    ...appJson.expo,
    android: {
      ...(appJson.expo.android || {}),
      // Hosted APIs often use http://; Android blocks cleartext unless this is true.
      usesCleartextTraffic: true,
    },
    extra: {
      ...(appJson.expo.extra || {}),
      EXPO_PUBLIC_API_URL: process.env.EXPO_PUBLIC_API_URL || '',
    },
  },
};
