const mongoose = require('mongoose')

const ConnectDB = ()=>{
    mongoose.connect(process.env.MONGODB)
    .then(()=>{
        console.log(`MONGODB is connected successfully`)
    })
    .catch(()=>{
        console.log(`mongodb is connection failed`)
        process
    })
}

module.exports = ConnectDB