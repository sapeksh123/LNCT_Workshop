const User = require('../models/usermodel');

const registerUser = async (req,res)=>{
    const {name, email, password} = req.body;

    try {
        // Check if user already exists
        let user = await User.findOne({email});
        if(user){
            return  res.status(400).json({message: "User already exists"});
        }
        // Create new user
        user = new User({name, email, password});
        await user.save();
        res.status(201).json({message: "User registered successfully"});
    } catch (error) {
        console.error("Error registering user:", error);
        res.status(500).json({message: "Server error"});
    }
}

module.exports = {registerUser};