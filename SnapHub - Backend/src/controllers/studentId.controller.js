// src/controllers/studentId.controller.js
import * as StudentModel from '../models/studentId.model.js';

export const createStudentController = async (req, res) => {
    try {
        let photo_path = null;
        let signature_path = null;

        if (req.files?.photo?.[0]) {
            photo_path = req.files.photo[0].buffer;
        }

        if (req.files?.signature?.[0]) {
            signature_path = req.files.signature[0].buffer;
        }

        const data = {
            ...req.body,
            photo_path,
            signature_path
        };

        const id = await StudentModel.createStudent(data);

        res.status(201).json({ success: true, id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: "Server error" });
    }
};


export const getAllStudentsController = async (req, res) => {
    try {
        const students = await StudentModel.getAllStudents();
        res.status(200).json({ success: true, students });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
};


export const getStudentByIdController = async (req, res) => {
    try {
        const student = await StudentModel.getStudentById(req.params.id);
        if (!student)
            return res.status(404).json({ success: false, message: 'Not found' });

        res.status(200).json({ success: true, student });
    } catch (err) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
};


export const updateStudentController = async (req, res) => {
    try {
        const affected = await StudentModel.updateStudent(req.params.id, req.body);

        if (!affected)
            return res.status(404).json({ success: false, message: "Not found" });

        res.status(200).json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};


export const deleteStudentController = async (req, res) => {
    try {
        const affected = await StudentModel.deleteStudent(req.params.id);

        if (!affected)
            return res.status(404).json({ success: false, message: "Not found" });

        res.status(200).json({ success: true });
    } catch (err) {
        res.status(500).json({ success: false, message: "Server error" });
    }
};
