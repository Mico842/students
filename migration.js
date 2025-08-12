// migration.js
const pool = require('./configere/db');
async function runMigration() {
  try {
    // Create database if it doesn't exist
    await pool.query("CREATE DATABASE IF NOT EXISTS techersm");
    await pool.query("USE techersm");

    // Create transports table if it doesn't exist
    await pool.query(`
      CREATE TABLE IF NOT EXISTS techers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        subject VARCHAR(50) NOT NULL,
        salary VARCHAR(100) NOT NULL,
       age VARCHAR(100) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log("✅ Migration completed: 'techers' table ready!");
    process.exit(0);
  } catch (err) {
    console.error("Migration failed:", err.message);
    process.exit(1);
  }
}

runMigration();
