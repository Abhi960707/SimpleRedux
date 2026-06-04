const express = require("express")
const router = express.Router()


//without used todoController.js access this route and call the api

// let todos = []
// // getApi
//     router.get('/todos', (req, res) => {
//         res.json(todos)
//     })

// //PostApi

// router.post('/todos', (req, res) => {
//     todos.push(todos)
//     res.json({
//         message: 'DATA ADDED SUCCESS'
//     })
// })

const{
    getTodos,addTodo
}=require("../controllers/todoController")

// me used "/" = because i wrote the in server.js ("./routes/todoroutes") for get and post api regarding
// GetApi
router.get('/',getTodos)

// PostApi

router.post('/',addTodo)

module.exports = router




