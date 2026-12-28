const express = require("express");
const bcrypt = require("bcrypt");

const router = express.Router();
const db = require("../config/db");

// ==========================================
// جلب جميع المرضى
// ==========================================

router.get("/", (req, res) => {
    const sql = "SELECT * FROM patients ORDER BY id DESC";

    db.query(sql, (err, results) => {
        if (err) {
            console.error("GET patients error:", err);

            return res.status(500).json({
                error: "Failed to fetch patients",
                details: err.message
            });
        }

        res.json(results);
    });
});


// ==========================================
// إضافة مريض جديد
// ==========================================

router.post("/", async (req, res) => {

    const {
        name,
        age,
        gender,
        weight,
        height,
        health_condition,
        phone,
        email,
        password,
        evaluation_status
    } = req.body;


    // ==========================================
    // التحقق من البيانات المطلوبة
    // ==========================================

    if (
        !name ||
        !age ||
        !gender ||
        !weight ||
        !height ||
        !phone ||
        !email ||
        !password
    ) {
        return res.status(400).json({
            error: "Required fields are missing"
        });
    }


    try {

        // ==========================================
        // تنظيف البيانات
        // ==========================================

        const cleanEmail =
            String(email).trim().toLowerCase();

        const cleanName =
            String(name).trim();

        const cleanPhone =
            String(phone).trim();


        // ==========================================
        // التحقق من عدم تكرار البريد
        // ==========================================

        const checkEmailSql =
            "SELECT id FROM patients WHERE email = ?";

        db.query(
            checkEmailSql,
            [cleanEmail],
            async (err, existingPatients) => {

                if (err) {

                    console.error(
                        "Check email error:",
                        err
                    );

                    return res.status(500).json({
                        error: "Database error",
                        details: err.message
                    });
                }


                // البريد مستخدم مسبقًا

                if (existingPatients.length > 0) {

                    return res.status(409).json({
                        error: "Email already exists"
                    });
                }


                // ==========================================
                // تشفير كلمة المرور
                // ==========================================

                const hashedPassword =
                    await bcrypt.hash(
                        String(password),
                        10
                    );


                // ==========================================
                // إضافة المريض
                // ==========================================

                const sql = `
                    INSERT INTO patients
                    (
                        name,
                        age,
                        gender,
                        weight,
                        height,
                        health_condition,
                        phone,
                        email,
                        password,
                        evaluation_status
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                `;


                db.query(
                    sql,
                    [
                        cleanName,
                        Number(age),
                        gender,
                        Number(weight),
                        Number(height),
                        health_condition || null,
                        cleanPhone,
                        cleanEmail,
                        hashedPassword,
                        evaluation_status || "pending"
                    ],
                    (err, result) => {

                        if (err) {

                            console.error(
                                "POST patient error:",
                                err
                            );

                            return res.status(500).json({
                                error:
                                    "Failed to add patient",
                                details:
                                    err.message
                            });
                        }


                        // ==========================================
                        // المريض الجديد
                        // ==========================================

                        const newPatient = {

                            id: result.insertId,

                            name: cleanName,

                            age: Number(age),

                            gender,

                            weight: Number(weight),

                            height: Number(height),

                            health_condition:
                                health_condition || "",

                            phone: cleanPhone,

                            email: cleanEmail,

                            evaluation_status:
                                evaluation_status ||
                                "pending",

                            adherence: null,

                            assignedDoctor: null
                        };


                        res.status(201).json(
                            newPatient
                        );
                    }
                );
            }
        );

    } catch (error) {

        console.error(
            "Registration error:",
            error
        );

        return res.status(500).json({
            error: "Server error",
            details: error.message
        });
    }
});


// ==========================================
// تعديل بيانات مريض
// ==========================================

router.put("/:id", (req, res) => {

    const id = req.params.id;

    const {
        name,
        age,
        gender,
        weight,
        height,
        health_condition,
        phone,
        email,
        goal
    } = req.body;


    const sql = `
        UPDATE patients
        SET
            name = ?,
            age = ?,
            gender = ?,
            weight = ?,
            height = ?,
            health_condition = ?,
            phone = ?,
            email = ?,
            goal = ?
        WHERE id = ?
    `;


    db.query(
        sql,
        [
            name,
            Number(age),
            gender,
            Number(weight),
            Number(height),
            health_condition || null,
            phone,
            email,
            goal || null,
            id
        ],
        (err, result) => {

            if (err) {

                console.error(
                    "PUT patient error:",
                    err
                );

                return res.status(500).json({
                    error:
                        "Failed to update patient",
                    details:
                        err.message
                });
            }


            if (result.affectedRows === 0) {

                return res.status(404).json({
                    error:
                        "Patient not found"
                });
            }


            res.json({
                message:
                    "Patient Updated Successfully"
            });
        }
    );
});


// ==========================================
// حذف مريض
// ==========================================

router.delete("/:id", (req, res) => {

    const id = req.params.id;

    const sql =
        "DELETE FROM patients WHERE id = ?";


    db.query(
        sql,
        [id],
        (err, result) => {

            if (err) {

                console.error(
                    "DELETE patient error:",
                    err
                );

                return res.status(500).json({
                    error:
                        "Failed to delete patient",
                    details:
                        err.message
                });
            }


            if (result.affectedRows === 0) {

                return res.status(404).json({
                    error:
                        "Patient not found"
                });
            }


            res.json({
                message:
                    "Patient Deleted Successfully"
            });
        }
    );
});


// ==========================================
// تسجيل دخول المريض
// ==========================================

router.post("/login", (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            error: "Email and password are required"
        });
    }

    const cleanEmail =
        String(email).trim().toLowerCase();

    const sql = `
        SELECT
            id,
            name,
            age,
            gender,
            weight,
            height,
            health_condition,
            phone,
            email,
            password,
            evaluation_status
        FROM patients
        WHERE email = ?
        LIMIT 1
    `;

    db.query(
        sql,
        [cleanEmail],
        async (err, results) => {

            if (err) {

                console.error(
                    "LOGIN patient error:",
                    err
                );

                return res.status(500).json({
                    error: "Database error",
                    details: err.message
                });
            }

            if (results.length === 0) {

                return res.status(401).json({
                    error: "Invalid email or password"
                });
            }

            const patient = results[0];

            try {

                // ==========================================
                // التحقق من كلمة المرور
                // ==========================================

                const passwordMatch =
                    await bcrypt.compare(
                        password,
                        patient.password
                    );

                if (!passwordMatch) {

                    return res.status(401).json({
                        error:
                            "Invalid email or password"
                    });
                }


                // ==========================================
                // جلب الخطة الغذائية
                // ==========================================

                const dietPlanSql = `
                    SELECT
                        id,
                        patient_id,
                        plan_name,
                        status,
                        calories,
                        notes,
                        meals,
                        created_at,
                        updated_at
                    FROM diet_plans
                    WHERE patient_id = ?
                    ORDER BY id DESC
                    LIMIT 1
                `;


                db.query(
                    dietPlanSql,
                    [patient.id],
                    (dietErr, dietResults) => {

                        if (dietErr) {

                            console.error(
                                "Get diet plan error:",
                                dietErr
                            );

                            return res.status(500).json({
                                error:
                                    "Failed to fetch diet plan",
                                details:
                                    dietErr.message
                            });
                        }


                        // ==========================================
                        // الخطة الغذائية
                        // ==========================================

                        let dietPlan = null;


                        if (
                            dietResults.length > 0
                        ) {

                            dietPlan =
                                dietResults[0];


                            // ==========================================
                            // تحويل meals من JSON String إلى Array
                            // ==========================================

                            if (
                                typeof dietPlan.meals ===
                                "string"
                            ) {

                                try {

                                    dietPlan.meals =
                                        JSON.parse(
                                            dietPlan.meals
                                        );

                                } catch (parseError) {

                                    console.error(
                                        "❌ Failed to parse diet plan meals:",
                                        parseError
                                    );

                                    dietPlan.meals =
                                        [];
                                }
                            }

                        }


                        // ==========================================
                        // عدم إرسال كلمة المرور
                        // ==========================================

                        delete patient.password;


                        // ==========================================
                        // إرسال المريض + الخطة الغذائية
                        // ==========================================

                        res.json({

                            message:
                                "Login successful",

                            patient: {

                                ...patient,

                                dietPlan:
                                    dietPlan,

                                diet_plan:
                                    dietPlan

                            }

                        });

                    }
                );

            } catch (error) {

                console.error(
                    "Password comparison error:",
                    error
                );

                res.status(500).json({
                    error:
                        "Login failed"
                });
            }
        }
    );
});
// ==========================================
// اعتماد تقييم المريض
// ==========================================

router.put("/:id/evaluation", (req, res) => {

    const id = req.params.id;

    const {
        evaluation_status,
        clinical_note
    } = req.body;

    const sql = `
        UPDATE patients
        SET
            evaluation_status = ?,
            clinical_note = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            evaluation_status || "completed",
            clinical_note || null,
            id
        ],
        (err, result) => {

            if (err) {

                console.error(
                    "PUT evaluation error:",
                    err
                );

                return res.status(500).json({
                    error: "Failed to update patient evaluation",
                    details: err.message
                });
            }

            if (result.affectedRows === 0) {

                return res.status(404).json({
                    error: "Patient not found"
                });
            }

            res.json({
                message: "Patient evaluation completed successfully",
                evaluation_status:
                    evaluation_status || "completed",
                clinical_note:
                    clinical_note || ""
            });
        }
    );
});

module.exports = router;

