const express = require('express')
const connectDB = require('./config/dbConfig')
require("dotenv").config()

const app = express()
const PORT = process.env.PORT || 8000

// DB Connection
connectDB()

//Body Parser
app.use(express.json())
app.use(express.urlencoded())

app.get("/", (req, res) => {
    res.send("WELCOME TO CRUD API...")
})


// Todo Routes
app.use("/api/todo", require("./routes/todoRoutes"))


app.listen(PORT, () => {
    console.log('SERVER IS RUNNIG AT PORT : ', PORT)
})