const express = require('express')
const { Chapter } = require('../models')
const auth = require('../middleware/auth')
const adminOnly = require('../middleware/adminOnly')

const router = express.Router()

// ADMIN: tambah chapter
router.post('/chapters', auth, adminOnly, async (req, res) => {
  const chapter = await Chapter.create(req.body)
  res.json(chapter)
})

// ADMIN: update chapter
router.put('/chapters/:id', auth, adminOnly, async (req, res) => {
  await Chapter.update(req.body, { where: { id: req.params.id } })
  res.json({ message: "Chapter updated" })
})

// ADMIN: hapus chapter
router.delete('/chapters/:id', auth, adminOnly, async (req, res) => {
  await Chapter.destroy({ where: { id: req.params.id } })
  res.json({ message: "Chapter deleted" })
})

// USER: lihat chapter dari komik
router.get('/comics/:comicId/chapters', async (req, res) => {
  const chapters = await Chapter.findAll({
    where: { comicId: req.params.comicId },
    order: [['chapterNumber', 'ASC']]
  })

  res.json(chapters)
})

module.exports = router
