const mongoose= require("mongoose")


const cartItemSchemas = new mongoose.Schema({
    ProductId:{
        type: mongoose.Schema.Types.ObjectId, ref: 'Product'
    },
    quantity: {
        type: Number,
        required: true,
        default: 1
    }
})
    
const cartSchema= new mongoose.Schema({
        userId: {
        type: mongoose.schema.Types.ObjectId,ref:'User'
    },
    products:
        [cartItemSchemas] 
},{timestamps: true})



const Cart = mongoose.model("cart", cartSchemas)
module.exports = Cart