const dns = require('dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])

const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('./User.js')
const authMiddlerware = require('./authMiddleware.js')
const Expense = require('./Expense.js')
const Budget = require('./Budget.js')

const app = express()
app.use(cors())
app.use(express.json())

//database se connect
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Database connected'))
    .catch((err) => console.log(err))

app.get('/', (req, res) => {
    res.send('Backend is running')
})

//SignUp
app.post('/api/signup', async(req, res) => {
  try{
    const {email, password} = req.body
    const hashPass = await bcrypt.hash(password, 10)
    const user = new User({email, password: hashPass})
    await user.save()
    res.json({message: "User created"})
  } catch(err) {
    res.status(400).json({
      error: err.message
    })
  }
})

//Login
app.post('/api/login', async(req, res) => {
  try{
    const {email, password} = req.body
    const user = await User.findOne({email})
    if(!user) {
      return res.status(400).json({
        error: "User not found"
      })
    }
    const isMatch = await bcrypt.compare(password, user.password)
    if(!isMatch) {
      return res.status(400).json({
        error: "Wrong password"
      })
    }
    const token = jwt.sign({
      id: user._id
    }, process.env.JWT_SECRET, {
      expiresIn: '7d'
    })
    res.json({token})
  } catch(err) {
    res.status(400).json({
      error: err.message
    })
  }
})

// Sab expenses laao (Read) with auth
app.get('/api/expenses', authMiddlerware, async (req, res) => {
  const expenses = await Expense.find({
    userId: req.userId
  })
  res.json(expenses)
})

// Naya expense banao (Create)
app.post('/api/expenses', authMiddlerware, async (req, res) => {
  try {
    const newExpense = new Expense({
      amount: req.body.amount,
      category: req.body.category,
      userId: req.userId
    })
    const saved = await newExpense.save()
    res.json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// Expense delete karo (Delete)
app.delete('/api/expenses/:id', authMiddlerware, async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id)
  res.json({ message: 'Deleted' })
})

// Expense update karo (Update)
app.put('/api/expenses/:id', authMiddlerware, async (req, res) => {
  try {
    const updated = await Expense.findByIdAndUpdate(
      req.params.id,
      { amount: req.body.amount, category: req.body.category },
      { new: true, runValidators: true }
    )
    res.json(updated)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// Current month ka budget lao
app.get('/api/budget/:month/:year', authMiddlerware, async (req, res) => {
  const month = Number(req.params.month)
  const year = Number(req.params.year)
  const budget = await Budget.findOne({ month, year, userId: req.userId })
  res.json(budget || { amount: 0 })
})

// Budget set/update karo
app.post('/api/budget', authMiddlerware, async (req, res) => {
  try {
    const month = Number(req.body.month)
    const year = Number(req.body.year)
    const amount = Number(req.body.amount)

    const existing = await Budget.findOne({ month, year, userId: req.userId })

    if (existing) {
      existing.amount = amount
      await existing.save()
      res.json(existing)
    } else {
      const newBudget = new Budget({ month, year, amount, userId: req.userId })
      await newBudget.save()
      res.json(newBudget)
    }
  } catch (err) {
    console.log('Budget save error:', err)
    res.status(400).json({ error: err.message })
  }
})

app.listen(5000, () => {
    console.log('Server running on port 5000')
})