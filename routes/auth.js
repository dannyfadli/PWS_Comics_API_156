const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { User } = require('../models')

const router = express.Router()
const SECRET = "SECRET_KEY"

// =====================
// MIDDLEWARE AUTH
// =====================
const auth = (req, res, next) => {
  const header = req.headers.authorization
  if (!header) return res.status(401).json({ error: "No token" })

  const token = header.split(" ")[1]
  jwt.verify(token, SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: "Invalid token" })
    req.user = decoded
    next()
  })
}

// =====================
// REGISTER
// =====================
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body

    const exist = await User.findOne({ where: { email } })
    if (exist) return res.status(400).json({ error: "Email already used" })

    const hash = await bcrypt.hash(password, 10)
    const user = await User.create({ email, password: hash })

    res.json({ message: "Register success", user })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// =====================
// LOGIN
// =====================
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ where: { email } })
    if (!user) return res.status(404).json({ error: "User not found" })

    const match = await bcrypt.compare(password, user.password)
    if (!match) return res.status(401).json({ error: "Wrong password" })

    const token = jwt.sign({ id: user.id }, SECRET, { expiresIn: "1d" })

    res.json({ message: "Login success", token })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// =====================
// GET PROFILE (ME)
// =====================
router.get('/me', auth, async (req, res) => {
  const user = await User.findByPk(req.user.id, {
    attributes: ["id", "email", "createdAt"]
  })
  res.json(user)
})

// =====================
// UPDATE PROFILE
// =====================
router.put('/update', auth, async (req, res) => {
  try {
    const { email, password } = req.body

    const data = {}
    if (email) data.email = email
    if (password) data.password = await bcrypt.hash(password, 10)

    await User.update(data, { where: { id: req.user.id } })

    res.json({ message: "Profile updated" })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// =====================
// DELETE ACCOUNT
// =====================
router.delete('/delete', auth, async (req, res) => {
  try {
    await User.destroy({ where: { id: req.user.id } })
    res.json({ message: "Account deleted" })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router
