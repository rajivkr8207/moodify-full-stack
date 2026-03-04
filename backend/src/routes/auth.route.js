const express = require('express')
const AuthController = require('../controller/auth.controller')
const IdentifyUser = require('../middleware/IdentifyUser')

const Authrouter = express.Router()

Authrouter.post("/register", AuthController.RegisterController)
Authrouter.post("/login", AuthController.loginController)
Authrouter.get("/profile", IdentifyUser, AuthController.ProfileController)
Authrouter.get("logout", IdentifyUser, AuthController.LogoutController)



module.exports = Authrouter