const jwt = require("jsonwebtoken")


const getToken = (userId) => {
    return jwt.sign({userId}), process.env.JWT_SECRET, {expiresIn: "3m"}
}


module.exports = getToken