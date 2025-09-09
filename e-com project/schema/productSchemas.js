const mongoose= require("mongoose")


const productSchemas = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId, ref: 'user'
    },
    name: {
        type: String,
        required: true,
        unique: true
    },
    price: {
        type: Number,
        required: true,
        unique: true
    },
    colour: {
        type: String,
        required: true,                 
       
    },
    size: {
        type: String,
        required: true,
        unique: true
     },
     imgUrl: {
            type: String,
            required: true
     }
},{timestamps: true})



const Product = mongoose.model("product", productSchemas)
module.exports = Product