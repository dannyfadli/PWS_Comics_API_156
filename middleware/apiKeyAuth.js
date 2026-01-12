const { ApiKey } = require('../models')

module.exports = async (req, res, next) => {
  const key = req.headers['x-api-key']
  if (!key) return res.status(401).json({ error: "API Key required" })

  const found = await ApiKey.findOne({ where: { key } })
  if (!found) return res.status(403).json({ error: "Invalid API Key" })

  next()
}
