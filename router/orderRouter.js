const express=require('express')
const router=express.Router();
const {authMiddleware}=require('../middleware/authMiddleware')

const{getAllOrder,getOrderById,createOrder}=require('../controller/orderController');

router.get('/getorder',authMiddleware,getAllOrder);
router.get('/order/:id',authMiddleware,getOrderById)
router.post('/create-order',authMiddleware,createOrder);

module.exports=router;