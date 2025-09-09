const express = require('express')
const connectDb = require("./mongoDB/dataBaseConnect")
const userRouter= require("./Router/userRouter")
const authRouter= require("./Router/authRouter")
const cookieparser = require("cookie-parser")
const productRouter= require("./Router/productRouter")
const cartRouter= require("./Router/cartRouter")




require("dotenv").config()
const app = express()
app.use('/api', userRouter)
app.use('/api', authRouter)
app.use('/api', productRouter)
app.use('/api', cartRouter)


const port= process.env.PORT

//middleware
app.use(express,json())
app,use(express.url({extended}))
app.use(cookieparser())

app.listen(port, console.log('listening on port ${port}'))