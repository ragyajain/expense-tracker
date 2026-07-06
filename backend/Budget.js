const mongoose = require('mongoose')

const budgetSchema = new mongoose.Schema({
  month: { type: Number, required: true },   // 0-11 (JS convention)
  year: { type: Number, required: true },
  amount: { type: Number, required: true, min: 0 }
})

module.exports = mongoose.model('Budget', budgetSchema)