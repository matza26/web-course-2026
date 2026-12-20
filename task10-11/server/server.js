const express = require('express');
const cors = require('cors');
const categoriesRouter = require('./routes/categories');
const transactionsRouter = require('./routes/transactions');

const PORT = 3001;

const app = express();

app.use(cors());
app.use(express.json());

app.use('/categories', categoriesRouter);
app.use('/transactions', transactionsRouter);

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
