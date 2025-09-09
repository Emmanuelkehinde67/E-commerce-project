const Cart= require("../schema/cartSchemas")
const Product= require("../schema/productSchemas")


//Create a Cart
const createACart = async (req, res) => {
    const user = req.user
    const {newProductid} = req.params
   
    try{
        const product = await Product.findById(newProductid)
        if(!product){
            res.status(400).json({message: "product not found"})
            return
        }
        const cart = await Cart.findOne({userId: user._id})
        if(!cart) {
            const newCart = new Cart({ userId: user._id, products:[{productId: newProductid,quantity: 1}]})
            await newCart.save()
        }else{
            const productIncrease= Cart.product.findIndex(product => product.productId === newProductid)
            if(productIncrease > -1){
                Cart.products[productIncrease].quantity++
            }else{
                Cart.products.push({productId: newProductid, quamtity: 1})
            }
            await cart.save 
        }
        
    } catch (error) {
        res.status(500).json(error)
    }
}

//Get a cart
const getACart = async (req, res) => {
   const {Id} = req.params
        try{
        const cart= await cart.findById(Id)
        res.status(200).json(cart)
    } catch (error){
        res.status(500).json(error)
    }
}

//Get by query params
const getbyqueryparams = async (req, res) => {
    const{product, quantity}= req.query
    const filter = {}
    if (product) filter.product = product
    if (quantity) filter.quantity = quantity

    try{
        const cart = await cart.find(filter)
        res.status(200).json(cart)
    }catch (error){
        res.status(500).json(error)
    }

}


//Edit a cart
const editCart = async (req, res) => {
    const{Id} = req.params
    const { product, quantity}= req.body
    
    
    try{
        const cart = await cart.findByIdAndUpdate
        update(Id, req.body)
        res.status(200).json({message: "Cart updated successfully"})
    } catch (error){
        res.status(500).json(error)
    }
 
}


// // delete Cart
// // // // const getUserCart = async (req, res) => {
// // // //     const user= req.user
// // // //         try{
// // // //         const products= await product.find({userId: user._Id})
// // // //         res.status(200).json(products)
// // // //     } catch (error){
// // // //         res.status(500).json(error)
// // // //     }
// // // // }


// // // //Get a Cart
// // // const getACart = async (req, res) => {
// // //    const {ProductId} = req.params
// // //         try{
// // //         const cart= await cart.findById(Id)
// // //         res.status(200).json(cart)
// // //     } catch (error){
// // //         res.status(500).json(error)
// // //     }
// // // }

// // //Get by query params
// // const getbyqueryparams = async (req, res) => {
// //     const{product, quantity}= req.query
// //     const filter = {}
// //     if (product) filter.product = product
// //     if (quantity) filter.quantity = quantity

// //     try{
// //         const cart = await cart.find(filter)
// //         res.status(200).json(cart)
// //     }catch (error){
// //         res.status(500).json(error)
// //     }

// // }


// //Edit a Cart
// const editCart = async (req, res) => {
//     const{ ProductId} = req.params

//     const { product, quantity}= req.body
    
    
//     try{
//         const user = await user.findByIdAndUpdate
//         update(ProductId, req.body)
//         res.status(200).json({message: "Cart updated successfully"})
//     } catch (error){
//         res.status(500).json(error)
//     }
 
// }

//Delete a Cart
const deleteCart = async (req, res) => {
    const {ProductId} = req.params
   
    try{
        await cart.findByIdAndDelete(ProductId)
        res.status(200).json({message:"cart successfully deleted"})
    } catch (error){
        res.status(500).json(error)
    }
}

module.exports = {createACart,
    getACart, 
    getbyqueryparams,
    editCart, 
    deleteCart
}
