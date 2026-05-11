const { register } = require('../controllers/authController')
const users = require('../models/usersModel')

module.exports = {
  login: (username, password) =>{
    const user = users.find(user => user.username === username)
    if(!user){
      return res.status(401).json({message: 'Email ou senha incorreto'})
    }

    if(user.password !== password){
      return null
    }
    return user
  },
  register: (username, email, password) => {
    if(!username || !email || !password){
      return res.status(401).redirect('/')
    }
    const newUser = {
      username,
      email,
      password,
      role: 'stardard'
    }
    users.push(newUser)
    res.status(201).redirect('/dashboard')
  }
}