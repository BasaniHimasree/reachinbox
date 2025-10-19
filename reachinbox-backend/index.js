const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const emailsRouter = require('./routes/emails');
const accountsRouter = require('./routes/accounts');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

app.use('/api/emails', emailsRouter);
app.use('/api/accounts', accountsRouter);

app.get('/', (req, res) => res.send('ReachInbox Backend Running'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
