const jwt = require('jsonwebtoken')
const redis = require('../config/cache')



const IdentifyUser = async (req, res, next) => {
    const user = req.cookies.moodtoken
    if (!user) {
        return res.status(403).json({
            message: 'unauorized excess'
        })
    }
    const isTokenBlacklisted = await redis.get(token)

    if (isTokenBlacklisted) {
        return res.status(401).json({
            message: "Invalid token"
        })
    }
    try {
        const decoded = jwt.verify(user, process.env.JWT_SECRET)
        req.user = decoded
        next()
    } catch (error) {
        return res.status(401).json({
            message: "Invalid token"
        })
    }

}

module.exports = IdentifyUser


