const User = require('../models/userModels.js');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res)=>{
    try {
        const { fullName, email, password, phoneNumber, address } = req.body;
        const existing = await User.findOne({ email});
        if (existing) return res.status(400).json({ message: "User already exists" });
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ fullName, email, password:hashedPassword, phoneNumber, address });
        res.status(201).json({ message: "Registered successfully", userid: user._id });
    } catch(err) {
        res.status(500).json({ error: err.message });
    }
};

exports.login=async(req,res)=>{
try{
const {email,password}=req.body;
const user= await User.findOne({email});
if(!user) return res.status(404).json({message:"User Not Found"});
const isMatch=await bcrypt.compare(password,user.password);
if(!isMatch) return res.status(401).json({message:"Invaild Password"})
    const token=jwt.sign({id:user._id},process.env.JWT_SECRET);
res.json({message:"Login Successful",token});
} catch(err){
res.status(500).json({error:err.message})
}
}