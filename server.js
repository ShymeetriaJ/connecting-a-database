const express = require('express');
require('dotenv').config();
const { MongoClient } = require('mongodb');

const app = express();
const PORT = 3001;

const uri = process.env.MONGO_URI;

app.get('/', async (req, res) => {
    const client = new MongoClient(uri);
    
    try {
        await client.connect();
        res.json({ message: "Successfully connected to the database!" });
    } catch (error) {
        res.status(500).json({ message: "Failed to connect to the database." });
    } finally {
        await client.close();
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});