import { db } from './connection';
import { sql as drizzleSql } from 'drizzle-orm';
import fs from 'fs';
import path from 'path';

async function migrateOrderColumn() {
  try {
    console.log('Starting order column migration...');
    
    // Read the SQL file
    const sqlPath = path.join(__dirname, 'add-order-column.sql');
    const sqlContent = fs.readFileSync(sqlPath, 'utf8');
    
    // Execute the migration using drizzle execute
    await db.execute(drizzleSql.raw(sqlContent));
    
    console.log('Order column migration completed successfully!');
  } catch (error) {
    console.error('Error during order column migration:', error);
    throw error;
  }
}

// Run migration if this file is executed directly
if (require.main === module) {
  migrateOrderColumn()
    .then(() => {
      console.log('Migration finished');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Migration failed:', error);
      process.exit(1);
    });
}

export { migrateOrderColumn };
