
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");

const db = require("./config/db");
const patientsRoutes = require("./routes/patients");
const visitsRoutes = require("./routes/visits");
const paymentsRoutes = require("./routes/payments");

console.log("patientsRoutes =", patientsRoutes);
console.log("visitsRoutes =", visitsRoutes);
console.log("Server.js started");

const app = express();

// ==========================================
// Middleware
// ==========================================

app.use(cors());
app.use(express.json());

// ==========================================
// Login
// ==========================================

app.post("/api/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // ------------------------------------------
        // التحقق من البيانات
        // ------------------------------------------

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const cleanEmail = email
            .trim()
            .toLowerCase();

        const promiseDb = db.promise();

        // ------------------------------------------
        // البحث عن المستخدم
        // ------------------------------------------

        const [users] = await promiseDb.query(
            `
            SELECT
                id,
                full_name,
                email,
                password,
                phone,
                gender,
                date_of_birth,
                role,
                profile_image,
                created_at,
                updated_at
            FROM users
            WHERE email = ?
            LIMIT 1
            `,
            [cleanEmail]
        );

        // ------------------------------------------
        // المستخدم غير موجود
        // ------------------------------------------

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const user = users[0];

        // ------------------------------------------
        // مقارنة كلمة المرور
        // ------------------------------------------

        const passwordMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // ------------------------------------------
        // تسجيل الدخول ناجح
        // ------------------------------------------

        return res.json({
            success: true,
            message: "Login successful",

            user: {
                id: user.id,
                full_name: user.full_name,
                email: user.email,
                phone: user.phone,
                gender: user.gender,
                date_of_birth: user.date_of_birth,
                role: user.role,
                profile_image: user.profile_image,
                created_at: user.created_at,
                updated_at: user.updated_at
            }
        });

    } catch (error) {

        console.error(
            "❌ Login error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Server error during login",
            details: error.message
        });
    }
});

// ==========================================
// Users Management
// ==========================================

// ==========================================
// GET ALL USERS
// ==========================================

app.get("/api/users", async (req, res) => {

    try {

        const promiseDb =
            db.promise();

        const [users] =
            await promiseDb.query(
                `
                SELECT
                    id,
                    full_name,
                    email,
                    phone,
                    gender,
                    date_of_birth,
                    role,
                    profile_image,
                    created_at,
                    updated_at
                FROM users
                ORDER BY id DESC
                `
            );

        return res.json({
            success: true,
            users: users
        });

    } catch (error) {

        console.error(
            "❌ GET users error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to fetch users",
            details: error.message
        });
    }
});

// ==========================================
// GET USER BY ID
// ==========================================

app.get("/api/users/:id", async (req, res) => {

    try {

        const userId =
            Number(req.params.id);

        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User ID is required"
            });
        }

        const promiseDb =
            db.promise();

        const [users] =
            await promiseDb.query(
                `
                SELECT
                    id,
                    full_name,
                    email,
                    phone,
                    gender,
                    date_of_birth,
                    role,
                    profile_image,
                    created_at,
                    updated_at
                FROM users
                WHERE id = ?
                LIMIT 1
                `,
                [userId]
            );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.json({
            success: true,
            user: users[0]
        });

    } catch (error) {

        console.error(
            "❌ GET user error:",
            error
        );

        return res.status(500).json({
            success: false,
            message: "Failed to fetch user",
            details: error.message
        });
    }
});

// ==========================================
// CREATE USER
// ==========================================

app.post("/api/users", async (req, res) => {

    try {

        const {
            full_name,
            email,
            password,
            phone,
            gender,
            date_of_birth,
            role,
            profile_image
        } = req.body;

        // ------------------------------------------
        // التحقق من البيانات الأساسية
        // ------------------------------------------

        if (
            !full_name ||
            !email ||
            !password ||
            !role
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Full name, email, password and role are required"
            });
        }

        // ------------------------------------------
        // تنظيف البيانات
        // ------------------------------------------

        const cleanName =
            String(full_name).trim();

        const cleanEmail =
            String(email)
                .trim()
                .toLowerCase();

        const cleanRole =
            String(role).trim();

        const allowedRoles = [
            "Admin",
            "Nutritionist",
            "Receptionist",
            "Patient"
        ];

        if (
            !allowedRoles.includes(
                cleanRole
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid role"
            });
        }

        // ------------------------------------------
        // التأكد من عدم تكرار البريد
        // ------------------------------------------

        const promiseDb =
            db.promise();

        const [existingUsers] =
            await promiseDb.query(
                `
                SELECT id
                FROM users
                WHERE email = ?
                LIMIT 1
                `,
                [cleanEmail]
            );

        if (
            existingUsers.length > 0
        ) {
            return res.status(409).json({
                success: false,
                message:
                    "Email already exists"
            });
        }

        // ------------------------------------------
        // تشفير كلمة المرور
        // ------------------------------------------

        const hashedPassword =
            await bcrypt.hash(
                password,
                10
            );

        // ------------------------------------------
        // إضافة المستخدم
        // ------------------------------------------

        const [
            result
        ] = await promiseDb.query(
            `
            INSERT INTO users
            (
                full_name,
                email,
                password,
                phone,
                gender,
                date_of_birth,
                role,
                profile_image
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            `,
            [
                cleanName,
                cleanEmail,
                hashedPassword,
                phone || null,
                gender || null,
                date_of_birth || null,
                cleanRole,
                profile_image || null
            ]
        );

        // ------------------------------------------
        // جلب المستخدم الجديد
        // ------------------------------------------

        const [
            newUsers
        ] = await promiseDb.query(
            `
            SELECT
                id,
                full_name,
                email,
                phone,
                gender,
                date_of_birth,
                role,
                profile_image,
                created_at,
                updated_at
            FROM users
            WHERE id = ?
            LIMIT 1
            `,
            [result.insertId]
        );

        console.log(
            "✅ User created:",
            result.insertId
        );

        return res.status(201).json({
            success: true,
            message:
                "User created successfully",
            user:
                newUsers[0]
        });

    } catch (error) {

        console.error(
            "❌ CREATE user error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to create user",
            details: error.message
        });
    }
});

// ==========================================
// UPDATE USER
// ==========================================

app.put("/api/users/:id", async (req, res) => {

    try {

        const userId =
            Number(req.params.id);

        if (!userId) {
            return res.status(400).json({
                success: false,
                message:
                    "User ID is required"
            });
        }

        const {
            full_name,
            email,
            password,
            phone,
            gender,
            date_of_birth,
            role,
            profile_image
        } = req.body;

        const promiseDb =
            db.promise();

        // ------------------------------------------
        // التأكد من وجود المستخدم
        // ------------------------------------------

        const [
            existingUsers
        ] = await promiseDb.query(
            `
            SELECT id, email
            FROM users
            WHERE id = ?
            LIMIT 1
            `,
            [userId]
        );

        if (
            existingUsers.length === 0
        ) {
            return res.status(404).json({
                success: false,
                message:
                    "User not found"
            });
        }

        // ------------------------------------------
        // القيم الحالية
        // ------------------------------------------

        const cleanName =
            full_name !== undefined
                ? String(full_name).trim()
                : null;

        const cleanEmail =
            email !== undefined
                ? String(email)
                    .trim()
                    .toLowerCase()
                : null;

        // ------------------------------------------
        // التحقق من الدور
        // ------------------------------------------

        if (role !== undefined) {

            const allowedRoles = [
                "Admin",
                "Nutritionist",
                "Receptionist",
                "Patient"
            ];

            if (
                !allowedRoles.includes(
                    role
                )
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Invalid role"
                });
            }
        }

        // ------------------------------------------
        // التأكد من البريد عند تغييره
        // ------------------------------------------

        if (
            cleanEmail &&
            cleanEmail !==
                existingUsers[0].email
        ) {

            const [
                emailUsers
            ] = await promiseDb.query(
                `
                SELECT id
                FROM users
                WHERE email = ?
                AND id <> ?
                LIMIT 1
                `,
                [
                    cleanEmail,
                    userId
                ]
            );

            if (
                emailUsers.length > 0
            ) {
                return res.status(409).json({
                    success: false,
                    message:
                        "Email already exists"
                });
            }
        }

        // ------------------------------------------
        // بناء التحديث
        // ------------------------------------------

        const fields = [];
        const values = [];

        if (
            full_name !== undefined
        ) {
            fields.push(
                "full_name = ?"
            );

            values.push(
                cleanName
            );
        }

        if (
            email !== undefined
        ) {
            fields.push(
                "email = ?"
            );

            values.push(
                cleanEmail
            );
        }

        if (
            phone !== undefined
        ) {
            fields.push(
                "phone = ?"
            );

            values.push(
                phone || null
            );
        }

        if (
            gender !== undefined
        ) {
            fields.push(
                "gender = ?"
            );

            values.push(
                gender || null
            );
        }

        if (
            date_of_birth !== undefined
        ) {
            fields.push(
                "date_of_birth = ?"
            );

            values.push(
                date_of_birth || null
            );
        }

        if (
            role !== undefined
        ) {
            fields.push(
                "role = ?"
            );

            values.push(
                role
            );
        }

        if (
            profile_image !== undefined
        ) {
            fields.push(
                "profile_image = ?"
            );

            values.push(
                profile_image || null
            );
        }

        // ------------------------------------------
        // تغيير كلمة المرور اختياري
        // ------------------------------------------

        if (
            password &&
            String(password).trim()
        ) {

            const hashedPassword =
                await bcrypt.hash(
                    password,
                    10
                );

            fields.push(
                "password = ?"
            );

            values.push(
                hashedPassword
            );
        }

        // ------------------------------------------
        // لا يوجد شيء للتحديث
        // ------------------------------------------

        if (fields.length === 0) {
            return res.status(400).json({
                success: false,
                message:
                    "No data to update"
            });
        }

        values.push(userId);

        // ------------------------------------------
        // تنفيذ التحديث
        // ------------------------------------------

        await promiseDb.query(
            `
            UPDATE users
            SET
                ${fields.join(", ")},
                updated_at = CURRENT_TIMESTAMP
            WHERE id = ?
            `,
            values
        );

        // ------------------------------------------
        // جلب البيانات الجديدة
        // ------------------------------------------

        const [
            updatedUsers
        ] = await promiseDb.query(
            `
            SELECT
                id,
                full_name,
                email,
                phone,
                gender,
                date_of_birth,
                role,
                profile_image,
                created_at,
                updated_at
            FROM users
            WHERE id = ?
            LIMIT 1
            `,
            [userId]
        );

        console.log(
            "✅ User updated:",
            userId
        );

        return res.json({
            success: true,
            message:
                "User updated successfully",
            user:
                updatedUsers[0]
        });

    } catch (error) {

        console.error(
            "❌ UPDATE user error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to update user",
            details:
                error.message
        });
    }
});

// ==========================================
// DELETE USER
// ==========================================

app.delete("/api/users/:id", async (req, res) => {

    try {

        const userId =
            Number(req.params.id);

        if (!userId) {
            return res.status(400).json({
                success: false,
                message:
                    "User ID is required"
            });
        }

        const promiseDb =
            db.promise();

        // ------------------------------------------
        // التأكد من وجود المستخدم
        // ------------------------------------------

        const [
            users
        ] = await promiseDb.query(
            `
            SELECT
                id,
                full_name,
                email,
                role
            FROM users
            WHERE id = ?
            LIMIT 1
            `,
            [userId]
        );

        if (
            users.length === 0
        ) {
            return res.status(404).json({
                success: false,
                message:
                    "User not found"
            });
        }

        // ------------------------------------------
        // منع حذف المدير الأساسي
        // ------------------------------------------

        if (userId === 1) {
            return res.status(403).json({
                success: false,
                message:
                    "The main administrator cannot be deleted"
            });
        }

        // ------------------------------------------
        // حذف المستخدم
        // ------------------------------------------

        await promiseDb.query(
            `
            DELETE FROM users
            WHERE id = ?
            `,
            [userId]
        );

        console.log(
            "✅ User deleted:",
            userId
        );

        return res.json({
            success: true,
            message:
                "User deleted successfully"
        });

    } catch (error) {

        console.error(
            "❌ DELETE user error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to delete user",
            details:
                error.message
        });
    }
});

// ==========================================
// Patients Routes
// ==========================================

app.use(
    "/api/patients",
    patientsRoutes
);

// ==========================================
// Payments Routes
// ==========================================
app.use(
    "/api/payments",
    paymentsRoutes
);


// ==========================================
// Visits / Appointments Routes
// ==========================================

app.use(
    "/api/visits",
    visitsRoutes
);

// ==========================================
// Home
// ==========================================

app.get("/", (req, res) => {
    res.send(
        "Nutrition Management System API is Running..."
    );
});

// ==========================================
// Save / Update Diet Plan
// ==========================================

app.post(
    "/api/patients/:id/diet-plan",
    async (req, res) => {

        try {

            const patientId =
                Number(req.params.id);

            const dietPlan =
                req.body;

            // ------------------------------------------
            // التحقق من رقم المريض
            // ------------------------------------------

            if (!patientId) {

                return res.status(400).json({
                    error:
                        "Patient ID is required"
                });
            }

            // ------------------------------------------
            // التحقق من الخطة
            // ------------------------------------------

            if (!dietPlan) {

                return res.status(400).json({
                    error:
                        "Diet plan is required"
                });
            }

            const {
                plan_name,
                status,
                calories,
                notes,
                meals
            } = dietPlan;

            // ------------------------------------------
            // استخدام Promise API
            // ------------------------------------------

            const promiseDb =
                db.promise();

            // ------------------------------------------
            // التأكد هل للمريض خطة موجودة
            // ------------------------------------------

            const [existingPlans] =
                await promiseDb.query(
                    `
                    SELECT id
                    FROM diet_plans
                    WHERE patient_id = ?
                    LIMIT 1
                    `,
                    [patientId]
                );

            // ------------------------------------------
            // تحديث الخطة الحالية
            // ------------------------------------------

            if (
                existingPlans.length > 0
            ) {

                const planId =
                    existingPlans[0].id;

                await promiseDb.query(
                    `
                    UPDATE diet_plans
                    SET
                        plan_name = ?,
                        status = ?,
                        calories = ?,
                        notes = ?,
                        meals = ?,
                        updated_at = CURRENT_TIMESTAMP
                    WHERE id = ?
                    `,
                    [
                        plan_name || null,

                        status ||
                            "active",

                        calories || null,

                        notes || null,

                        JSON.stringify(
                            meals || []
                        ),

                        planId
                    ]
                );

                console.log(
                    "✅ Diet plan updated:",
                    {
                        patientId,
                        planId
                    }
                );

                return res.json({
                    success: true,
                    message:
                        "Diet plan updated successfully",
                    id: planId
                });
            }

            // ------------------------------------------
            // إنشاء خطة جديدة
            // ------------------------------------------

            const [
                result
            ] = await promiseDb.query(
                `
                INSERT INTO diet_plans
                (
                    patient_id,
                    plan_name,
                    status,
                    calories,
                    notes,
                    meals
                )
                VALUES (?, ?, ?, ?, ?, ?)
                `,
                [
                    patientId,

                    plan_name ||
                        null,

                    status ||
                        "active",

                    calories ||
                        null,

                    notes ||
                        null,

                    JSON.stringify(
                        meals || []
                    )
                ]
            );

            console.log(
                "✅ Diet plan created:",
                {
                    patientId,
                    planId:
                        result.insertId
                }
            );

            return res.status(201).json({

                success: true,

                message:
                    "Diet plan created successfully",

                id:
                    result.insertId
            });

        } catch (error) {

            console.error(
                "❌ Save diet plan error:",
                error
            );

            return res.status(500).json({

                error:
                    "Failed to save diet plan",

                details:
                    error.message
            });
        }
    }
);

// ==========================================
// Chat Messages
// ==========================================

// جلب رسائل مريض معين
app.get(
    "/api/chat/:patientId",
    (req, res) => {

        const patientId =
            Number(req.params.patientId);

        if (!patientId) {
            return res.status(400).json({
                error:
                    "Patient ID is required"
            });
        }

        const sql = `
            SELECT
                id,
                patient_id,
                sender_type,
                message,
                created_at,
                is_read
            FROM chat_messages
            WHERE patient_id = ?
            ORDER BY id ASC
        `;

        db.query(
            sql,
            [patientId],
            (err, results) => {

                if (err) {

                    console.error(
                        "GET chat error:",
                        err
                    );

                    return res.status(500).json({
                        error:
                            "Failed to fetch messages",
                        details:
                            err.message
                    });
                }

                // تحويل البيانات للشكل الذي تستخدمه الواجهة
                const messages =
                    results.map(
                        (msg) => ({
                            id: msg.id,

                            sender:
                                msg.sender_type ===
                                "doctor"
                                    ? "doctor"
                                    : "patient",

                            text:
                                msg.message,

                            time:
                                new Date(
                                    msg.created_at
                                ).toLocaleTimeString(
                                    "ar-SA",
                                    {
                                        hour:
                                            "2-digit",
                                        minute:
                                            "2-digit"
                                    }
                                ),

                            created_at:
                                msg.created_at
                        })
                    );

                res.json(
                    messages
                );
            }
        );
    }
);

// ==========================================
// Send Chat Message
// ==========================================

app.post(
    "/api/chat",
    (req, res) => {

        const {
            patient_id,
            sender_type,
            message
        } = req.body;

        if (
            !patient_id ||
            !sender_type ||
            !message ||
            !message.trim()
        ) {

            return res.status(400).json({
                error:
                    "Patient ID, sender type and message are required"
            });
        }

        if (
            ![
                "patient",
                "doctor"
            ].includes(
                sender_type
            )
        ) {

            return res.status(400).json({
                error:
                    "Invalid sender type"
            });
        }

        const sql = `
            INSERT INTO chat_messages
            (
                patient_id,
                sender_type,
                message
            )
            VALUES (?, ?, ?)
        `;

        db.query(
            sql,
            [
                Number(patient_id),
                sender_type,
                message.trim()
            ],
            (err, result) => {

                if (err) {

                    console.error(
                        "POST chat error:",
                        err
                    );

                    return res.status(500).json({
                        error:
                            "Failed to send message",
                        details:
                            err.message
                    });
                }

                res.status(201).json({
                    success: true,
                    message:
                        "Message sent successfully",
                    id:
                        result.insertId
                });
            }
        );
    }
);

// ==========================================
// Admin Dashboard Statistics
// ==========================================

app.get("/api/admin/stats", async (req, res) => {
    try {

        const promiseDb = db.promise();

        // ------------------------------------------
        // إجمالي المستخدمين
        // ------------------------------------------

        const [userCount] =
            await promiseDb.query(
                `
                SELECT COUNT(*) AS total
                FROM users
                `
            );

        // ------------------------------------------
        // إجمالي الموظفين
        // ------------------------------------------

        const [staffCount] =
            await promiseDb.query(
                `
                SELECT COUNT(*) AS total
                FROM users
                WHERE role IN (
                    'Admin',
                    'Nutritionist',
                    'Receptionist'
                )
                `
            );

        // ------------------------------------------
        // إجمالي المرضى
        // ------------------------------------------

        const [patientCount] =
            await promiseDb.query(
                `
                SELECT COUNT(*) AS total
                FROM patients
                `
            );

        // ------------------------------------------
        // الخطط الغذائية
        // ------------------------------------------

        const [dietPlanCount] =
            await promiseDb.query(
                `
                SELECT COUNT(*) AS total
                FROM diet_plans
                `
            );

        // ------------------------------------------
        // الزيارات / المواعيد
        // ------------------------------------------

        const [visitCount] =
            await promiseDb.query(
                `
                SELECT COUNT(*) AS total
                FROM visits
                `
            );

        // ------------------------------------------
        // توزيع الموظفين حسب الدور
        // ------------------------------------------

        const [roleDistribution] =
            await promiseDb.query(
                `
                SELECT
                    role,
                    COUNT(*) AS total
                FROM users
                WHERE role IN (
                    'Admin',
                    'Nutritionist',
                    'Receptionist'
                )
                GROUP BY role
                `
            );

        return res.json({
            success: true,

            stats: {
                totalUsers:
                    Number(
                        userCount[0]?.total || 0
                    ),

                totalStaff:
                    Number(
                        staffCount[0]?.total || 0
                    ),

                totalPatients:
                    Number(
                        patientCount[0]?.total || 0
                    ),

                totalDietPlans:
                    Number(
                        dietPlanCount[0]?.total || 0
                    ),

                totalVisits:
                    Number(
                        visitCount[0]?.total || 0
                    ),

                roleDistribution:
                    roleDistribution.map(
                        (item) => ({
                            role: item.role,
                            total:
                                Number(
                                    item.total
                                )
                        })
                    )
            }
        });

    } catch (error) {

        console.error(
            "❌ Admin stats error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to load admin statistics",
            details:
                error.message
        });
    }
});

// ==========================================
// Start Server
// ==========================================

const PORT = 5000;

app.listen(
    PORT,
    () => {

        console.log(
            `Server is running on port ${PORT}`
        );

    }
);
