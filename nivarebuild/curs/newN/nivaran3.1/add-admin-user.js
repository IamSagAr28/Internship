const bcrypt = require('bcryptjs');
const db = require('./server/database');

const username = 'admin@9606';
const password = 'Dental@098';
const hash = bcrypt.hashSync(password, 10);

// Use the backend's database wrapper
db.run(
  'INSERT OR REPLACE INTO admin_users (username, password_hash) VALUES (?, ?)',
  [username, hash],
  function(err) {
    if (err) {
      console.error('❌ Error inserting admin user:', err);
      process.exit(1);
    } else {
      console.log(`✅ Admin user created/updated: ${username}`);
      console.log(`   Username: ${username}`);
      console.log(`   Password: ${password}`);
      process.exit(0);
    }
  }
);

// Set timeout to exit if database takes too long
setTimeout(() => {
  console.error('Timeout waiting for database operation');
  process.exit(1);
}, 5000);
