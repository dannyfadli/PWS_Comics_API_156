const { ApiKey } = require('../models')

module.exports = async (req, res, next) => {
  try {
    const key = req.headers['x-api-key']
    if (!key) {
      return res.status(401).json({ error: 'API Key required' })
    }

    const apiKey = await ApiKey.findOne({
      where: { apiKey: key }
    })

    if (!apiKey) {
      return res.status(401).json({ error: 'Invalid API Key' })
    }

    if (apiKey.status !== 'active') {
      return res.status(403).json({ error: 'API Key inactive' })
    }

    req.apiKey = apiKey
    next()
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: 'Internal server error' })
  }
}
