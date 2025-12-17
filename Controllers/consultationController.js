import Consultation from '../models/Consultation.js';
import { successResponse, errorResponse } from '../helpers/responseHelper.js';

export const createConsultation = async (req, res) => {
  try {
    const consultation = new Consultation(req.body);
    await consultation.save();
    successResponse(res, consultation, 'Consultation created');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const getConsultations = async (req, res) => {
  try {
    const consultations = await Consultation.find();
    successResponse(res, consultations, 'Consultations retrieved');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const getConsultationsByPatient = async (req, res) => {
  try {
    const consultations = await Consultation.find({ patientId: req.params.id });
    successResponse(res, consultations, 'Consultations for patient retrieved');
  } catch (error) {
    errorResponse(res, error.message);
  }
};
