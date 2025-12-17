import express from 'express';
import { createConsultation, getConsultations, getConsultationsByPatient } from '../Controllers/consultationController.js';

const router = express.Router();

router.post('/', createConsultation);
router.get('/', getConsultations);
router.get('/patient/:id', getConsultationsByPatient);

export default router;
