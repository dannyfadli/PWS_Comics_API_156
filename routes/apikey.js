const express = require('express')
const crypto = require('crypto')
const { ApiKey } = require('../models')
const auth = require('../middleware/auth')

const router = express.Router()

router.post('/generate', auth, async (req, res) => {
  const key = crypto.randomBytes(24).toString('hex')

  await ApiKey.create({
    key,
    userId: req.user.id
  })

  res.json({ apiKey: key })
})

module.exports = router
