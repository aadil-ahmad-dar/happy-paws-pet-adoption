
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const Pet = require('./models/Pet');
const Adoption = require('./models/Adoption');

const app = express();

// ===============================
// MIDDLEWARE
// ===============================

app.use(express.json({ limit: '1mb' }));

const allowedOrigins = (
  process.env.FRONTEND_ORIGINS || 'http://localhost:5173'
)
  .split(',')
  .map(value => value.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Origin is not allowed by CORS.'));
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type']
}));

// ===============================
// HOME ROUTE
// ===============================

app.get('/', (_req, res) => {
  res.json({
    message: 'Happy Paws Pet Adoption API is running!'
  });
});

// ===============================
// HEALTH CHECK
// ===============================

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    database:
      mongoose.connection.readyState === 1
        ? 'connected'
        : 'disconnected'
  });
});

// ===============================
// GET ALL PETS
// ===============================

app.get('/api/pets', async (_req, res) => {
  try {
    const pets = await Pet.find({}).lean();

    res.status(200).json(pets);

  } catch (error) {
    console.error('GET /api/pets:', error.message);

    res.status(500).json({
      message: 'Unable to fetch pets.'
    });
  }
});

// ===============================
// ADD ADOPTION
// ===============================

app.post('/api/adoptions', async (req, res) => {
  try {
    const customerName = String(
      req.body.customer_name || req.body.name || ''
    ).trim();

    const petId = String(
      req.body.pet_id || req.body.petId || ''
    );

    const adoptionDate =
      req.body.adoption_date || req.body.adoptionDate;

    const totalFee = Number(
      req.body.total_fee ?? req.body.totalFee
    );

    // Validate customer name
    if (!customerName || customerName.length > 100) {
      return res.status(400).json({
        message: 'Enter a valid customer name (maximum 100 characters).'
      });
    }

    // Validate pet ID
    if (!mongoose.isValidObjectId(petId)) {
      return res.status(400).json({
        message: 'A valid pet ID is required.'
      });
    }

    // Validate adoption date
    if (
      !adoptionDate ||
      Number.isNaN(Date.parse(adoptionDate))
    ) {
      return res.status(400).json({
        message: 'A valid adoption date is required.'
      });
    }

    // Validate adoption fee
    if (!Number.isFinite(totalFee) || totalFee < 0) {
      return res.status(400).json({
        message: 'A valid adoption fee is required.'
      });
    }

    // Find selected pet
    const pet = await Pet.findById(petId);

    if (!pet) {
      return res.status(404).json({
        message: 'Selected pet was not found.'
      });
    }

    // Save adoption
    const adoption = await Adoption.create({
      customer_name: customerName,
      pet_id: pet._id,
      adoption_date: new Date(adoptionDate),
      total_fee: totalFee
    });

    return res.status(201).json({
      message: 'Adoption successfully saved!',
      adoptionId: adoption._id
    });

  } catch (error) {
    console.error('POST /api/adoptions:', error.message);

    return res.status(500).json({
      message: 'Unable to save adoption. Please try again.'
    });
  }
});

// ===============================
// SERVER CONFIGURATION
// ===============================

const port = Number(process.env.PORT) || 5000;

// ===============================
// MONGODB CONNECTION
// ===============================

async function start() {
  if (!process.env.MONGO_URI) {
    console.error(
      'MONGO_URI is missing. Check your backend .env file.'
    );
    process.exit(1);
  }

  try {
    console.log('Connecting to MongoDB...');

    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000
    });

    console.log('MongoDB Connected Successfully');

    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });

  } catch (error) {
    console.error('\n========== MONGODB ERROR ==========');

    console.error('Error name:', error.name);
    console.error('Error message:', error.message);

    if (error.reason && error.reason.servers) {
      for (const [address, server] of error.reason.servers) {
        console.error('\nServer:', address);

        if (server.error) {
          console.error(
            'Server error:',
            server.error.message
          );

          console.error(
            'Server error code:',
            server.error.code
          );

          if (server.error.cause) {
            console.error(
              'Cause:',
              server.error.cause.message
            );
          }
        }
      }
    }

    console.error('\n===================================');

    process.exit(1);
  }
}

// Start application
start();
