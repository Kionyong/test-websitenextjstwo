import mysql  from "mysql2/promise";
const dbConfig = mysql.createPool({
      host: process.env.DATABASE_HOST || 'localhost',
      user: process.env.DATABASE_USER || 'root',
      password: process.env.DATABASE_PWD || '',
      database: process.env.DATABASE_DB || 'dbstudents',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
});
export default dbConfig;
