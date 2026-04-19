const client = require('prom-client')
const express = require('express')
const app = express()

const collectDefaultMetrics = client.collectDefaultMetrics
collectDefaultMetrics()

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType)
  res.end(await client.register.metrics())
})

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.listen(3000)
