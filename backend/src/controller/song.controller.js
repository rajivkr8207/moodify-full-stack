const SongModel = require("../models/song.model");
const id3 = require('node-id3');
const { uploadFile } = require("../services/stroage.service");


const CreatesongController = async (req, res) => {
    const songbuffer = req.file.buffer
    const {mood} = req.body
    const tags = id3.read(songbuffer)
    const [ songFile, posterFile ] = await Promise.all([
        uploadFile({
            buffer: songbuffer,
            filename: tags.title + ".mp3",
            folder: "/cohort-2/moodify/songs"
        }),
        uploadFile({
            buffer: tags.image.imageBuffer,
            filename: tags.title + ".jpeg",
            folder: "/cohort-2/moodify/posters"
        })
    ])

    const song = await SongModel.create({
        title: tags.title,
        url: songFile.url,
        posterurl: posterFile.url,
        mood
    })

    res.status(201).json({
        message: "song created successfully",
        song
    })

}


const getSong = async (req,res)=>{
    const {mood} = req.query
    const existsong = await SongModel.findOne({
        mood: mood
    })
    return res.status(200).json({
        existsong
    })
}

module.exports = { CreatesongController, getSong }