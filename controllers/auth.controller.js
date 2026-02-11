const { readData, writeData } = require('../utils/fs')
const { v4: uuidv4 } = require('uuid')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const register = async (req, res) => {
	try {
		const { username, email, password } = req.body

		if (!username || !username.trim()) {
			return res.status(400).json({ message: 'Username required' })
		}

		const users = readData('users.json')

		const foundedUser = users.find(u => u.email === email)
		if (foundedUser) {
			return res.status(400).json({ message: 'User already exists' })
		}

		const hash = await bcrypt.hash(password, 12)

		const newUser = {
			id: uuidv4(),
			username: username.trim(),
			email,
			password: hash,
			role: 'user',
		}

		users.push(newUser)
		writeData('users.json', users)

		res.status(201).json({
			message: 'Registered successfully',
		})
	} catch (error) {
		res.status(500).json({ message: error.message })
	}
}

const login = async (req, res) => {
	try {
		const { email, password } = req.body

		if (!email || !password) {
			return res.status(400).json({ message: 'Email and password required' })
		}

		const users = readData('users.json')
		const foundedUser = users.find(u => u.email === email)
		if (!foundedUser) {
			return res.status(400).json({ message: 'User not found' })
		}

		const isMatch = await bcrypt.compare(password, foundedUser.password)

		if (!isMatch) {
			return res.status(400).json({ message: 'Invalid password' })
		}

		const token = jwt.sign(
			{
				id: foundedUser.id,
				role: foundedUser.role,
			},
			process.env.JWT_SECRET,
			{ expiresIn: '1h' },
		)

		return res.status(200).json({
			message: 'Login successful',
			token,
		})
	} catch (error) {
		res.status(500).json({ message: error.message })
	}
}

module.exports = {
	register,
	login,
}
