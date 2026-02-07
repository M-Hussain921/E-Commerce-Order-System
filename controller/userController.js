const User=require('../models/userModels');

exports.getUser=async (req,res)=>{
    const user = await User.find();
    res.json(user);
};

exports.createUser=async(req,res)=>{
    try{
 const user=await User.create(req.body);
        res.json(user);
    } catch{
        res.status(404).json({error:err.message});
    }      
};

exports.updateUser=async(req,res)=>{
    try{
        const{AccountStatus}=req.body;
        const user=await User.findByIdAndUpdate(req.params.id,{AccountStatus},{new:true});
        res.json(user);
    }catch{
    res.status(404).json({error:err.message});
}
};