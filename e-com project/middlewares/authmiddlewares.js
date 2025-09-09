const jwt = require("jsonwebtoken")
const userModel = require(".../schema/userSchemas")




const authMiddleware = async (req, res, next) =>{
    const accessToken = req.cookies.token
    const jwtSecrete = process.env.JWT_SECRET



    if (!accessToken) {
        return res.status(401).json({message: "Please login"})
    } try{
        const decode = jwt.verify(accessToken, jwtSecrete)
        if(!decode){
            return res.status(401).json({message: "token not valid"})
        }
        const user = await userModel.findById(decode.userId).select("-password")
            if (!user) {
                return res.status(401).json({message: "user not found"})
            }
            req.user = user
            next()
    }catch(error){
        return res.status(500).json(error)
    }
}


module.exports = authMiddleware