const express=require('express');
const mongoose=require('mongoose');
const dotenv=require('dotenv');

const userRouter=require('./router/userRouter');
const ProductRouter=require('./router/productRouter');
const orderRouter=require('./router/orderRouter');
const authRouter=require('./router/authRouter')

dotenv.config();

const app=express();
app.use(express.json());

app.use('/api/user',userRouter);
app.use('/api/product',ProductRouter);
app.use('/api',orderRouter);
app.use('/auth',authRouter);


mongoose.connect(process.env.MONGO_URL)
.then(()=>{
console.log("MongoDB is connected")
}) .catch(err=>console.log("MongoDb connecting Error:",err));

app.listen(process.env.PORT,()=>console.log(`server is running at http://localhost:${process.env.PORT}`));