
const express = require("express");
const router = express.Router();
const db = require("../config/db");

// =====================================================
// GET ALL VISITS / APPOINTMENTS
// =====================================================
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT
        v.id,
        v.patient_id,
        v.visit_date,
        v.visit_time,
        v.doctor_name,
        v.visit_type,
        v.status,
        v.reference_code,
        v.weight,
        v.notes,
        p.name AS patient_name
      FROM visits v
      LEFT JOIN patients p ON p.id = v.patient_id
      ORDER BY v.visit_date ASC, v.visit_time ASC, v.id DESC
    `);

    const appointments = rows.map((row) => ({
      id: row.reference_code || `APT-${row.id}`,
      visitId: row.id,
      patientId: row.patient_id,
      patientName: row.patient_name || "مريض",
      doctorName: row.doctor_name || "غير محدد",

      date: row.visit_date
        ? new Date(row.visit_date).toISOString().split("T")[0]
        : "",

      time: row.visit_time
        ? String(row.visit_time).slice(0, 5)
        : "",

      type: row.visit_type || "حضوري بالعيادة",

      status: row.status || "مؤكد",

      weight: row.weight,
      notes: row.notes,

      typeEn:
        row.visit_type === "استشارة فيديو أونلاين"
          ? "Online Video Consult"
          : "In-Clinic Visit",

      statusEn:
        row.status === "ملغي"
          ? "Cancelled"
          : row.status === "مكتمل"
          ? "Completed"
          : "Confirmed",
    }));

    res.json({
      success: true,
      appointments,
    });
  } catch (error) {
    console.error("GET /api/visits error:", error);

    res.status(500).json({
      success: false,
      error: "Failed to fetch appointments",
    });
  }
});

// =====================================================
// GET VISITS FOR ONE PATIENT
// =====================================================
router.get("/patient/:patientId", async (req, res) => {
  try {
    const { patientId } = req.params;

    const [rows] = await db.query(
      `
      SELECT
        v.id,
        v.patient_id,
        v.visit_date,
        v.visit_time,
        v.doctor_name,
        v.visit_type,
        v.status,
        v.reference_code,
        v.weight,
        v.notes,
        p.name AS patient_name
      FROM visits v
      LEFT JOIN patients p ON p.id = v.patient_id
      WHERE v.patient_id = ?
      ORDER BY v.visit_date ASC, v.visit_time ASC, v.id DESC
      `,
      [patientId]
    );

    const appointments = rows.map((row) => ({
      id: row.reference_code || `APT-${row.id}`,
      visitId: row.id,
      patientId: row.patient_id,
      patientName: row.patient_name || "مريض",
      doctorName: row.doctor_name || "غير محدد",

      date: row.visit_date
        ? new Date(row.visit_date).toISOString().split("T")[0]
        : "",

      time: row.visit_time
        ? String(row.visit_time).slice(0, 5)
        : "",

      type: row.visit_type || "حضوري بالعيادة",
      status: row.status || "مؤكد",
    }));

    res.json({
      success: true,
      appointments,
    });
  } catch (error) {
    console.error("GET /api/visits/patient error:", error);

    res.status(500).json({
      success: false,
      error: "Failed to fetch patient appointments",
    });
  }
});

// =====================================================
// BOOK NEW APPOINTMENT
// =====================================================
router.post("/", async (req, res) => {
  try {
    const {
      patient_id,
      visit_date,
      visit_time,
      doctor_name,
      visit_type,
      status = "مؤكد",
      weight = null,
      notes = null,
    } = req.body;

    if (!patient_id || !visit_date || !visit_time || !doctor_name) {
      return res.status(400).json({
        success: false,
        error: "patient_id, visit_date, visit_time and doctor_name are required",
      });
    }

    // =================================================
    // Check patient exists
    // =================================================
    const [patientRows] = await db.query(
      "SELECT id, name FROM patients WHERE id = ?",
      [patient_id]
    );

    if (patientRows.length === 0) {
      return res.status(404).json({
        success: false,
        error: "Patient not found",
      });
    }

    // =================================================
    // Prevent double booking for same doctor/date/time
    // =================================================
    const [existingRows] = await db.query(
      `
      SELECT id
      FROM visits
      WHERE visit_date = ?
        AND visit_time = ?
        AND doctor_name = ?
        AND status <> 'ملغي'
      LIMIT 1
      `,
      [visit_date, visit_time, doctor_name]
    );

    if (existingRows.length > 0) {
      return res.status(409).json({
        success: false,
        error: "هذا الموعد محجوز مسبقًا",
      });
    }

    // =================================================
    // Insert
    // =================================================
    const [result] = await db.query(
      `
      INSERT INTO visits
      (
        patient_id,
        visit_date,
        visit_time,
        doctor_name,
        visit_type,
        status,
        weight,
        notes
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `,
      [
        patient_id,
        visit_date,
        visit_time,
        doctor_name,
        visit_type || "حضوري بالعيادة",
        status,
        weight,
        notes,
      ]
    );

    const referenceCode = `APT-${String(result.insertId).padStart(4, "0")}`;

    await db.query(
      `
      UPDATE visits
      SET reference_code = ?
      WHERE id = ?
      `,
      [referenceCode, result.insertId]
    );

    res.status(201).json({
      success: true,
      appointment: {
        id: referenceCode,
        visitId: result.insertId,
        patientId: Number(patient_id),
        patientName: patientRows[0].name,
        doctorName: doctor_name,
        date: visit_date,
        time: visit_time,
        type: visit_type || "حضوري بالعيادة",
        status,
      },
    });
  } catch (error) {
    console.error("POST /api/visits error:", error);

    res.status(500).json({
      success: false,
      error: "Failed to book appointment",
    });
  }
});

// =====================================================
// UPDATE APPOINTMENT STATUS
// =====================================================
router.put("/:id/status", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = ["مؤكد", "ملغي", "مكتمل"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: "Invalid status",
      });
    }

    const [result] = await db.query(
      `
      UPDATE visits
      SET status = ?
      WHERE id = ? OR reference_code = ?
      `,
      [status, id, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        error: "Appointment not found",
      });
    }

    res.json({
      success: true,
      message: "Appointment status updated successfully",
      status,
    });
  } catch (error) {
    console.error("PUT /api/visits/status error:", error);

    res.status(500).json({
      success: false,
      error: "Failed to update appointment status",
    });
  }
});

// =====================================================
// DELETE / CANCEL APPOINTMENT
// =====================================================
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await db.query(
      `
      DELETE FROM visits
      WHERE id = ? OR reference_code = ?
      `,
      [id, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        error: "Appointment not found",
      });
    }

    res.json({
      success: true,
      message: "Appointment deleted successfully",
    });
  } catch (error) {
    console.error("DELETE /api/visits error:", error);

    res.status(500).json({
      success: false,
      error: "Failed to delete appointment",
    });
  }
});

module.exports = router;