const express = require('express')
const authController = require('./controllers/authController')

const router = express.Router()

router.post('/transaction', authController.new)


module.exports = router