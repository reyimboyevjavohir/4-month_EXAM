const express = require('express')
const {
	getTasks,
	createTask,
	updateTask,
	deleteCompleted,
} = require('../controllers/users.controller')
const authMiddleware = require('../middleware/auth.middleware')

const router = express.Router()

router.use(authMiddleware)

router.get('/tasks', getTasks)
router.post('/tasks', createTask)
router.patch('/tasks/:id', updateTask)
router.delete('/tasks/completed', deleteCompleted)

module.exports = router
