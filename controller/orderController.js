const Order = require('../models/orderModels');

exports.getAllOrder = async (req, res) => {
    try {
        const Orders = await Order.find().populate('user','-password');
        res.json(Orders);
    } catch (err){
        res.status(404).json({ error: err.message });
    }
};

exports.getOrderById = async (req, res) => {
    try {
        const Orders = await Order.findById(req.params.id);
        res.json(Orders);
    } catch {
        res.status(404).json({ message: "Order not found" });
    }
}

exports.createOrder = async (req, res) => {
    const { user, productList, quantitiy, totalAmount, paymentMathod, orderStatus, deliveryAddress } = req.body;
    try {
        const Orders = await Order.create({ user, productList, quantitiy, totalAmount, paymentMathod, orderStatus, deliveryAddress });
        res.status(201).json(Orders)
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};