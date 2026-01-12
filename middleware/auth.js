const jwt = require('jsonwebtoken')
const SECRET = "SECRET_KEY"

module.exports = (req, res, next) => {
  const auth = req.headers.authorization
  if (!auth) return res.status(401).json({ error: "No token" })

  const token = auth.split(' ')[1]
  try {
    req.user = jwt.verify(token, SECRET)
    next()
  } catch {
    res.status(401).json({ error: "Invalid token" })
  }
}
