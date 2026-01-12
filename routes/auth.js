const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { User } = require('../models')
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/jwt')

const router = express.Router()

// =======================
// REGISTER
// =======================
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Email dan password wajib diisi' })
    }

    // cek email sudah terdaftar
    const existingUser = await User.findOne({ where: { email } })
    if (existingUser) {
      return res.status(400).json({ error: 'Email sudah terdaftar' })
    }

    const hash = await bcrypt.hash(password, 10)

    const user = await User.create({
      email,
      password: hash
    })

    res.json({
      message: 'Register berhasil',
      user: {
        id: user.id,
        email: user.email
      }
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// =======================
// LOGIN
// =======================
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Email dan password wajib diisi' })
    }

    const user = await User.findOne({ where: { email } })
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    const match = await bcrypt.compare(password, user.password)
    if (!match) {
      return res.status(401).json({ error: 'Wrong password' })
    }

    // BUAT JWT TOKEN (PAKAI SECRET YANG SAMA)
    const token = jwt.sign(
      { id: user.id },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    )

    res.json({
      message: 'Login berhasil',
      token
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router
