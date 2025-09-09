const router = require("router")

const {createAProduct, getAProduct, getbyqueryparams, editProduct, deleteProduct}= require("../controllers/controllersForProduct")
const authMiddleware = require(".../middlewares/authmiddleware")

const productRouter= Router()

// Product routes
productRouter
    //post
    .post('/Product/create', authMiddleware, createAProduct)

    //get
    .get('/Product/:id', getAProduct)
    .get('/userByQuery',authMiddleware, getbyqueryparams)

    //put
    .put('/Product/update/:id', authMiddleware, editProduct)

    //delete
    .delete('/Product/delete/:id', deleteProduct)


module.exports= productRouter
