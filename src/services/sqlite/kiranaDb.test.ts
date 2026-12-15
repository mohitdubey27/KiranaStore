jest.mock('react-native-sqlite-storage', () => ({
  __esModule: true,
  default: {
    enablePromise: jest.fn(),
    openDatabase: jest.fn(),
  },
}));

const loadKiranaDb = (database: any) => {
  let kiranaDb: any;

  jest.isolateModules(() => {
    const SQLite = require('react-native-sqlite-storage').default;
    SQLite.openDatabase.mockResolvedValue(database);
    kiranaDb = require('./kiranaDb');
  });

  return kiranaDb;
};

describe('getReportOverview', () => {
  it('reads total sales and profit from kirana db for the selected period', async () => {
    const database = {
      executeSql: jest.fn((query: string) => {
        if (query.includes('PRAGMA table_info')) {
          return Promise.resolve([{ rows: { length: 0, item: () => null } }]);
        }

        if (query.includes('SUM') && query.includes('FROM bills')) {
          return Promise.resolve([
            { rows: { length: 1, item: () => ({ total: 12500 }) } },
          ]);
        }

        if (query.includes('bill_items') && query.includes('purchase_price')) {
          return Promise.resolve([
            { rows: { length: 1, item: () => ({ total: 4200 }) } },
          ]);
        }

        if (query.includes('GROUP BY') || query.includes('SUM(bi')) {
          return Promise.resolve([
            {
              rows: {
                length: 1,
                item: () => ({
                  sold_qty: 18,
                  name_en: 'Rice',
                  name_hi: 'चावल',
                  unit: 'kg',
                }),
              },
            },
          ]);
        }

        return Promise.resolve([{ rows: { length: 0, item: () => null } }]);
      }),
    };

    const kiranaDb = loadKiranaDb(database);
    const result = await kiranaDb.getReportOverview('sevenDays');

    expect(result.totalSales).toBe(12500);
    expect(result.totalProfit).toBe(4200);
    expect(result.topSelling).toHaveLength(1);
    expect(result.topSelling[0].name).toBe('चावल (Rice)');
  });
});

describe('createInventoryItem', () => {
  it('returns the inserted row id when sqlite provides it in the transaction callback', async () => {
    const database = {
      executeSql: jest.fn(() =>
        Promise.resolve([{ rows: { length: 0, item: () => null } }]),
      ),
      transaction: jest.fn((callback: any, error?: any, success?: any) => {
        const tx = {
          executeSql: jest.fn(
            (
              sql: string,
              params: any[],
              successCallback?: any,
              errorCallback?: any,
            ) => {
              if (typeof successCallback === 'function') {
                successCallback({}, { insertId: 44 });
              }
              return Promise.resolve([{}]);
            },
          ),
        };

        callback(tx);
        if (typeof success === 'function') {
          success();
        }
      }),
    };

    const kiranaDb = loadKiranaDb(database);

    await expect(
      kiranaDb.createInventoryItem({
        name: 'Rice (Basmati)',
        quantity: 10,
        unit: 'kg',
        category: 'grocery',
        purchasePrice: 40,
        sellingPrice: 45,
        minStockAlert: 5,
        totalSold: 0,
        updatedAt: '2024-01-01T00:00:00.000Z',
      }),
    ).resolves.toBe('44');
  });

  it('throws when an inventory item with the same normalized name already exists', async () => {
    const database = {
      executeSql: jest.fn((query: string) => {
        if (query.includes('SELECT id FROM inventory_items')) {
          return Promise.resolve([
            { rows: { length: 1, item: () => ({ id: 7 }) } },
          ]);
        }
        return Promise.resolve([{ rows: { length: 0, item: () => null } }]);
      }),
      transaction: jest.fn((callback: any, error?: any, success?: any) => {
        const tx = {
          executeSql: jest.fn(
            (
              sql: string,
              params: any[],
              successCallback?: any,
              errorCallback?: any,
            ) => {
              if (typeof successCallback === 'function') {
                successCallback({}, { insertId: 99 });
              }
              return Promise.resolve([{}]);
            },
          ),
        };

        callback(tx);
        if (typeof success === 'function') {
          success();
        }
      }),
    };

    const kiranaDb = loadKiranaDb(database);

    await expect(
      kiranaDb.createInventoryItem({
        name: 'Rice (Basmati)',
        quantity: 10,
        unit: 'kg',
        category: 'grocery',
        purchasePrice: 40,
        sellingPrice: 45,
        minStockAlert: 5,
      }),
    ).rejects.toThrow('already exists');
  });
});
