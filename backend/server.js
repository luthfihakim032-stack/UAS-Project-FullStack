const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());

const dummyTransactions = [
  { id: 1, sender: "0x123...", amount: "0.5 ETH", status: "Success" },
  { id: 2, sender: "0x456...", amount: "1.2 ETH", status: "Pending" }
];

app.get('/api/transactions', (req, res) => {
  res.json(dummyTransactions);
});

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));