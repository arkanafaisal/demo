import connectDB from './db.js';

connectDB().then(() => {
  console.log("Test connection successful. Exiting...");
  process.exit(0);
});
