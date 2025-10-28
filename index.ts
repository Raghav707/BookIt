// This is our main server file

// 1. Import our tools
import express, { Request, Response } from 'express';
import mongoose from 'mongoose'; // <-- New: Our tool for talking to MongoDB
import dotenv from 'dotenv';       // <-- New: Our tool for loading secret keys

// 2. Load our secret keys from the .env file
dotenv.config();

// 3. Create our app
const app = express();
const port = 8000;

// 4. NEW: Create a function to connect to our database
const connectToDB = async () => {
  // Get the secret key from our .env file
  const mongoUri = process.env.MONGO_URI;

  // Guard clause: If we're missing the key, stop the server
  if (!mongoUri) {
    console.error('MONGO_URI is not defined in .env file');
    process.exit(1); // This stops the server
  }

  // Now, try to connect to the database
  try {
    await mongoose.connect(mongoUri);
    console.log('MongoDB Connected Successfully!');
  } catch (error) {
    console.error('Failed to connect to MongoDB', error);
    process.exit(1); // Stop the server if we can't connect
  }
};

// 5. Create our first "route" (same as before)
app.get('/', (req: Request, res: Response) => {
  res.send('Hello from the backend!');
});

// 6. NEW: Start the server ONLY after we connect to the database
const startServer = async () => {
  // First, connect to the database
  await connectToDB();

  // THEN, start the express server
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
};

// 7. Run the start function!
startServer();