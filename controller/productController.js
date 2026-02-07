const product = require('../models/productModels');

exports.getProduct = async (req, res) => {
    const Product = await product.find();
    res.json(Product);
}

exports.getProductById = async (req, res) => {
    try {
        const Product = await product.findById(req.params.id);
        res.json(Product);
    }
    catch (err){
        res.status(400).json({ error: err.message });
    }
}

exports.createProduct = async (req, res) => {
    try {
        const newProduct = await product.create(req.body);
        res.status(201).json(newProduct)
    } catch {
        res.status(400).json({ error: error.message });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const updateProduct = await product.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updateProduct)
    } catch {
        res.status(404).json({ error: error.message });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const deleteProduct = await product.findByIdAndDelete(req.params.id);
        res.json({ message: "Product deleted" }, deleteProduct)
    } catch {
        res.status(404).json({ error: error.message })
    }
}

exports.filterbyprice = async (req, res) => {
    const min = parseInt(req.query.minPrice);
    const max = parseInt(req.query.maxPrice);
    try {
        const Product = await product.find({ price: { $gte: min, $lte: max } })
        res.json(Product);
    } catch {
        res.status(404).json({ error: err.message })
    }
};

exports.searchByProdutcategory = async (req, res) => {
    const keyword = req.query.Produtcategory;
    try {
        const Product = await product.find({ Produtcategory: { $regex: keyword, $options: "i" } })
        res.json(Product)
    } catch {
        res.status(404).json({ error: err.message })
    }
};

exports.paginateProduct = async (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 4;
    const skip = (page - 1) * limit;
    try {
        const Product = await product.find().skip(skip).limit(limit);
        res.json(Product);
    } catch {
        res.status(404).json({ error: err.message })
    }
};

exports.countProduct = async (req, res) => {
    try {
        const count = await product.countDocuments();
        res.json({ "Total Products": count })
    } catch {
        res.status(404).json({ error: err.message })
    }
};