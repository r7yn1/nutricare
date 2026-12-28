const express = require("express");
const router = express.Router();

const db = require("../config/db");

// =====================================================
// CONSTANTS
// =====================================================

const PAYMENT_CURRENCY = "YER";
const MIN_PAYMENT_AMOUNT = 1500;

// =====================================================
// HELPER
// جلب إعدادات الدفع للمريض
// =====================================================

async function getPatientPaymentSettings(patientId) {
const promiseDb = db.promise();

const [rows] = await promiseDb.query(
    `
    SELECT
        patient_id,
        payment_required,
        exemption_reason,
        exempted_by,
        exempted_at,
        updated_at
    FROM patient_payment_settings
    WHERE patient_id = ?
    LIMIT 1
    `,
    [patientId]
);

// إذا لم يوجد سجل للمريض
// فالدفع مطلوب افتراضيًا
if (rows.length === 0) {
    return {
        patient_id: Number(patientId),
        payment_required: 1,
        exemption_reason: null,
        exempted_by: null,
        exempted_at: null,
        updated_at: null
    };
}

return rows[0];


}

// =====================================================
// GET ALL PAYMENTS
// =====================================================

router.get("/", async (req, res) => {
try {
const promiseDb = db.promise();


    const [payments] = await promiseDb.query(`
        SELECT
            p.id,
            p.patient_id,
            p.visit_id,
            p.amount,
            p.currency,
            p.payment_method,
            p.payment_status,
            p.service_type,
            p.transaction_reference,
            p.notes,
            p.payment_date,
            p.created_at,
            p.updated_at,

            pt.name AS patient_name,

            v.visit_date,
            v.visit_time,
            v.doctor_name

        FROM payments p

        LEFT JOIN patients pt
            ON pt.id = p.patient_id

        LEFT JOIN visits v
            ON v.id = p.visit_id

        ORDER BY p.id DESC
    `);

    return res.json({
        success: true,
        currency: PAYMENT_CURRENCY,
        payments
    });

} catch (error) {
    console.error(
        "❌ GET payments error:",
        error
    );

    return res.status(500).json({
        success: false,
        message: "Failed to fetch payments",
        details: error.message
    });
}


});

// =====================================================
// GET PAYMENT SETTINGS FOR ONE PATIENT
// =====================================================

router.get(
"/patient/:patientId/settings",
async (req, res) => {
try {
const patientId =
Number(req.params.patientId);


        if (!patientId) {
            return res.status(400).json({
                success: false,
                message: "Patient ID is required"
            });
        }

        const promiseDb =
            db.promise();

        const [patients] =
            await promiseDb.query(
                `
                SELECT
                    id,
                    name
                FROM patients
                WHERE id = ?
                LIMIT 1
                `,
                [patientId]
            );

        if (patients.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Patient not found"
            });
        }

        const settings =
            await getPatientPaymentSettings(
                patientId
            );

        return res.json({
            success: true,
            currency: PAYMENT_CURRENCY,
            patient: patients[0],
            settings
        });

    } catch (error) {
        console.error(
            "❌ GET patient payment settings error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to fetch patient payment settings",
            details: error.message
        });
    }
}


);

// =====================================================
// GET PAYMENTS FOR ONE PATIENT
// =====================================================

router.get(
"/patient/:patientId",
async (req, res) => {
try {
const patientId =
Number(req.params.patientId);


        if (!patientId) {
            return res.status(400).json({
                success: false,
                message: "Patient ID is required"
            });
        }

        const promiseDb =
            db.promise();

        const [payments] =
            await promiseDb.query(
                `
                SELECT
                    p.id,
                    p.patient_id,
                    p.visit_id,
                    p.amount,
                    p.currency,
                    p.payment_method,
                    p.payment_status,
                    p.service_type,
                    p.transaction_reference,
                    p.notes,
                    p.payment_date,

                    v.visit_date,
                    v.visit_time,
                    v.doctor_name

                FROM payments p

                LEFT JOIN visits v
                    ON v.id = p.visit_id

                WHERE p.patient_id = ?

                ORDER BY p.id DESC
                `,
                [patientId]
            );

        const settings =
            await getPatientPaymentSettings(
                patientId
            );

        return res.json({
            success: true,
            currency: PAYMENT_CURRENCY,
            payments,
            payment_settings: settings
        });

    } catch (error) {
        console.error(
            "❌ GET patient payments error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to fetch patient payments",
            details:
                error.message
        });
    }
}


);

// =====================================================
// ENABLE / DISABLE PAYMENT EXEMPTION
// المدير فقط
// =====================================================

router.put(
"/patient/:patientId/exemption",
async (req, res) => {
try {
const patientId =
Number(req.params.patientId);


        const {
            exempt,
            exemption_reason,
            user_id,
            user_role
        } = req.body;

        if (!patientId) {
            return res.status(400).json({
                success: false,
                message:
                    "Patient ID is required"
            });
        }

        // ==========================================
        // Admin Only
        // ==========================================

        const normalizedRole =
            String(
                user_role || ""
            )
                .trim()
                .toLowerCase();

        if (
            normalizedRole !== "admin"
        ) {
            return res.status(403).json({
                success: false,
                message:
                    "Only administrators can manage payment exemptions"
            });
        }

        const promiseDb =
            db.promise();

        // ==========================================
        // Check Patient
        // ==========================================

        const [patients] =
            await promiseDb.query(
                `
                SELECT
                    id,
                    name
                FROM patients
                WHERE id = ?
                LIMIT 1
                `,
                [patientId]
            );

        if (patients.length === 0) {
            return res.status(404).json({
                success: false,
                message:
                    "Patient not found"
            });
        }

        const isExempt =
            Boolean(exempt);

        // ==========================================
        // Enable Exemption
        // ==========================================

        if (isExempt) {
            const reason =
                String(
                    exemption_reason || ""
                ).trim();

            if (!reason) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Exemption reason is required"
                });
            }

            const adminId =
                user_id
                    ? Number(user_id)
                    : null;

            if (!adminId) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Administrator ID is required"
                });
            }

            // التأكد أن المستخدم Admin
            const [admins] =
                await promiseDb.query(
                    `
                    SELECT
                        id,
                        role
                    FROM users
                    WHERE id = ?
                    AND role = 'Admin'
                    LIMIT 1
                    `,
                    [adminId]
                );

            if (admins.length === 0) {
                return res.status(403).json({
                    success: false,
                    message:
                        "Invalid administrator account"
                });
            }

            await promiseDb.query(
                `
                INSERT INTO patient_payment_settings
                (
                    patient_id,
                    payment_required,
                    exemption_reason,
                    exempted_by,
                    exempted_at
                )
                VALUES
                (
                    ?,
                    0,
                    ?,
                    ?,
                    CURRENT_TIMESTAMP
                )
                ON DUPLICATE KEY UPDATE
                    payment_required = 0,
                    exemption_reason =
                        VALUES(exemption_reason),
                    exempted_by =
                        VALUES(exempted_by),
                    exempted_at =
                        CURRENT_TIMESTAMP
                `,
                [
                    patientId,
                    reason,
                    adminId
                ]
            );

            console.log(
                "✅ Payment exemption enabled:",
                {
                    patientId,
                    adminId,
                    reason
                }
            );

            return res.json({
                success: true,
                message:
                    "Patient payment exemption enabled successfully"
            });
        }

        // ==========================================
        // Disable Exemption
        // ==========================================

        await promiseDb.query(
            `
            INSERT INTO patient_payment_settings
            (
                patient_id,
                payment_required,
                exemption_reason,
                exempted_by,
                exempted_at
            )
            VALUES
            (
                ?,
                1,
                NULL,
                NULL,
                NULL
            )
            ON DUPLICATE KEY UPDATE
                payment_required = 1,
                exemption_reason = NULL,
                exempted_by = NULL,
                exempted_at = NULL
            `,
            [patientId]
        );

        console.log(
            "✅ Payment exemption disabled:",
            patientId
        );

        return res.json({
            success: true,
            message:
                "Patient payment exemption disabled successfully"
        });

    } catch (error) {
        console.error(
            "❌ PAYMENT exemption error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to update payment exemption",
            details:
                error.message
        });
    }
}


);

// =====================================================
// CREATE PAYMENT
// =====================================================

router.post("/", async (req, res) => {
try {
const {
patient_id,
visit_id,
amount,
currency,
payment_method,
payment_status,
service_type,
notes
} = req.body;


    // ---------------------------------------------
    // Basic Validation
    // ---------------------------------------------

    if (!patient_id) {
        return res.status(400).json({
            success: false,
            message:
                "Patient ID is required"
        });
    }

    const numericAmount =
        Number(amount);

    if (
        amount === undefined ||
        amount === null ||
        !Number.isFinite(numericAmount)
    ) {
        return res.status(400).json({
            success: false,
            message:
                "Valid amount is required",
            message_ar:
                "يجب إدخال مبلغ دفع صحيح"
        });
    }

    // ---------------------------------------------
    // Minimum Payment
    // ---------------------------------------------

    if (
        numericAmount <
        MIN_PAYMENT_AMOUNT
    ) {
        return res.status(400).json({
            success: false,
            message:
                `Minimum payment amount is ${MIN_PAYMENT_AMOUNT} ${PAYMENT_CURRENCY}`,
            message_ar:
                `الحد الأدنى لمبلغ الدفع هو ${MIN_PAYMENT_AMOUNT.toLocaleString()} ريال يمني`,
            minimum_amount:
                MIN_PAYMENT_AMOUNT,
            currency:
                PAYMENT_CURRENCY
        });
    }

    // ---------------------------------------------
    // Currency Validation
    // ---------------------------------------------

    const selectedCurrency =
        String(
            currency || PAYMENT_CURRENCY
        )
            .trim()
            .toUpperCase();

    if (
        selectedCurrency !==
        PAYMENT_CURRENCY
    ) {
        return res.status(400).json({
            success: false,
            message:
                "Only Yemeni Riyal (YER) is supported.",
            message_ar:
                "العملة المدعومة هي الريال اليمني فقط.",
            currency:
                PAYMENT_CURRENCY
        });
    }

    // ---------------------------------------------
    // Service Validation
    // ---------------------------------------------

    if (
        !service_type ||
        !String(service_type).trim()
    ) {
        return res.status(400).json({
            success: false,
            message:
                "Service type is required"
        });
    }

    // ---------------------------------------------
    // Payment Method Validation
    // ---------------------------------------------

    const allowedMethods = [
        "Cash",
        "Card",
        "Bank Transfer"
    ];

    const allowedStatuses = [
        "Pending",
        "Paid",
        "Failed",
        "Cancelled"
    ];

    const selectedMethod =
        payment_method || "Cash";

    const selectedStatus =
        payment_status || "Pending";

    if (
        !allowedMethods.includes(
            selectedMethod
        )
    ) {
        return res.status(400).json({
            success: false,
            message:
                "Invalid payment method"
        });
    }

    if (
        !allowedStatuses.includes(
            selectedStatus
        )
    ) {
        return res.status(400).json({
            success: false,
            message:
                "Invalid payment status"
        });
    }

    const promiseDb =
        db.promise();

    // ---------------------------------------------
    // Check Patient
    // ---------------------------------------------

    const [patients] =
        await promiseDb.query(
            `
            SELECT
                id,
                name
            FROM patients
            WHERE id = ?
            LIMIT 1
            `,
            [patient_id]
        );

    if (patients.length === 0) {
        return res.status(404).json({
            success: false,
            message:
                "Patient not found"
        });
    }

    // ---------------------------------------------
    // Check Payment Requirement
    // ---------------------------------------------

    const paymentSettings =
        await getPatientPaymentSettings(
            patient_id
        );

    if (
        Number(
            paymentSettings.payment_required
        ) === 0
    ) {
        return res.status(403).json({
            success: false,
            exempted: true,
            message:
                "This patient is exempt from payment",
            message_ar:
                "هذا المريض معفى من الدفع",
            exemption_reason:
                paymentSettings.exemption_reason
        });
    }

    // ---------------------------------------------
    // Check Visit
    // ---------------------------------------------

    if (visit_id) {
        const [visits] =
            await promiseDb.query(
                `
                SELECT
                    id
                FROM visits
                WHERE id = ?
                AND patient_id = ?
                LIMIT 1
                `,
                [
                    visit_id,
                    patient_id
                ]
            );

        if (visits.length === 0) {
            return res.status(404).json({
                success: false,
                message:
                    "Visit not found for this patient"
            });
        }
    }

    // ---------------------------------------------
    // Generate Transaction Reference
    // ---------------------------------------------

    const transactionReference =
        `PAY-${Date.now()}-${Math.floor(
            100 + Math.random() * 900
        )}`;

    // ---------------------------------------------
    // Insert Payment
    // ---------------------------------------------

    const [result] =
        await promiseDb.query(
            `
            INSERT INTO payments
            (
                patient_id,
                visit_id,
                amount,
                currency,
                payment_method,
                payment_status,
                service_type,
                transaction_reference,
                notes
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
            `,
            [
                Number(patient_id),

                visit_id
                    ? Number(visit_id)
                    : null,

                numericAmount,

                PAYMENT_CURRENCY,

                selectedMethod,

                selectedStatus,

                String(
                    service_type
                ).trim(),

                transactionReference,

                notes
                    ? String(
                        notes
                    ).trim()
                    : null
            ]
        );

    // ---------------------------------------------
    // Fetch Inserted Payment
    // ---------------------------------------------

    const [newPayments] =
        await promiseDb.query(
            `
            SELECT
                p.id,
                p.patient_id,
                p.visit_id,
                p.amount,
                p.currency,
                p.payment_method,
                p.payment_status,
                p.service_type,
                p.transaction_reference,
                p.notes,
                p.payment_date,

                pt.name AS patient_name

            FROM payments p

            LEFT JOIN patients pt
                ON pt.id = p.patient_id

            WHERE p.id = ?

            LIMIT 1
            `,
            [result.insertId]
        );

    console.log(
        "✅ Payment created:",
        {
            id: result.insertId,
            amount: numericAmount,
            currency: PAYMENT_CURRENCY,
            method: selectedMethod
        }
    );

    return res.status(201).json({
        success: true,
        message:
            "Payment created successfully",
        currency:
            PAYMENT_CURRENCY,
        payment:
            newPayments[0]
    });

} catch (error) {
    console.error(
        "❌ CREATE payment error:",
        error
    );

    return res.status(500).json({
        success: false,
        message:
            "Failed to create payment",
        details:
            error.message
    });
}


});

// =====================================================
// UPDATE PAYMENT STATUS
// =====================================================

router.put(
"/:id/status",
async (req, res) => {
try {
const paymentId =
Number(req.params.id);


const {
            payment_status
        } = req.body;

        if (!paymentId) {
            return res.status(400).json({
                success: false,
                message:
                    "Payment ID is required"
            });
        }

        const allowedStatuses = [
            "Pending",
            "Paid",
            "Failed",
            "Cancelled"
        ];

        if (
            !allowedStatuses.includes(
                payment_status
            )
        ) {
            return res.status(400).json({
                success: false,
                message:
                    "Invalid payment status"
            });
        }

        const promiseDb =
            db.promise();

        const [result] =
            await promiseDb.query(
                `
                UPDATE payments
                SET
                    payment_status = ?,
                    updated_at =
                        CURRENT_TIMESTAMP
                WHERE id = ?
                `,
                [
                    payment_status,
                    paymentId
                ]
            );

        if (
            result.affectedRows === 0
        ) {
            return res.status(404).json({
                success: false,
                message:
                    "Payment not found"
            });
        }

        return res.json({
            success: true,
            message:
                "Payment status updated successfully"
        });

    } catch (error) {
        console.error(
            "❌ UPDATE payment status error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to update payment status",
            details:
                error.message
        });
    }
}


);

// =====================================================
// DELETE PAYMENT
// =====================================================

router.delete(
"/:id",
async (req, res) => {
try {
const paymentId =
Number(req.params.id);


        if (!paymentId) {
            return res.status(400).json({
                success: false,
                message:
                    "Payment ID is required"
            });
        }

        const promiseDb =
            db.promise();

        const [result] =
            await promiseDb.query(
                `
                DELETE FROM payments
                WHERE id = ?
                `,
                [paymentId]
            );

        if (
            result.affectedRows === 0
        ) {
            return res.status(404).json({
                success: false,
                message:
                    "Payment not found"
            });
        }

        return res.json({
            success: true,
            message:
                "Payment deleted successfully"
        });

    } catch (error) {
        console.error(
            "❌ DELETE payment error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to delete payment",
            details:
                error.message
        });
    }
}


);

// =====================================================
// PAYMENT STATISTICS
// =====================================================

router.get(
"/stats/summary",
async (req, res) => {
try {
const promiseDb =
db.promise();


        const [
            totalPayments
        ] = await promiseDb.query(
            `
            SELECT
                COUNT(*) AS total
            FROM payments
            `
        );

        const [
            paidPayments
        ] = await promiseDb.query(
            `
            SELECT
                COUNT(*) AS total
            FROM payments
            WHERE payment_status = 'Paid'
            `
        );

        const [
            pendingPayments
        ] = await promiseDb.query(
            `
            SELECT
                COUNT(*) AS total
            FROM payments
            WHERE payment_status = 'Pending'
            `
        );

        const [
            failedPayments
        ] = await promiseDb.query(
            `
            SELECT
                COUNT(*) AS total
            FROM payments
            WHERE payment_status = 'Failed'
            `
        );

        const [
            revenue
        ] = await promiseDb.query(
            `
            SELECT
                COALESCE(
                    SUM(amount),
                    0
                ) AS total
            FROM payments
            WHERE payment_status = 'Paid'
            `
        );

        return res.json({
            success: true,
            currency:
                PAYMENT_CURRENCY,

            min_payment_amount:
                MIN_PAYMENT_AMOUNT,

            stats: {
                totalPayments:
                    Number(
                        totalPayments[0]
                            ?.total || 0
                    ),

                paidPayments:
                    Number(
                        paidPayments[0]
                            ?.total || 0
                    ),

                pendingPayments:
                    Number(
                        pendingPayments[0]
                            ?.total || 0
                    ),

                failedPayments:
                    Number(
                        failedPayments[0]
                            ?.total || 0
                    ),

                revenue:
                    Number(
                        revenue[0]
                            ?.total || 0
                    )
            }
        });

    } catch (error) {
        console.error(
            "❌ Payment stats error:",
            error
        );

        return res.status(500).json({
            success: false,
            message:
                "Failed to load payment statistics",
            details:
                error.message
        });
    }
}


);

module.exports = router;
