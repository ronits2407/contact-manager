//@description Get all contacts
//@route GET /api/contacts
//@access public

const getContacts = (req, res) => {
    // res.send("Get all contacts");
    res.status(200).json({message : "Get all contacts"});
};

//@description Create New contacts
//@route POST /api/contacts
//@access public

const createContact = (req, res) => {
    // res.send("Get all contacts");
    // body is added by the json parser
    console.log(req.body);
    const {name, email, phone} = req.body;
    if (!name || !email || !phone) {
        res.status(400);
        // returns a HTML doument containing error , without custom middleware
        // after custom error handleing middleware it returns in json format
        throw new Error("All fields are mandatory !");
    }
    res.status(200).json({message : "Create contact"});
};

//@description Get "id" contact
//@route GET /api/contacts/:id
//@access public

const getContact = (req, res) => {
    // res.send("Get all contacts");
    res.status(200).json({message : `Get Contact for ${req.params.id}`});
};

//@description DEL id contacts
//@route DEL /api/contacts/:id
//@access public

const deleteContact = (req, res) => {
    // res.send("Get all contacts");
    res.status(200).json({message : `Delete contact for ${req.params.id}`});
};

//@description UPDATE id contacts
//@route PUT /api/contacts/:id
//@access public

const updateContact = (req, res) => {
    // res.send("Get all contacts");
    res.status(200).json({message : `Update contact for ${req.params.id}`});
};
module.exports = {getContact, getContacts, deleteContact, createContact, updateContact};