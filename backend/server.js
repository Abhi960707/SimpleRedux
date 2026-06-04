const express = require('express')
const cors =require('cors')

const app = express()
const connectDB =require("./config/db")
connectDB()

app.use(cors())
app.use(express.json())

//Without controller also models,middleware

// let todos =[]
// app.get('/todos',(req,res)=>{
//     res.json(todos)
// })

// app.post('/todos',(req,res)=>{
//     todos.push(req.body)
//     res.json({
//         message:"todo Added Successfully"
//     })
// })
const todoRoutes = require("./router/todoRoutes")
app.use('/todos', todoRoutes)

app.listen(5000,()=>{
    console.log("Server is running on port 5000")
})
