const sql = require('mssql');
 
const dbConfig = {
  user: process.env.SQL_SERVER_USER,
  password: process.env.SQL_SERVER_PASSWORD,
  server: process.env.SQL_SERVER_SERVER,
  database: process.env.SQL_SERVER_DATABASE,
  options: {
    encrypt: false,
    trustServerCertificate: true
  }
};
 
const poolPromise = new sql.ConnectionPool(dbConfig)
  .connect()
  .then(pool => {
    console.log('✅ Conectado a SQL Server');
    return pool;
  })
  .catch(err => console.error('❌ Error al conectar a SQL Server:', err));
 
module.exports = {
  sql,
  poolPromise
};