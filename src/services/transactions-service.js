const uuid = require('uuid')
const {creditList, debitList, fixedDebits, investments} = require('../models/usersModel')

module.exports = {
  // entrada
  transaction (name, date, type, category, value){
    if (!name || !date || !type || ! category || !value) return null
    const newTransaction = {
      id: uuid,
      name,
      date: date || new Date(),
      type,
      category,
      value
    }

  }

}

// fixo

// parcelado

