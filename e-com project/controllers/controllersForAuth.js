const user = require(".../schema/userSchemas")
const bcrypt = require("bcryptjs")
const jwt= require("jsonwebtoken")



const login = async (req, res) => {
    const { gmail, password} = req.body
    if (!gmail || !password) {
        res.status(400).json({message:"please Provide All Fields"})
        return
    }
    try{
        const user = await User.findone({gmail})
        if (!user) {
            res.status(400).json({message: "User Not Found, Please Register To Continue"})
            return
        }
        const compared  = await bcrypt.compare(password, user.password)
        if (!compared){
            res.status(401).json({message: "invalid username or password"})
            return
        }

        const getToken = (id) =>{
            return jwt.sign({id}, process.env.JWT_SECRET, {expiresIn: "5m"})
        }


        const token = getToken(user._id)
        return res
           .cookie('accessToken', token, { httpOnly: true, sameSite: 'strict'})
           .status(200)
           .json({message: "Login Successful"}) 
        
    }catch(error){
        res.status(500).json(error)
    }

}






module.exports = {
    login
}