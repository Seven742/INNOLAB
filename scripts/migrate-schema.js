import { query } from '../src/lib/db.js';

async function migrate() {
  try {
    console.log('Migrating sme_products schema...');

    // Check and add mfg_date
    const mfgCol = await query("SHOW COLUMNS FROM sme_products LIKE 'mfg_date'");
    if (mfgCol.length === 0) {
      await query("ALTER TABLE sme_products ADD COLUMN mfg_date DATE NULL AFTER sample_location");
      console.log('✓ Added mfg_date');
    } else {
      console.log('- mfg_date already exists');
    }

    // Check and add expiry_date
    const expCol = await query("SHOW COLUMNS FROM sme_products LIKE 'expiry_date'");
    if (expCol.length === 0) {
      await query("ALTER TABLE sme_products ADD COLUMN expiry_date DATE NULL AFTER mfg_date");
      console.log('✓ Added expiry_date');
    } else {
      console.log('- expiry_date already exists');
    }

    // Update status enum
    await query("ALTER TABLE sme_products MODIFY COLUMN status ENUM('active', 'archived', 'returned', 'disposed', 'expired') NOT NULL DEFAULT 'active'");
    console.log('✓ Updated status ENUM');

    // Add image_public_id to sme_products
    const smeImgPub = await query("SHOW COLUMNS FROM sme_products LIKE 'image_public_id'");
    if (smeImgPub.length === 0) {
      await query("ALTER TABLE sme_products ADD COLUMN image_public_id VARCHAR(255) NULL AFTER image_url");
      console.log('✓ Added image_public_id to sme_products');
    } else {
      console.log('- image_public_id already exists in sme_products');
    }

    // Add image_public_id to inventory_items
    const invImgPub = await query("SHOW COLUMNS FROM inventory_items LIKE 'image_public_id'");
    if (invImgPub.length === 0) {
      await query("ALTER TABLE inventory_items ADD COLUMN image_public_id VARCHAR(255) NULL AFTER image_url");
      console.log('✓ Added image_public_id to inventory_items');
    } else {
      console.log('- image_public_id already exists in inventory_items');
    }

    // Add image_public_id to users
    const userImgPub = await query("SHOW COLUMNS FROM users LIKE 'image_public_id'");
    if (userImgPub.length === 0) {
      await query("ALTER TABLE users ADD COLUMN image_public_id VARCHAR(255) NULL AFTER avatar_url");
      console.log('✓ Added image_public_id to users');
    } else {
      console.log('- image_public_id already exists in users');
    }

    // Add image_url and image_public_id to suppliers
    const supImgUrl = await query("SHOW COLUMNS FROM suppliers LIKE 'image_url'");
    if (supImgUrl.length === 0) {
      await query("ALTER TABLE suppliers ADD COLUMN image_url VARCHAR(500) NULL AFTER address");
      console.log('✓ Added image_url to suppliers');
    } else {
      console.log('- image_url already exists in suppliers');
    }
    const supImgPub = await query("SHOW COLUMNS FROM suppliers LIKE 'image_public_id'");
    if (supImgPub.length === 0) {
      await query("ALTER TABLE suppliers ADD COLUMN image_public_id VARCHAR(255) NULL AFTER image_url");
      console.log('✓ Added image_public_id to suppliers');
    } else {
      console.log('- image_public_id already exists in suppliers');
    }

    // Create sme_product_images
    await query(`
      CREATE TABLE IF NOT EXISTS sme_product_images (
        id INT AUTO_INCREMENT PRIMARY KEY,
        sme_product_id INT NOT NULL,
        image_url VARCHAR(500) NOT NULL,
        image_public_id VARCHAR(255) NULL,
        caption VARCHAR(255) NULL,
        is_primary BOOLEAN DEFAULT FALSE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (sme_product_id) REFERENCES sme_products(id) ON DELETE CASCADE,
        INDEX idx_sme_product (sme_product_id)
      )
    `);
    console.log('✓ Verified table sme_product_images');

    console.log('\nAll migrations applied successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Migration error:', err);
    process.exit(1);
  }
}

migrate();
