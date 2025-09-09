const router = require("router")

const {createCartItem, getCartItem, editCartItem, deleteCartItem}= require("../controllers/controllersForCart")
const authMiddleware = require(".../middlewares/authmiddleware")

const cartRouter= Router()



// Cart routes
cartRouter
    //post
    .post('/cart/create/:Id', authMiddleware, createCartItem)

    //get
    .get('/Product/:id', getCartItem)
    .get('/userByQuery', getbyqueryparams)

    //put
    .put('/Product/update/:id', editCartItem)

    //delete
    .delete('/Product/delete/:id', deleteCartItem)


module.exports= cartRouter