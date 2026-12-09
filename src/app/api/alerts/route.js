import { query } from '@/lib/db';
import { success, error } from '@/lib/api-helpers';

export async function GET() {
  try {
    const lowStockRows = await query(`
      SELECT
        i.id,
        i.item_code,
        i.name,
        i.quantity,
        i.min_stock_level,
        i.unit,
        i.status,
        c.name AS category_name
      FROM inventory_items i
      LEFT JOIN categories c ON c.id = i.category_id
      WHERE i.quantity <= i.min_stock_level
        AND i.status != 'discontinued'
      ORDER BY (i.quantity = 0) DESC, (i.quantity * 1.0 / GREATEST(i.min_stock_level, 1)) ASC, i.name ASC
      LIMIT 20
    `);

    const lowStockItems = lowStockRows.map((row) => ({
      id: row.id,
      item_code: row.item_code,
      name: row.name,
      quantity: Number(row.quantity),
      min_stock_level: Number(row.min_stock_level),
      unit: row.unit || 'pcs',
      status: row.status,
      category_name: row.category_name || null,
    }));

    const overdueRows = await query(`
      SELECT
        b.id,
        b.borrower_name,
        b.expected_return_date,
        i.name AS item_name,
        i.item_code
      FROM borrows b
      JOIN inventory_items i ON i.id = b.item_id
      WHERE b.status = 'overdue'
         OR (b.status = 'borrowed' AND b.expected_return_date < CURDATE())
      ORDER BY b.expected_return_date ASC
      LIMIT 10
    `);

    const overdueBorrows = overdueRows.map((row) => ({
      id: row.id,
      borrower_name: row.borrower_name,
      expected_return_date: row.expected_return_date,
      item_name: row.item_name,
      item_code: row.item_code,
    }));

    return success({
      lowStockItems,
      overdueBorrows,
      totalCount: lowStockItems.length + overdueBorrows.length,
    });
  } catch (err) {
    console.error('Alerts API error:', err);
    return error('Failed to fetch alerts: ' + err.message);
  }
}
