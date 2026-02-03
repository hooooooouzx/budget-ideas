'use client';

import { useState, useEffect } from 'react';
import { getCountryByCode } from '@/lib/countries';

const COUNTRY_STORAGE_KEY = 'user_country';

interface UserCurrencyState {
  countryCode: string;
  currencyCode: string;
  currencySymbol: string;
  countryName: string;
  isLoading: boolean;
}

export function useUserCurrency() {
  const [state, setState] = useState<UserCurrencyState>({
    countryCode: 'US',
    currencyCode: 'USD',
    currencySymbol: '$',
    countryName: 'United States',
    isLoading: true,
  });

  useEffect(() => {
    // Check for saved preference in localStorage
    const savedCountry = localStorage.getItem(COUNTRY_STORAGE_KEY);

    if (savedCountry) {
      const countryInfo = getCountryByCode(savedCountry);
      if (countryInfo) {
        setState({
          countryCode: countryInfo.code,
          currencyCode: countryInfo.currencyCode,
          currencySymbol: countryInfo.currencySymbol,
          countryName: countryInfo.name,
          isLoading: false,
        });
        return;
      }
    }

    // Try to detect from browser language
    const browserLang = navigator.language;
    const countryFromLang = detectCountryFromLanguage(browserLang);
    const countryInfo = getCountryByCode(countryFromLang);

    if (countryInfo) {
      setState({
        countryCode: countryInfo.code,
        currencyCode: countryInfo.currencyCode,
        currencySymbol: countryInfo.currencySymbol,
        countryName: countryInfo.name,
        isLoading: false,
      });
    } else {
      setState((prev) => ({ ...prev, isLoading: false }));
    }
  }, []);

  const setCountry = (countryCode: string) => {
    const countryInfo = getCountryByCode(countryCode);
    if (!countryInfo) return;

    localStorage.setItem(COUNTRY_STORAGE_KEY, countryCode);

    setState({
      countryCode: countryInfo.code,
      currencyCode: countryInfo.currencyCode,
      currencySymbol: countryInfo.currencySymbol,
      countryName: countryInfo.name,
      isLoading: false,
    });
  };

  return {
    ...state,
    setCountry,
  };
}

function detectCountryFromLanguage(lang: string): string {
  const languageCountryMap: Record<string, string> = {
    'en-US': 'US',
    'en-GB': 'GB',
    'en-AU': 'AU',
    'en-CA': 'CA',
    'zh-CN': 'CN',
    'zh-TW': 'TW',
    'zh-HK': 'HK',
    'ja': 'JP',
    'ja-JP': 'JP',
    'ko': 'KR',
    'ko-KR': 'KR',
    'de': 'DE',
    'de-DE': 'DE',
    'fr': 'FR',
    'fr-FR': 'FR',
    'es': 'ES',
    'es-ES': 'ES',
    'es-MX': 'MX',
    'it': 'IT',
    'pt': 'PT',
    'pt-BR': 'BR',
    'nl': 'NL',
    'ru': 'RU',
    'pl': 'PL',
    'tr': 'TR',
    'th': 'TH',
    'vi': 'VN',
    'id': 'ID',
  };

  // Try exact match
  if (languageCountryMap[lang]) {
    return languageCountryMap[lang];
  }

  // Try base language
  const baseLang = lang.split('-')[0];
  if (languageCountryMap[baseLang]) {
    return languageCountryMap[baseLang];
  }

  return 'US';
}
