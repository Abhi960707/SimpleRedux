const mongoose = require("mongoose")
const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/toododb")
        console.log("Mongodb are connected")
    } catch (error) {
        console.log(error)
    }
}
module.exports = connectDB