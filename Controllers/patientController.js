import Patient from '../models/Patient.js';
import { successResponse, errorResponse } from '../helpers/responseHelper.js';

export const createPatient = async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    successResponse(res, patient, 'Patient created');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const getPatients = async (req, res) => {
  try {
    const patients = await Patient.find();
    successResponse(res, patients, 'Patients retrieved');
  } catch (error) {
    errorResponse(res, error.message);
  }
};

export const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    successResponse(res, patient, 'Patient retrieved');
  } catch (error) {
    errorResponse(res, error.message);
  }
};
