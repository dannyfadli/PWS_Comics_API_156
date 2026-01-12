const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { User } = require('../models')

const router = express.Router()
const SECRET = "SECRET_KEY"

router.post('/register', async (req, res) => {
  const { email, password } = req.body
  const hash = await bcrypt.hash(password, 10)
  const user = await User.create({ email, password: hash })
  res.json(user)
})

router.post('/login', async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ where: { email } })
  if (!user) return res.status(404).json({ error: "User not found" })

  const match = await bcrypt.compare(password, user.password)
  if (!match) return res.status(401).json({ error: "Wrong password" })

  const token = jwt.sign({ id: user.id }, SECRET)
  res.json({ token })
})

module.exports = router
