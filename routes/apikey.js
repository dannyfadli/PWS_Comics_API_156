const express = require('express')
const crypto = require('crypto')
const { ApiKey } = require('../models')
const authJWT = require('../middleware/authJWT')

const router = express.Router()

// =======================
// GENERATE API KEY
// =======================
// Header wajib:
// Authorization: Bearer <JWT>
router.post('/generate', authJWT, async (req, res) => {
  try {
    // generate api key random
    const key = crypto.randomBytes(32).toString('hex')

    const apiKey = await ApiKey.create({
      userId: req.user.id,
      apiKey: key,
      status: 'active'
    })

    res.json({
      message: 'API Key generated',
      apiKey: apiKey.apiKey
    })
  } catch (err) {
    console.error(err)
    res.status(500).json({ error: err.message })
  }
})

// =======================
// LIST API KEY USER
// =======================
router.get('/', authJWT, async (req, res) => {
  try {
    const keys = await ApiKey.findAll({
      where: { userId: req.user.id },
      attributes: ['id', 'apiKey', 'status', 'createdAt']
    })

    res.json(keys)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// =======================
// REVOKE API KEY
// =======================
router.delete('/:id', authJWT, async (req, res) => {
  try {
    const apiKey = await ApiKey.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    })

    if (!apiKey) {
      return res.status(404).json({ error: 'API Key not found' })
    }

    apiKey.status = 'inactive'
    await apiKey.save()

    res.json({ message: 'API Key revoked' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router
