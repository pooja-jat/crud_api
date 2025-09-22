const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI)
        console.log('DB Connection Success', conn.connection.host)
    } catch (error) {
        console.log("Error In Connecting DB")
    }
}

module.exports = connectDB