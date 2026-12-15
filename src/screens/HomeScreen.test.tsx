import React from 'react';
import renderer, { act } from 'react-test-renderer';
import HomeScreen from './HomeScreen';
import {
  getHomeStats,
  getTopSellingItems,
  subscribeToDbChanges,
} from '../services/sqlite/kiranaDb';

const mockDbChangeListeners = new Set<() => void>();

jest.mock('lucide-react-native', () => ({
  Plus: 'Plus',
  ShoppingCart: 'ShoppingCart',
  Package: 'Package',
  ArrowRightLeft: 'ArrowRightLeft',
  Users: 'Users',
  AlertTriangle: 'AlertTriangle',
}));

jest.mock('../components/SalesCard', () => 'SalesCard');
jest.mock('../components/StatCard', () => 'StatCard');
jest.mock('../components/QuickActionButton', () => 'QuickActionButton');
jest.mock('../components/TopSellingItem', () => 'TopSellingItem');
jest.mock('../components/Loader', () => 'Loader');

jest.mock('../services/sqlite/kiranaDb', () => ({
  getHomeStats: jest.fn(),
  getTopSellingItems: jest.fn(),
  subscribeToDbChanges: jest.fn((listener: () => void) => {
    mockDbChangeListeners.add(listener);
    return () => mockDbChangeListeners.delete(listener);
  }),
}));

jest.mock('../i18n/LanguageContext', () => ({
  useTranslation: () => ({
    t: (key: string) => key,
  }),
}));

jest.mock('@react-navigation/native', () => ({
  useNavigation: () => ({
    navigate: jest.fn(),
  }),
  useFocusEffect: jest.fn(),
}));

jest.mock('../theme', () => ({
  useTheme: () => ({
    colors: {
      background: '#fff',
      surface: '#fff',
      border: '#eee',
      textPrimary: '#111',
      textMuted: '#666',
      primary: '#f97316',
      onPrimary: '#fff',
      danger: '#ef4444',
    },
  }),
}));

describe('HomeScreen', () => {
  beforeEach(() => {
    mockDbChangeListeners.clear();
    jest.clearAllMocks();
    (getHomeStats as jest.Mock).mockResolvedValue({
      totalSales: 1200,
      totalSalesPercentage: 12,
      totalDebt: 400,
      totalItems: 15,
      lowStockCount: 2,
    });
    (getTopSellingItems as jest.Mock).mockResolvedValue([
      { rank: 1, name: 'Rice', quantity: '10 pcs' },
    ]);
  });

  it('reloads when the database emits a change', async () => {
    await act(async () => {
      renderer.create(<HomeScreen />);
    });

    expect(subscribeToDbChanges).toHaveBeenCalledTimes(1);
    expect(getHomeStats).toHaveBeenCalledTimes(1);
    expect(getTopSellingItems).toHaveBeenCalledTimes(1);

    await act(async () => {
      mockDbChangeListeners.forEach(listener => listener());
    });

    expect(getHomeStats).toHaveBeenCalledTimes(2);
    expect(getTopSellingItems).toHaveBeenCalledTimes(2);
  });
});
