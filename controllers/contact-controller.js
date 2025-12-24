const asyncHandler = require("express-async-handler");
const Contact = require("../model/contactModel");


//@description Get all contacts
//@route GET /api/contacts
//@access public

const getContacts = asyncHandler(async (req, res) => {
    // res.send("Get all contacts");
    const contacts = await Contact.find();
    res.status(200).json(contacts);
});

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

    const contact = await Contact.create({
        name, email, phone,
    });

    res.status(201).json(contact);
});

//@description Get "id" contact
//@route GET /api/contacts/:id
//@access public

const getContact = asyncHandler(async (req, res) => {
    // res.send("Get all contacts");
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
        res.status(400);
        throw new Error("Contact not found");
    }
    res.status(200).json(contact);
});

//@description DEL id contacts
//@route DEL /api/contacts/:id
//@access public

const deleteContact = asyncHandler(async (req, res) => {
    // res.send("Get all contacts");
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
        res.status(400);
        throw new Error("Contact not found");
    }

    await Contact.findByIdAndDelete(req.params.id);
    res.status(200).json(contact);
});

//@description UPDATE id contacts
//@route PUT /api/contacts/:id
//@access public

const updateContact = asyncHandler(async (req, res) => {
    // res.send("Get all contacts");
    const contact = await Contact.findById(req.params.id);

    if (!contact) {
        res.status(400);
        throw new Error("Contact not Found");
    }

    const updatedContact = await Contact.findByIdAndUpdate(req.params.id,
        req.body, {new : true}
    );

    res.status(200).json(updatedContact);
});


module.exports = {getContact, getContacts, deleteContact, createContact, updateContact};