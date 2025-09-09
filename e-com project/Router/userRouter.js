const router = require("router")

const {createAUser, getAUser, getAllUser, getbyqueryparams, editUser, deleteUser}= require("../controllers/userControllers")
const authMiddleware = require(".../middlewares/authmiddleware")
const { Router, application } = require("express")

const userRouter= Router()




// user routes
userRouter
    //post
    .post('/create', createAUser)

    //get
    .get('/user/:id', getAUser)
    .get('/users',authMiddleware, getAllUser)
    .get('/userByQuery', getbyqueryparams)

    //put
    .put('/user/update/:id', editUser)

    //delete
    .delete('/user/delete/:id', deleteUser)


module.exports= userRouter