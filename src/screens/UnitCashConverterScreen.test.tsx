import React from 'react';
import ReactTestRenderer, { act } from 'react-test-renderer';
import * as sqliteService from '../services/sqlite';

jest.mock('../i18n/LanguageContext', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    language: 'english',
  }),
}));

jest.mock('../theme', () => ({
  useTheme: () => ({
    colors: {
      background: '#fff',
      surface: '#f5f5f5',
      primary: '#f97316',
      onPrimary: '#fff',
      textPrimary: '#111827',
      textMuted: '#6b7280',
      border: '#e5e7eb',
      placeholder: '#9ca3af',
      shadow: '#000',
    },
  }),
}));

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    goBack: jest.fn(),
    navigate: jest.fn(),
  }),
  useRoute: () => ({
    params: { selectedId: 'item-1' },
  }),
}));

jest.mock('lucide-react-native', () => ({
  ArrowLeft: () => null,
}));

jest.mock('../components/BackButton', () => 'BackButton');
jest.mock('../utils/getItemIcon', () => () => null);

jest.mock('../services/sqlite', () => ({
  getInventoryItems: jest.fn(async () => [
    {
      id: 'item-1',
      nameEn: 'Rice',
      nameHi: 'चावल',
      quantity: 10,
      unit: 'kg',
      category: 'grain',
      purchasePrice: 40,
      sellingPrice: 50,
      minStockAlert: 2,
      totalSold: 0,
      updatedAt: '2024-01-01',
    },
  ]),
}));

import UnitCashConverterScreen from './UnitCashConverterScreen';

test('loads inventory data from the database for the converter', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;

  await act(async () => {
    renderer = ReactTestRenderer.create(<UnitCashConverterScreen />);
    await Promise.resolve();
  });

  expect(renderer).toBeTruthy();
  expect(sqliteService.getInventoryItems).toHaveBeenCalledTimes(1);
});
