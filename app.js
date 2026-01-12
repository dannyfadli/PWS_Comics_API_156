const express = require('express')
const cors = require('cors')
const app = express()
const mangadexRoutes = require('./routes/mangadex')

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// static frontend
app.use(express.static('public'))

// routes
app.use('/api/auth', require('./routes/auth'))
app.use('/api/apikey', require('./routes/apikey'))
app.use('/api/comics', require('./routes/comics'))
app.use('/api/chapters', require('./routes/chapter'))
app.use('/api/pages', require('./routes/pages'))
const comicsRoute = require('./routes/comics')
app.use('/api/comics', comicsRoute)
app.use('/api/mangadex', mangadexRoutes)

app.listen(3000, () => {
  console.log('Server running at http://localhost:3000')
})
