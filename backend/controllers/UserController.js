const User = require('../models/User')
const bcrypt = require('bcrypt')

module.exports = class UserController {
    static async register(req, res) {
      const {name, email, phone, password, confirmpassword } = req.body
    
      if(name){
        res.status(422).json({ message: 'Nome é orbigatório'})
      }

      if(email){
        res.status(422).json({ message: 'Email é orbigatório'})
      }

      if(!phone){
        res.status(422).json({ message: 'Telefone é orbigatório'})
      }
      
      if(!password){
        res.status(422).json({ message: 'Senha é orbigatório'})
      }

      if(confirmpassword){
        res.status(422).json({ message: 'Confirmação de senha é orbigatório'})
      }

      if(password !== confirmpassword){
        res.status(422).json({ message: 'As senhas não coincidem'})
      }

      const userExists = await User.findOne({email: email})

      if (userExists){
        res.status(422).json({message: 'O usuário já existe em nossos registros.'})
        return
      }

      const salt = await bcrypt.genSalt(12)
      const passwordHash = await bcrypt.hash(password, salt)

      const user = new User({
        name,
        email,
        phone,
        password: passwordHash,
      })

      try{
        const newUser = await user.save()
        res.status(201).json({message:'Usuário criado no Get Pet',
            newUser
        })
        } catch (error) {
            res.status(503).json({message: error})
        }
      }
    }