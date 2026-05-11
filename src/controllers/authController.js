const userService = require('../services/userServices')

// login
module.exports = {
  index: (req, res) =>{
    res.render('index')
  },

  login: (req, res) => {
    const {username, password } = req.body
    const user = userService.login(username, password)
    if(!user){
      return res.redirect('/')
    }
  res.render('/dashboard')
  },
  register: (req, res) => {
    const {username, email, password } = req.body
    const user = userService.register(username, email, password)
    if(!user){
      return res.redirect('/')
    }
    res.render('/dashboard')
  }
}
// register

// admin 


  