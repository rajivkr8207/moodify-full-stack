const UserModel = require("../models/user.model")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const redis = require("../config/cache")
const RegisterController = async (req, res) => {
    const { username, email, password, fullname } = req.body
    const isAlreadyexist = await UserModel.findOne({
        $or: [
            { username },
            { email }
        ]
    })

    if (isAlreadyexist) {
        return res.status(400).json({
            message: "User with the same email or username already exists "
        })
    }
    const hashpassword = await bcrypt.hash(password, 10)
    await UserModel.create({
        username,
        email,
        fullname,
        password: hashpassword
    })
    return res.status(201).json({
        message: "user is register successfully"
    })

}

const loginController = async (req, res) => {
    const { username, email, password } = req.body
    const user = await UserModel.findOne({
        $or: [
            { username },
            { email }
        ]
    })

    if (!user) {
        return res.status(400).json({
            message: "user is already exist "
        })
    }
    const comparepassword = await bcrypt.compare(password, user.password)
    if (!comparepassword) {
        return res.status(400).json({
            message: "invalid credentials "
        })
    }
    const token = await jwt.sign({ id: user._id }, process.env.JWTSECRET, { expiresIn: "3d" })
    res.cookie("moodtoken", token)

    return res.status(200).json({
        message: "user is login successfully"
    })
}


const ProfileController = async (req, res) => {
    const userid = req.user.id
    const user = await UserModel.findOne({
        _id: userid
    })
    if (!user) {
        return res.status(400).json({
            message: "user is already exist "
        })
    }
    return res.status(200).json({
        message: "user is fetched",
        user
    })
}

const LogoutController = async (req, res) => {
    const token = req.cookies.moodtoken
    res.clearCookie("moodtoken")
    
    await redis.set(token, Date.now().toString(), "EX", 60 * 60)

    res.status(200).json({
        message: "logout successfully"
    })
}

module.exports = { RegisterController, LogoutController, loginController, ProfileController }
