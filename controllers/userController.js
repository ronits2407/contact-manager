const asyncHandler = require("express-async-handler");


//@description Register the user
//@route POST /api/users/register 
//@access public

const registerUser = asyncHandler(async (req, res) => {
    res.json({message : "Register the user"});
});

//@description Login the user
//@route POST /api/users/login 
//@access public

const loginUser = asyncHandler(async (req, res) => {
    res.json({message : "Login the user"});
});

//@description get user info
//@route GET /api/users/current 
//@access private

const currentUser = asyncHandler(async (req, res) => {
    res.json({message : "Current info"});
});

module.exports = {registerUser, loginUser, currentUser}