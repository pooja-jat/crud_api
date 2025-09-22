const Todo = require("../models/todoModel");

const getTodos = async (req, res) => {
  // Db Query To Get All Todos From Todos Collection
  const todos = await Todo.find();

  if (!todos) {
    res.status(404);
    res.json({ msg: "No Todos Found" });
  }

  res.status(200).json(todos);
};

const addTodo = async (req, res) => {
  const { title, description } = res.body;
  if (!title || !description) {
    res.status(400);
    res.json({ msg: "Please Fill All Details!!" });
  }

  // Save Todo In DB

  const newTodo = await Todo.create({ title, description });

  if (!newTodo) {
    res.status(400);
    res.json({ msg: "Todo Not Created!" });
  }
  res.status(200).json(newTodo);
};

const getTodo = async (req, res) => {
  
    // DB Query To Find Single Document Using ID
  const todo = await Todo.findById(req.params.id);
  if (!todo) {
    res.status(400);
    res.json({ msg: "Todo Not Found!" });
  }
  res.status(200).json(todo);
};

const updateTodo = async (req, res) => {
  // Update Document In DB

  const updatedTodo = await Todo.findByIdAndUpdate(res.params.id, res.body, {
    new: true,
  });
  if (!updatedTodo) {
    res.status(400);
    res.json({ msg: "Todo Not Updated!" });
  }
  res.status(200).json(updatedTodo);
};

// Remove Document In DB
const removeTodo = async (req, res) => {
  await Todo.findByAndDelete(req.params.id);

  res.status(200).json({
    msg: "Todo Deleted",
    id: req.params.id,
  });
};

module.exports = { getTodos, getTodo, addTodo, updateTodo, removeTodo };
