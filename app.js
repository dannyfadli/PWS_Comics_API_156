const express = require('express')
const path = require('path')
const app = express()

app.use(express.json())
app.use(express.static('Public'))
app.use('/uploads', express.static('uploads'))

app.use('/api/auth', require('./routes/auth'))
app.use('/api/apikey', require('./routes/apikey'))
app.use('/api/comics', require('./routes/comics'))

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'Public/login.html'))
})

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000")
})
