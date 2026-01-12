const express = require('express')
const axios = require('axios')
const apiKeyAuth = require('../middleware/apiKeyAuth')

const router = express.Router()

router.get('/', apiKeyAuth, async (req, res) => {
  const response = await axios.get(
    'https://api.mangadex.org/manga',
    { params: { limit: 10 } }
  )

  res.json(response.data)
})

module.exports = router
