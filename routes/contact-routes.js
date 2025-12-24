const express = require('express');
const router = express.Router();

// this is much more clearnr to use route"/" then the method
router.route('/').get((req, res) => {
    // res.send("Get all contacts");
    res.status(200).json({message : "Get all contacts"});
})

router.route('/').post((req, res) => {
    // res.send("Get all contacts");
    res.status(200).json({message : "Create contact"});
})

router.route('/:id').put((req, res) => {
    // res.send("Get all contacts");
    res.status(200).json({message : `Update Contact for ${req.params.id}`});
})

router.route('/:id').get((req, res) => {
    // res.send("Get all contacts");
    res.status(200).json({message : `Get Contact for ${req.params.id}`});
})

router.route('/:id').delete((req, res) => {
    // res.send("Get all contacts");
    res.status(200).json({message : `Delete contact for ${req.params.id}`});
})

module.exports = router;