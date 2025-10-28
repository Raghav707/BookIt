// This is our main server file

// 1. Import the express "engine"
import express, { Request, Response } from 'express';

// 2. Create our app (an instance of express)
const app = express();

// 3. Define a "port" number for our server to listen on
// We'll use 8000 for the backend. (React often uses 3000 or 5173)
const port = 8000;

// 4. Create our first "route"
// This tells the server: "If someone visits the main page ('/'), 
// send them this response."
app.get('/', (req: Request, res: Response) => {
  res.send('Hello from the backend!');
});

// 5. Start the server and make it listen for requests
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});