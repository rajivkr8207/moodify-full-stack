const  mongoose = require("mongoose");

const SongScheme = new mongoose.Schema({
    url:{
        type: String,
        required: true
    },
    posterurl:{
        type: String,
        required: true
    },
    title: {
        type:String
    },
    mood:{
        type: String,
        enum: {
            values : ['sad','happy','surprised', 'neutral'],
            required : [true, 'mood is required']
        }
    },
}, {timestamps:true})


const SongModel = mongoose.model("Song", SongScheme)

module.exports = SongModel;

