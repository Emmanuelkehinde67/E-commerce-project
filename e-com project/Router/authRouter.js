const router = require("router")

const {login}= require("../controllers/controllersForAuth")

const authRouter= Router()


authRouter
    //post
    .post('/user/login', login)


module.exports= authRouter