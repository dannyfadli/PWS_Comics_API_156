const express = require('express')
const axios = require('axios')
const apiKeyAuth = require('../middleware/apiKeyAuth')

const router = express.Router()

router.get('/comics', apiKeyAuth, async (req, res) => {
  try {
    const response = await axios.get(
      'https://api.mangadex.org/manga',
      {
        params: {
          limit: 12,
          availableTranslatedLanguage: ['en'],
          order: { relevance: 'desc' }
        },
        headers: {
          'User-Agent': 'comic-app/1.0'
        }
      }
    )

    const mangas = response.data.data.map(m => ({
      id: m.id,
      title: m.attributes.title.en || 'No Title',
      cover: null
    }))

    res.json(mangas)
  } catch (err) {
    console.error(err.message)
    res.status(500).json({ error: 'Failed to fetch manga' })
  }
})

module.exports = router
