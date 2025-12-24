const asyncHandler = require("express-async-handler");


//@description Get all contacts
//@route GET /api/contacts
//@access public

const getContacts = async (req, res) => {
    // res.send("Get all contacts");
    res.status(200).json({message : "Get all contacts"});
};

//@description Create New contacts
//@route POST /api/contacts
//@access public

const createContact = asyncHandler(async (req, res) => {
    // res.send("Get all contacts");
    // body is added by the json parser
    console.log(req.body);
    const {name, email, phone} = req.body;
    if (!name || !email || !phone) {
        res.status(400);
        // returns a HTML doument containing error , without custom middleware
        // after custom error handleing middleware it returns in json format
        // throuwing wrrors are handled differently in express routees
        throw new Error("All fields are mandatory !");
    }
    res.status(200).json({message : "Create contact"});
});

//@description Get "id" contact
//@route GET /api/contacts/:id
//@access public

const getContact = asyncHandler(async (req, res) => {
    // res.send("Get all contacts");
    res.status(200).json({message : `Get Contact for ${req.params.id}`});
});

//@description DEL id contacts
//@route DEL /api/contacts/:id
//@access public

const deleteContact = asyncHandler(async (req, res) => {
    // res.send("Get all contacts");
    res.status(200).json({message : `Delete contact for ${req.params.id}`});
});

//@description UPDATE id contacts
//@route PUT /api/contacts/:id
//@access public

const updateContact = asyncHandler(async (req, res) => {
    // res.send("Get all contacts");
    res.status(200).json({message : `Update contact for ${req.params.id}`});
});


module.exports = {getContact, getContacts, deleteContact, createContact, updateContact};