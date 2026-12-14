const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const fields = ['author_name', 'book_name', 'publisher_name', 'publish_date',
  'subject_category', 'subject_subcategory', 'binding_type'];

function text(value) {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= 255;
}

function validDate(value) {
  return /^[1-9]\d{3}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().startsWith(value);
}

function createApp(pool) {
  const app = express();
  app.use(cors({ origin: process.env.CLIENT_ORIGIN || 'http://localhost:4200' }));
  app.use(express.json({ limit: '16kb' }));
  app.use(express.urlencoded({ extended: false }));

  app.post('/api/bookmaster/save', async (req, res) => {
    const values = fields.map(key => req.body?.[key]);
    if (!values.every(text) || !validDate(values[3]) || !['Hard Cover', 'Paperback'].includes(values[6])) {
      return res.status(400).json({ error: 'Check the book fields, date and binding' });
    }
    try {
      await pool.query('CALL InsertBookInformation(?, ?, ?, ?, ?, ?, ?)', values.map(v => v.trim()));
      res.json({ message: 'Book information saved successfully' });
    } catch {
      res.status(500).json({ error: 'Error saving book information' });
    }
  });

  app.get('/api/bookmaster/search', async (req, res) => {
    const keyword = req.query.search_keyword;
    if (!text(keyword)) return res.status(400).json({ error: 'Enter a search keyword' });
    try {
      const [results] = await pool.query('CALL SearchBooksByKeyword(?)', [keyword.trim()]);
      res.json({ books: results[0] });
    } catch {
      res.status(500).json({ error: 'Error searching books' });
    }
  });
  return app;
}

if (require.main === module) {
  const { DB_USER, DB_PASSWORD, DB_HOST, DB_NAME, DB_PORT, PORT } = process.env;
  if (!DB_USER || !DB_PASSWORD) throw new Error('Set DB_USER and DB_PASSWORD');
  const pool = mysql.createPool({
    host: DB_HOST || '127.0.0.1', port: Number(DB_PORT || 3306),
    user: DB_USER, password: DB_PASSWORD, database: DB_NAME || 'library',
    dateStrings: true, connectionLimit: 10
  }).promise();
  createApp(pool).listen(Number(PORT || 3100), '127.0.0.1');
}
module.exports = { createApp };
