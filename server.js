const express = require("express");
const errorHandler = require('./middleware/errorHandler');
const connectDb = require("./config/dbConnection");

connectDb();
const app = express();

const PORT = process.env.PORT || 5000;


// Set up the json parser for incomming request
app.use(express.json());

app.use('/api/contacts', require('./routes/contact-routes'));
app.use('/api/users', require('./routes/user-routes'));
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}...`);
})