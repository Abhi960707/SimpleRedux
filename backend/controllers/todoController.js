// Imp WithoutDB store data in this todos =[] but this time using mongodb real database so me removed
// let todos = []

const Todo = require("../models/Todo")

// getApi or get todos
const getTodos = async (req, res) => {
    const todos = await Todo.find()
    res.json(todos)
}

//PostApi or add todos

const addTodo = async (req, res) => {
try {
    const newTodo = await Todo.create({
        text: req.body.text
    })
    res.json(newTodo)
    
} catch (error) {
    console.log(error)
    res.status(500).json({
        message:"Error Adding todo this time check some time later"
    })
}

}

module.exports = { getTodos, addTodo }