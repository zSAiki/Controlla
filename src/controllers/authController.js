const { use } = require('../routes')
const transaction = require('../services/transactions-service')


module.exports = {
  new: (req, res) => {
    const {name, date, type, category, value} = req.body
    transaction.transaction(name, date, type, category, value)
    res.status(201).json({message: "transaction confirmed!"})
  }
}