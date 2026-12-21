const mongoose = require('mongoose');

const adoptionSchema = new mongoose.Schema({
  customer_name: { type: String, required: true, trim: true, maxlength: 100 },
  pet_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Pet', required: true },
  adoption_date: { type: Date, required: true },
  total_fee: { type: Number, required: true, min: 0 }
}, { collection: 'adoptions', timestamps: true });

module.exports = mongoose.model('Adoption', adoptionSchema);
