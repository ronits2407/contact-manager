const express = require("express");

const app = express();

const PORT = process.env.PORT || 5000;


app.get('/api/contacts', (req, res) => {
    // res.send("Get all contacts");
    res.status(200).json({message : "Get all contacts"});
})


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}...`);
})