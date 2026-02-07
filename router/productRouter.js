const express=require('express')
const router=express.Router();
const{authMiddleware}=require('../middleware/authMiddleware')
const {getProduct,getProductById,createProduct,updateProduct,deleteProduct,filterbyprice,searchByProdutcategory,paginateProduct,countProduct}=require('../controller/productController');

router.get("/allProduct",authMiddleware,getProduct);
router.get("/:id",authMiddleware,getProductById);
router.post("/create-Product",authMiddleware,createProduct);
router.put("/update-product/:id",authMiddleware,updateProduct);
router.delete("/delete-product/:id",authMiddleware,deleteProduct); 
router.get("/product-filter",authMiddleware,filterbyprice);
router.get("/product-search",authMiddleware,searchByProdutcategory);
router.get("/product-page",authMiddleware,paginateProduct);
router.get("/product-count",authMiddleware,countProduct);

module.exports=router;