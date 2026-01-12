const express = require('express')
const axios = require('axios')
const https = require('https')
const apiKeyAuth = require('../middleware/apiKeyAuth')

const router = express.Router()

// 🔐 BYPASS SSL CERT (DEV ONLY)
const agent = new https.Agent({
  rejectUnauthorized: false
})

// =======================
// SEARCH MANGA
// =======================
router.get('/search', apiKeyAuth, async (req, res) => {
  try {
    const { q } = req.query

    if (!q) {
      return res.status(400).json({ error: 'Query required' })
    }

    const response = await axios.get(
      'https://api.mangadex.org/manga',
      {
        params: {
          title: q,
          limit: 10
        },
        httpsAgent: agent
      }
    )

    res.json(response.data)
  } catch (err) {
    console.error('MANGADEX ERROR:', err)

    res.status(500).json({
      error: 'Failed to fetch manga',
      detail: err.message
    })
  }
})

module.exports = router
