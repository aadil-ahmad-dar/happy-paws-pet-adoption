
import mongoose from 'mongoose';
import { connectDB, Pet, Adoption } from './db.mjs';

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({
        message: 'Method not allowed.'
      })
    };
  }

  try {
    const body = JSON.parse(event.body || '{}');

    const customerName = String(
      body.customer_name || body.name || ''
    ).trim();

    const petId = String(
      body.pet_id || body.petId || ''
    );

    const adoptionDate =
      body.adoption_date || body.adoptionDate;

    const totalFee = Number(
      body.total_fee ?? body.totalFee
    );

    // Validate customer name
    if (!customerName || customerName.length > 100) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: 'Enter a valid customer name (maximum 100 characters).'
        })
      };
    }

    // Validate pet ID
    if (!mongoose.isValidObjectId(petId)) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: 'A valid pet ID is required.'
        })
      };
    }

    // Validate adoption date
    if (!adoptionDate || Number.isNaN(Date.parse(adoptionDate))) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: 'A valid adoption date is required.'
        })
      };
    }

    // Validate adoption fee
    if (!Number.isFinite(totalFee) || totalFee < 0) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: 'A valid adoption fee is required.'
        })
      };
    }

    await connectDB();

    // Find selected pet
    const pet = await Pet.findById(petId);

    if (!pet) {
      return {
        statusCode: 404,
        body: JSON.stringify({
          message: 'Selected pet was not found.'
        })
      };
    }

    // Save adoption in MongoDB
    const adoption = await Adoption.create({
      customer_name: customerName,
      pet_id: pet._id,
      adoption_date: new Date(adoptionDate),
      total_fee: totalFee
    });

    return {
      statusCode: 201,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: 'Adoption successfully saved!',
        adoptionId: adoption._id
      })
    };

  } catch (error) {
    console.error('POST /api/adoptions:', error.message);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'Unable to save adoption. Please try again.'
      })
    };
  }
}
