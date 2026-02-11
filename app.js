const express = require('express')
const app = express()
app.use(express.json())
const authRoutes = require('./routes/auth.routes')
const todoRoutes = require('./routes/users.routes')
app.use('/api/auth', authRoutes)
app.use('/api', todoRoutes)
module.exports = app
