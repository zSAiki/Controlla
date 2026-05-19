const { v4: uuidv4 } = require('uuid');
let users = [
  {
    id: '1',
    username: 'Leo',
    email: 'leo.3398@hotmail.com',
    password: '123456',
    role: 'admin'
  },

  {
    id: '2',
    username: 'marilu',
    email: 'luizaseixlack@hotmail.com',
    password: '123456',
    role: 'admin'
  }
]

let transactions = [
  {
    id: uuidv4(),
    name: '',
    date: '',
    type: 'income/expense',
    category: 'categoria',
    value: Number
  }
]
module.exports = {transactions}