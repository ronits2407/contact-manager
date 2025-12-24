const express = require("express");

const app = express();

const PORT = process.env.PORT || 5000;


app.use('/api/contacts', require('./routes/contact-routes'));


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}...`);
})