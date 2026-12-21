const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  type: { type: String, required: true, trim: true },
  age: { type: String, required: true, trim: true },
  fee: { type: Number, required: true, min: 0 }
}, { collection: 'pets', timestamps: true, strict: false });

module.exports = mongoose.model('Pet', petSchema);
