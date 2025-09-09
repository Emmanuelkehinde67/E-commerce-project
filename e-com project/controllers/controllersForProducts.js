const Product= require("../schema/productSchemas")


//createAproduct, getAproduct, getAllproduct, editproduct, deleteproduct

//Create a product
const createAproduct = async (req, res) => {
    const{name, price, colour, size}= req.body
    const user = req.user

    if(!name || !price || !colour || !size){
        res.status(400).json({message: "please fill all fields"})
        return
    }
    try{
        const newProduct = newProduct({...req.body, userId: user._Id})
        await newProduct.save()
        res.status(200 ).json({message: "new Product created successfully"})

    } catch (error) {
        res.status(500).json(error)
    }
}

//Get all product
const getAllProduct = async (req, res) => {
    const product= req.product
        try{
        const products= await product.find({productId: product._Id})
        res.status(200).json(products)
    } catch (error){
        res.status(500).json(error)
    }
}


//Get a product
const getAproduct = async (req, res) => {
   const {Id} = req.params
        try{
        const products= await product.findById(Id)
        res.status(200).json(products)
    } catch (error){
        res.status(500).json(error)
    }
}

//Get by query params
const getbyqueryparams = async (req, res) => {
    const{name, price}= req.query
    const filter = {}
    if (name) filter.name = name
    if (price) filter.price = price

    try{
        const name = await name.find(filter)
        res.status(200).json(name)
    }catch (error){
        res.status(500).json(error)
    }

}


//Edit a product
const editproduct = async (req, res) => {
    const{Id} = req.params

    const { name, price, colour, size}= req.body
    
    
    try{
        const product = await product.findByIdAndUpdate
        update(Id, req.body)
        res.status(200).json({message: "Product updated successfully"})
    } catch (error){
        res.status(500).json(error)
    }
 
}

//Delete a user
const deleteproduct = async (req, res) => {
    const {Id} = req.params
   
    try{
        await user.findByIdAndDelete(Id)
        res.status(200).json({message:"Product successfully deleted"})
    } catch (error){
        res.status(500).json(error)
    }
}



module.exports = {
   createAproduct,
   getAproduct,
   getAllProduct, 
   getbyqueryparams,
   editproduct, 
   deleteproduct
}





 