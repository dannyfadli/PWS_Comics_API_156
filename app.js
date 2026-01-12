const express = require('express')
require('./models')

const app = express()
app.use(express.json())

app.use('/api/auth', require('./routes/auth'))
app.use('/api/apikey', require('./routes/apikey'))
app.use('/api/comics', require('./routes/comics'))

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000")
})
