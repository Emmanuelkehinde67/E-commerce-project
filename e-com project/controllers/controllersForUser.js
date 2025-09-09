const User= require("../schema/userSchemas")
const bcrypt = require("bcryptjs")


//createAUser, getAUser, getAllUser, editUser, deleteUser

//Create a user
const createAUser = async (req, res) => {
    const{username, gmail, password}= req.body
    if(!username || !gmail || !password){
        res.status(400).json({message: "please fill all fields"})
        return
    }
    try{
        const user= await user.findone({gmail})
        if (user){
            res.status(400).json({message: "User already exist"})
            return
        }

        const salt = bcrypt.genSaltsync(10) //level of salt
        const hashedpassword = bcrypt.hashSync(password, salt)



        const newUser = newUser({...req.body, password: hashedpassword})
        await newUser.save()
        res.status(200 ).json({message: "new User created successfully"})

    } catch (error) {
        res.status(500).json(error)
    }
}

//Get all user
const getAllUser = async (req, res) => {
    
        try{
        const users= await user.find({user})
        res.status(200).json(users)
    } catch (error){
        res.status(500).json(error)
    }
}

//Get a user
const getAUser = async (req, res) => {
   const {Id} = req.params
        try{
        const user= await user.findById(Id)
        res.status(200).json(user)
    } catch (error){
        res.status(500).json(error)
    }
}

//Get by query params
const getbyqueryparams = async (req, res) => {
    const{username, gmail}= req.query
    const filter = {}
    if (username) filter.username = username
    if (gmail) filter.gmail = gmail

    try{
        const user = await user.find(filter)
        res.status(200).json(user)
    }catch (error){
        res.status(500).json(error)
    }

}


//Edit a User
const editUser = async (req, res) => {
    const{Id} = req.params

    const { username, gmail, password}= req.body
    
    
    try{
        const user = await user.findByIdAndUpdate
        update(Id, req.body)
        res.status(200).json({message: "User updated successfully"})
    } catch (error){
        res.status(500).json(error)
    }
 
}

//Delete a user
const deleteUser = async (req, res) => {
    const {Id} = req.params
   
    try{
        await user.findByIdAndDelete(Id)
        res.status(200).json({message:"user successfully deleted"})
    } catch (error){
        res.status(500).json(error)
    }
}



module.exports = {
    createAUser, 
    getAUser, 
    getAllUser, 
    getbyqueryparams,
    editUser, 
    deleteUser
}





 