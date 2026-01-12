const express = require('express')
const { Comic } = require('../models')
const auth = require('../middleware/auth')
const adminOnly = require('../middleware/adminOnly')
const apiKeyAuth = require('../middleware/apiKeyAuth')


const router = express.Router()

// USER: lihat daftar komik (pakai API Key)
router.get('/comics', apiKeyAuth, async (req, res) => {
  const comics = await Comic.findAll()
  res.json(comics)
})

// ADMIN: tambah komik
router.post('/comics', auth, adminOnly, async (req, res) => {
  const comic = await Comic.create(req.body)
  res.json(comic)
})

// ADMIN: update komik
router.put('/comics/:id', auth, adminOnly, async (req, res) => {
  await Comic.update(req.body, { where: { id: req.params.id } })
  res.json({ message: "Comic updated" })
})

// ADMIN: hapus komik
router.delete('/comics/:id', auth, adminOnly, async (req, res) => {
  await Comic.destroy({ where: { id: req.params.id } })
  res.json({ message: "Comic deleted" })
})

module.exports = router
