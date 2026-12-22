
import mongoose from 'mongoose';

let connectionPromise;

export async function connectDB() {
  if (mongoose.connection.readyState === 1) return;

  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is missing from Netlify environment variables.');
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000
    }).catch(error => {
      connectionPromise = null;
      throw error;
    });
  }

  await connectionPromise;
}

export const Pet =
  mongoose.models.Pet ||
  mongoose.model('Pet', new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    type: { type: String, required: true, trim: true },
    age: { type: String, required: true, trim: true },
    fee: { type: Number, required: true, min: 0 }
  }, {
    collection: 'pets',
    timestamps: true,
    strict: false
  }));

export const Adoption =
  mongoose.models.Adoption ||
  mongoose.model('Adoption', new mongoose.Schema({
    customer_name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },
    pet_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Pet',
      required: true
    },
    adoption_date: { type: Date, required: true },
    total_fee: { type: Number, required: true, min: 0 }
  }, {
    collection: 'adoptions',
    timestamps: true
  }));
