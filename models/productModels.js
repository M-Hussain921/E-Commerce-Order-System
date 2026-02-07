const mongoose=require("mongoose");

const productSchema= new mongoose.Schema({
    productName:{type:String},
category:{type:String},
brand:{type:String},
price:{type:Number},
discount:{type:Number},
stockQuantity:{type:Number},
Rating:{type:Number},
Available :{type:String},
},{timestamps:true});

module.exports=mongoose.model('Product',productSchema);