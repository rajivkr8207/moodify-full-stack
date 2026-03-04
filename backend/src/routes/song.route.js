const express = require('express')
const upload = require('../middleware/upload.middleware.js')
const { CreatesongController, getSong } = require('../controller/song.controller.js')

const SongRouter = express.Router()

SongRouter.post('/create', upload.single('song'), CreatesongController)
SongRouter.get('/get', getSong)

module.exports = SongRouter