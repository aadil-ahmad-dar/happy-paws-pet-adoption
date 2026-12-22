
import { connectDB, Pet } from './db.mjs';

export async function handler(event) {
  if (event.httpMethod !== 'GET') {
    return {
      statusCode: 405,
      body: JSON.stringify({
        message: 'Method not allowed.'
      })
    };
  }

  try {
    await connectDB();

    const pets = await Pet.find({}).lean();

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(pets)
    };

  } catch (error) {
    console.error('Pets API error:', error.message);

    return {
      statusCode: 500,
      body: JSON.stringify({
        message: 'Unable to fetch pets.'
      })
    };
  }
}
