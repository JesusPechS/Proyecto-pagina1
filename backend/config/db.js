const mysql = require('mysql2');
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Bastian161102',
  database: 'student_connect'
});
db.connect(err => {
  if (err) throw err;
  console.log('✅ Conectado a MySQL');
});
module.exports = db;
