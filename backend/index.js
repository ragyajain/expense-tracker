const dns = require('dns')
dns.setServers(['8.8.8.8', '8.8.4.4'])

const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()
const Expense = require('./Expense')
const Budget = require('./Budget')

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

// Sab expenses laao (Read)
app.get('/api/expenses', async (req, res) => {
  const expenses = await Expense.find()
  res.json(expenses)
})

// Naya expense banao (Create)
app.post('/api/expenses', async (req, res) => {
  try {
    const newExpense = new Expense({
      amount: req.body.amount,
      category: req.body.category
    })
    const saved = await newExpense.save()
    res.json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// Expense delete karo (Delete)
app.delete('/api/expenses/:id', async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id)
  res.json({ message: 'Deleted' })
})

// Expense update karo (Update)
app.put('/api/expenses/:id', async (req, res) => {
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
app.get('/api/budget/:month/:year', async (req, res) => {
  const month = Number(req.params.month)
  const year = Number(req.params.year)
  const budget = await Budget.findOne({ month, year })
  res.json(budget || { amount: 0 })
})

// Budget set/update karo
app.post('/api/budget', async (req, res) => {
  try {
    const month = Number(req.body.month)
    const year = Number(req.body.year)
    const amount = Number(req.body.amount)

    const existing = await Budget.findOne({ month, year })

    if (existing) {
      existing.amount = amount
      await existing.save()
      res.json(existing)
    } else {
      const newBudget = new Budget({ month, year, amount })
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