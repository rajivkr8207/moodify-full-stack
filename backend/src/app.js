const express = require('express')
const Authrouter = require('./routes/auth.route.js')
const cookieParser = require('cookie-parser')
const SongRouter = require('./routes/song.route.js')
const app = express()
const cors = require('cors')

app.use(express.json())
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))
app.use(cookieParser())

app.use('/api/auth', Authrouter)
app.use('/api/song', SongRouter)


module.exports = app