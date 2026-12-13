
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const censusRoutes = require('./routes/census');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/census', censusRoutes);

mongoose.connect('mongodb://127.0.0.1:27017/censusDB')
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.log(err));

app.get('/', (req, res) => {
    res.send('Census API is running');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
