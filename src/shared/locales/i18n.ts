import 'intl-pluralrules';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as RNLocalize from 'react-native-localize';
import dayjs from 'dayjs';
import 'dayjs/locale/ru';
import 'dayjs/locale/en';
import en from './en';
import ru from './ru';

const deviceLanguage = RNLocalize.getLocales()[0].languageTag;
const langCode = deviceLanguage.split('-')[0];

i18n.use(initReactI18next).init({
  resources: {
    ru,
    en,
  },
  lng: langCode,
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

i18n.on('languageChanged', lng => {
  dayjs.locale(lng);
});

dayjs.locale(i18n.language);

export default i18n;
