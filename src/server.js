require('dotenv').config()

const express = require('express')
const path = require('node:path')

const authRouter = require('./routes')

const app = express()

app.use(express.json())

app.use(express.urlencoded({extended: true}))

app.set('view engine', 'ejs')

app.set('views',path.join(__dirname, 'views'))

app.use('/', authRouter)

const PORT = 3000

app.listen(PORT, () => {console.log('Servidor ativo')})