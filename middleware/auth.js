const jwt = require('jsonwebtoken')
const { User } = require('../models')
const { JWT_SECRET } = require('../config/jwt')

module.exports = async (req, res, next) => {
  const authHeader = req.headers.authorization

  console.log('AUTH HEADER:', authHeader)

  if (!authHeader) {
    return res.status(401).json({ error: 'No token provided' })
  }

  const parts = authHeader.split(' ')

  if (parts.length !== 2) {
    return res.status(401).json({ error: 'Token format invalid' })
  }

  const [scheme, token] = parts

  if (scheme !== 'Bearer') {
    return res.status(401).json({ error: 'Token malformed' })
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    console.log('DECODED TOKEN:', decoded)

    const user = await User.findByPk(decoded.id)
    if (!user) {
      return res.status(401).json({ error: 'User not found' })
    }

    req.user = user
    next()
  } catch (err) {
    console.error('JWT ERROR:', err.message)
    return res.status(401).json({ error: 'Invalid token' })
  }
}
