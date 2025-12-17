import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/database.js';
import patientRoutes from './routes/patientRoutes.js';
import consultationRoutes from './routes/consultationRoutes.js';

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

app.use('/api/patients', patientRoutes);
app.use('/api/consultations', consultationRoutes);

app.get('/', (req, res) => res.send('API is running'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
