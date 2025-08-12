// server.js
const express = require('express');
const cors = require('cors');
const transportRoutes = require('./routes/transportRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/transports', techersRoutes);

const PORT = 8000;
app.listen(PORT, () => {
  console.log("Server running on http://localhost:${PORT}");
});