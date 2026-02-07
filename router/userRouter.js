const express=require('express');
const router=express.Router();

const{getUser,createUser,updateUser}=require('../controller/userController');

router.get("/user/all-user",getUser);
router.post("/user/create-user",createUser);
router.patch("/user/update-user/:id",updateUser);

module.exports=router;