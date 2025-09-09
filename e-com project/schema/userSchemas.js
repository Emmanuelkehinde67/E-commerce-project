const mongoose= require("mongoose")


const userSchemas = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    gmail: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        unique: true
    },
    admin: {
        type: Boolean,
        default: false
    },
    profile: {
        country:{
            type: String,
            required: true
        },
        Number: {
            type: Number,
            required: true
        },
        Street: {
                type: Number,
                required: true
        },
        PhoneNumber: {
            type: Number,
            required: true
       }
}
},{timestamps: true})



const User = mongoose.model("user", userSchemas)
module.exports = User