'use strict';

import express from 'express';
const app = express();
const PORT = 8080;

// Parse incoming JSON requests (limit request size to 16kb)
app.use(express.json({ limit: '16kb' }));

// Root GET route
app.get('/', (req, res) => {
  res.send('Hello — the server is up and running.');
});

// Start server and log the URL
const server = app.listen(PORT, () => {
  const url = `http://localhost:${PORT}/`;
  console.log(`Server started and listening at ${url}`);
});

export default app;
