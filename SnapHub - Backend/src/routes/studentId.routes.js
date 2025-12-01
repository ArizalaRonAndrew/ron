import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { createStudent, getAllStudents } from "../models/studentId.model.js";


const router = express.Router();

// Use memoryStorage if you want BLOB later
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post(
    "/student-id",
    upload.fields([
        { name: "photo", maxCount: 1 },
        { name: "signature", maxCount: 1 }
    ]),
    async (req, res) => {
        try {
            const data = {
                ...req.body,
                photo_path: req.files?.photo?.[0]?.buffer || null,
                signature_path: req.files?.signature?.[0]?.buffer || null
            };

            await createStudent(data);

            res.status(201).json({ success: true, message: "Student ID submitted successfully" });
        } catch (err) {
            console.error(err);
            res.status(500).json({ success: false, message: "Server error" });
        }
    }
);

router.get("/student-id", async (req, res) => {
    try {
        const students = await getAllStudents();
        res.status(200).json({ success: true, students });
    } catch (err) {
        console.error("GET /student-id error:", err);
        res.status(500).json({ success: false, message: "Server error" });
    }
});

export default router;
