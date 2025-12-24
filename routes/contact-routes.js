const express = require('express');
const router = express.Router();
const {getContact, getContacts, deleteContact, createContact, updateContact} = require("../controllers/contact-controller");
const validateToken = require('../middleware/validateTokenHandler');


router.use(validateToken);
// this is much more clearnr to use route"/" then the method
router.route('/').get(getContacts).post(createContact);

router.route('/:id').put(updateContact).get(getContact).delete(deleteContact);


module.exports = router;