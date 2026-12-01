import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';
import { seedProjects } from './utils/seed.js';

const PORT = process.env.PORT || 5000;

connectDB(process.env.MONGO_URI)
  .then(seedProjects)
  .then(() => app.listen(PORT, () => console.log(`Portfolio running on port ${PORT}`)))
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
