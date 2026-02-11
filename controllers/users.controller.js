const { readData, writeData } = require('../utils/fs')
const { v4: uuidv4 } = require('uuid')

const getTasks = (req, res) => {
	const tasks = readData('todo.json')
	const userTasks = tasks.filter(t => t.userId === req.user.id)
	res.json(userTasks)
}

const createTask = (req, res) => {
	const { title } = req.body
	if (!title) return res.status(400).json({ message: 'Title is required' })

	const tasks = readData('todo.json')
	const newTask = {
		id: uuidv4(),
		title,
		isCompleted: false,
		userId: req.user.id,
	}

	tasks.push(newTask)
	writeData('todo.json', tasks)
	res.status(201).json(newTask)
}

const updateTask = (req, res) => {
	const { id } = req.params
	const tasks = readData('local.json')
	const taskIndex = tasks.findIndex(
		t => t.id === id && t.userId === req.user.id,
	)

	if (taskIndex === -1)
		return res.status(404).json({ message: 'Task not found or unauthorizedted' })

	tasks[taskIndex].isCompleted = !tasks[taskIndex].isCompleted
	writeData('local.json', tasks)
	res.json(tasks[taskIndex])
}

const deleteCompleted = (req, res) => {
	const tasks = readData('local.json')
	const filteredTasks = tasks.filter(
		t => t.userId !== req.user.id || !t.isCompleted,
	)
	writeData('local.json', filteredTasks)
	res.json({ message: 'Completed tasks remove' })
}

module.exports = { getTasks, createTask, updateTask, deleteCompleted }
