import React from 'react';
import { Text, TouchableOpacity } from 'react-native';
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

const mockNavigation = {
  navigate: jest.fn(),
  goBack: jest.fn(),
};

jest.mock('@react-navigation/native', () => ({
  useNavigation: jest.fn(() => mockNavigation),
  useRoute: () => ({ params: {} }),
}));

jest.mock('lucide-react-native', () => ({
  ChevronLeft: () => null,
  Search: () => null,
  Plus: () => null,
  Trash2: () => null,
  CreditCard: () => null,
}));

jest.mock('../services/sqlite', () => ({
  getInventoryItems: jest.fn(async () => [
    {
      id: 'item-1',
      name: 'चावल (Rice)',
      quantity: 50,
      unit: 'kg',
      category: 'grain',
      purchasePrice: 40,
      sellingPrice: 50,
      minStockAlert: 2,
      totalSold: 0,
      updatedAt: null,
    },
  ]),
  sellInventoryItem: jest.fn(async () => ({
    id: 'item-1',
    quantity: 48,
    totalSold: 2,
  })),
}));

import CreateBillScreen from './CreateBillScreen';

test('loads inventory from the database before adding items', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;

  await act(async () => {
    renderer = ReactTestRenderer.create(<CreateBillScreen />);
    await Promise.resolve();
  });

  expect(renderer).toBeTruthy();
  expect(sqliteService.getInventoryItems).toHaveBeenCalledTimes(1);
});

test('deducts sold quantity from the selected inventory item when added to the bill', async () => {
  mockNavigation.navigate.mockClear();
  mockNavigation.goBack.mockClear();

  let renderer: ReactTestRenderer.ReactTestRenderer | undefined;

  await act(async () => {
    renderer = ReactTestRenderer.create(<CreateBillScreen />);
    await Promise.resolve();
  });

  const addButton = renderer!.root
    .findAllByType(TouchableOpacity)
    .find(node =>
      node
        .findAllByType(Text)
        .some(textNode => textNode.props.children === 'addItem'),
    );

  expect(addButton).toBeTruthy();
  await act(async () => {
    addButton?.props.onPress();
  });

  expect(mockNavigation.navigate).toHaveBeenCalledWith(
    'AddBillItem',
    expect.objectContaining({ onGoBack: expect.any(Function) }),
  );

  const onGoBack = mockNavigation.navigate.mock.calls[0][1].onGoBack;
  await act(async () => {
    await onGoBack({ itemId: 'item-1', qty: 2, unit: 'kg', pricePerUnit: 50 });
  });

  expect(sqliteService.sellInventoryItem).toHaveBeenCalledWith({
    itemId: 'item-1',
    qty: 2,
  });
  expect(renderer!.toJSON()).toBeTruthy();
});
