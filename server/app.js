const express = require('express');
const routes = require('./Routes/index');
const mongoose = require('mongoose');
const cors = require('cors');
const productSchema = require('./Models/productSchema');

const app = express();

const port = 5400;

// Middleware to parse JSON
app.use(express.json());

// Enable CORS
app.use(cors());

// Use routes
app.use('/', routes);

// Connect to MongoDB and start server
mongoose.connect("mongodb://localhost:27017/cakeShop", {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => {
    console.log("Connected to MongoDB");
    app.listen(port, () => {
        console.log(`Server is running on ${port}`);
    });
})
.catch((err) => {
    console.error("Error connecting to MongoDB", err);
});


