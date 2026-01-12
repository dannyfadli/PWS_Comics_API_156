const express = require('express')
const { Page } = require('../models')
const auth = require('../middleware/auth')
const adminOnly = require('../middleware/adminOnly')
const upload = require('../middleware/upload')
const router = express.Router()

// ADMIN: tambah halaman komik


router.post('/pages/upload', auth, adminOnly, upload.single('image'), async (req, res) => {
  const page = await Page.create({
    chapterId: req.body.chapterId,
    pageNumber: req.body.pageNumber,
    imageUrl: `/uploads/comics/${req.file.filename}`
  })

  res.json(page)
})


// ADMIN: update halaman
router.put('/pages/:id', auth, adminOnly, async (req, res) => {
  await Page.update(req.body, { where: { id: req.params.id } })
  res.json({ message: "Page updated" })
})

// ADMIN: hapus halaman
router.delete('/pages/:id', auth, adminOnly, async (req, res) => {
  await Page.destroy({ where: { id: req.params.id } })
  res.json({ message: "Page deleted" })
})

// USER: lihat halaman berdasarkan chapter
router.get('/chapters/:chapterId/pages', async (req, res) => {
  const pages = await Page.findAll({
    where: { chapterId: req.params.chapterId },
    order: [['pageNumber', 'ASC']]
  })

  res.json(pages)
})

module.exports = router
