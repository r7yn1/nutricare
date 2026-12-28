import React, { useEffect, useState } from "react";

import {
  Users,
  UserPlus,
  Shield,
  Trash2,
  Edit3,
  CheckCircle,
  Search,
  X,
  Mail,
  Phone,
  User,
  Lock,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import { useApp } from "../context/AppContext";

export const StaffUserManagement = () => {
  const { lang } = useApp();

  // ==========================================
  // Users
  // ==========================================

  const [staffMembers, setStaffMembers] =
    useState([]);

  // ==========================================
  // Loading
  // ==========================================

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  // ==========================================
  // Error / Success
  // ==========================================

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  // ==========================================
  // Search
  // ==========================================

  const [searchTerm, setSearchTerm] =
    useState("");

  // ==========================================
  // Modal
  // ==========================================

  const [showModal, setShowModal] =
    useState(false);

  const [editingUser, setEditingUser] =
    useState(null);

  // ==========================================
  // Form
  // ==========================================

  const emptyForm = {
    full_name: "",
    email: "",
    password: "",
    phone: "",
    gender: "",
    date_of_birth: "",
    role: "Nutritionist",
  };

  const [formData, setFormData] =
    useState(emptyForm);

  // ==========================================
  // Fetch Users
  // ==========================================

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:5000/api/users"
      );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            data.error ||
            "Failed to fetch users"
        );
      }

      setStaffMembers(
        Array.isArray(data.users)
          ? data.users
          : []
      );

    } catch (error) {
      console.error(
        "❌ Fetch users error:",
        error
      );

      setError(
        lang === "ar"
          ? "تعذر تحميل المستخدمين من قاعدة البيانات"
          : "Failed to load users from database"
      );

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // Initial Load
  // ==========================================

  useEffect(() => {
    fetchUsers();
  }, []);

  // ==========================================
  // Clear Messages
  // ==========================================

  const clearMessages = () => {
    setError("");
    setSuccess("");
  };

  // ==========================================
  // Open Add Modal
  // ==========================================

  const openAddModal = () => {
    clearMessages();

    setEditingUser(null);

    setFormData({
      ...emptyForm,
    });

    setShowModal(true);
  };

  // ==========================================
  // Open Edit Modal
  // ==========================================

  const openEditModal = (user) => {
    clearMessages();

    setEditingUser(user);

    setFormData({
      full_name:
        user.full_name || "",

      email:
        user.email || "",

      password: "",

      phone:
        user.phone || "",

      gender:
        user.gender || "",

      date_of_birth:
        user.date_of_birth
          ? String(user.date_of_birth).split("T")[0]
          : "",

      role:
        user.role || "Nutritionist",
    });

    setShowModal(true);
  };

  // ==========================================
  // Close Modal
  // ==========================================

  const closeModal = () => {
    if (saving) {
      return;
    }

    setShowModal(false);

    setEditingUser(null);

    setFormData({
      ...emptyForm,
    });
  };

  // ==========================================
  // Handle Form Change
  // ==========================================

  const handleChange = (e) => {
    const {
      name,
      value,
    } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ==========================================
  // Save User
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    clearMessages();

    // ------------------------------------------
    // Validation
    // ------------------------------------------

    if (
      !formData.full_name.trim() ||
      !formData.email.trim() ||
      !formData.role
    ) {
      setError(
        lang === "ar"
          ? "يرجى تعبئة الاسم والبريد الإلكتروني والدور"
          : "Please fill in name, email and role"
      );

      return;
    }

    // كلمة المرور مطلوبة عند الإضافة فقط
    if (
      !editingUser &&
      !formData.password.trim()
    ) {
      setError(
        lang === "ar"
          ? "كلمة المرور مطلوبة عند إضافة مستخدم جديد"
          : "Password is required when adding a new user"
      );

      return;
    }

    setSaving(true);

    try {
      const isEditing =
        Boolean(editingUser);

      const url = isEditing
        ? `http://localhost:5000/api/users/${editingUser.id}`
        : "http://localhost:5000/api/users";

      const method = isEditing
        ? "PUT"
        : "POST";

      const body = {
        full_name:
          formData.full_name.trim(),

        email:
          formData.email
            .trim()
            .toLowerCase(),

        phone:
          formData.phone.trim() || null,

        gender:
          formData.gender || null,

        date_of_birth:
          formData.date_of_birth || null,

        role:
          formData.role,

      };

      // كلمة المرور
      if (
        formData.password.trim()
      ) {
        body.password =
          formData.password.trim();
      }

      const response =
        await fetch(url, {
          method,

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(body),
        });

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            data.error ||
            "Failed to save user"
        );
      }

      // ------------------------------------------
      // Success
      // ------------------------------------------

      setSuccess(
        isEditing
          ? lang === "ar"
            ? "تم تحديث المستخدم بنجاح"
            : "User updated successfully"
          : lang === "ar"
          ? "تم إضافة المستخدم بنجاح"
          : "User added successfully"
      );

      closeModal();

      await fetchUsers();

    } catch (error) {
      console.error(
        "❌ Save user error:",
        error
      );

      setError(
        error.message ||
          (lang === "ar"
            ? "حدث خطأ أثناء حفظ المستخدم"
            : "An error occurred while saving the user")
      );

    } finally {
      setSaving(false);
    }
  };

  // ==========================================
  // Delete User
  // ==========================================

  const handleDelete = async (user) => {
    clearMessages();

    // ------------------------------------------
    // منع حذف المدير الأساسي
    // ------------------------------------------

    if (Number(user.id) === 1) {
      setError(
        lang === "ar"
          ? "لا يمكن حذف المدير الأساسي للنظام"
          : "The main administrator cannot be deleted"
      );

      return;
    }

    const confirmed =
      window.confirm(
        lang === "ar"
          ? `هل أنت متأكد من حذف المستخدم "${user.full_name}"؟`
          : `Are you sure you want to delete "${user.full_name}"?`
      );

    if (!confirmed) {
      return;
    }

    try {
      setLoading(true);

      const response =
        await fetch(
          `http://localhost:5000/api/users/${user.id}`,
          {
            method: "DELETE",
          }
        );

      const data =
        await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            data.error ||
            "Failed to delete user"
        );
      }

      setSuccess(
        lang === "ar"
          ? "تم حذف المستخدم بنجاح"
          : "User deleted successfully"
      );

      await fetchUsers();

    } catch (error) {
      console.error(
        "❌ Delete user error:",
        error
      );

      setError(
        error.message ||
          (lang === "ar"
            ? "حدث خطأ أثناء حذف المستخدم"
            : "An error occurred while deleting the user")
      );

    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // Role Label
  // ==========================================

  const getRoleLabel = (role) => {
    switch (role) {
      case "Admin":
        return lang === "ar"
          ? "مدير النظام"
          : "Administrator";

      case "Nutritionist":
        return lang === "ar"
          ? "أخصائي التغذية"
          : "Nutritionist";

      case "Receptionist":
        return lang === "ar"
          ? "موظف الاستقبال"
          : "Receptionist";

      case "Patient":
        return lang === "ar"
          ? "مريض"
          : "Patient";

      default:
        return role || "-";
    }
  };

  // ==========================================
  // Role Badge
  // ==========================================

  const getRoleClass = (role) => {
    switch (role) {
      case "Admin":
        return "bg-purple-100 text-purple-700";

      case "Nutritionist":
        return "bg-emerald-100 text-emerald-700";

      case "Receptionist":
        return "bg-blue-100 text-blue-700";

      case "Patient":
        return "bg-slate-100 text-slate-700";

      default:
        return "bg-slate-100 text-slate-700";
    }
  };

  // ==========================================
  // Filter Users
  // ==========================================

  const filteredUsers =
    staffMembers.filter((user) => {

      const term =
        searchTerm
          .trim()
          .toLowerCase();

      if (!term) {
        return true;
      }

      return (
        String(
          user.full_name || ""
        )
          .toLowerCase()
          .includes(term) ||

        String(
          user.email || ""
        )
          .toLowerCase()
          .includes(term) ||

        String(
          user.role || ""
        )
          .toLowerCase()
          .includes(term) ||

        getRoleLabel(
          user.role
        )
          .toLowerCase()
          .includes(term)
      );
    });

  // ==========================================
  // Render
  // ==========================================

  return (
    <div
      className="
        max-w-7xl
        mx-auto
        px-4
        sm:px-6
        py-8
        space-y-6
      "
    >

      {/* ======================================
          Header
      ======================================= */}

      <div
        className="
          bg-white
          dark:bg-slate-800
          rounded-3xl
          p-6
          border
          border-slate-100
          dark:border-slate-700
          shadow-xl
        "
      >
        <div
          className="
            flex
            flex-col
            lg:flex-row
            lg:items-center
            lg:justify-between
            gap-5
          "
        >
          <div>

            <span
              className="
                inline-flex
                items-center
                gap-2
                text-xs
                font-bold
                text-emerald-600
                bg-emerald-50
                px-3
                py-1.5
                rounded-full
              "
            >
              <Shield className="w-4 h-4" />

              {lang === "ar"
                ? "إدارة المستخدمين والصلاحيات"
                : "User & Permission Management"}
            </span>

            <h1
              className="
                text-2xl
                sm:text-3xl
                font-extrabold
                text-slate-900
                dark:text-white
                mt-3
              "
            >
              {lang === "ar"
                ? "فريق عمل العيادة والصلاحيات"
                : "Staff Roster & Access Controls"}
            </h1>

            <p
              className="
                text-sm
                text-slate-500
                dark:text-slate-400
                mt-2
              "
            >
              {lang === "ar"
                ? "إدارة حسابات المستخدمين والأدوار والصلاحيات"
                : "Manage user accounts, roles and permissions"}
            </p>

          </div>

          <div className="flex gap-2">

            <button
              type="button"
              onClick={fetchUsers}
              disabled={loading}
              className="
                inline-flex
                items-center
                justify-center
                gap-2
                px-4
                py-3
                rounded-xl
                bg-slate-100
                dark:bg-slate-700
                text-slate-700
                dark:text-slate-200
                font-bold
                text-sm
                hover:bg-slate-200
                dark:hover:bg-slate-600
                transition
                disabled:opacity-50
              "
            >
              <RefreshCw
                className={`
                  w-4 h-4
                  ${loading ? "animate-spin" : ""}
                `}
              />

              {lang === "ar"
                ? "تحديث"
                : "Refresh"}
            </button>

            <button
              type="button"
              onClick={openAddModal}
              className="
                inline-flex
                items-center
                justify-center
                gap-2
                px-5
                py-3
                rounded-xl
                bg-emerald-500
                hover:bg-emerald-600
                text-white
                font-bold
                text-sm
                shadow-lg
                transition
              "
            >
              <UserPlus className="w-4 h-4" />

              {lang === "ar"
                ? "إضافة مستخدم"
                : "Add User"}
            </button>

          </div>
        </div>
      </div>

      {/* ======================================
          Messages
      ======================================= */}

      {error && (
        <div
          className="
            flex
            items-center
            gap-3
            p-4
            rounded-2xl
            bg-red-50
            border
            border-red-200
            text-red-700
            font-bold
            text-sm
          "
        >
          <AlertCircle className="w-5 h-5 shrink-0" />

          <span>
            {error}
          </span>
        </div>
      )}

      {success && (
        <div
          className="
            flex
            items-center
            gap-3
            p-4
            rounded-2xl
            bg-emerald-50
            border
            border-emerald-200
            text-emerald-700
            font-bold
            text-sm
          "
        >
          <CheckCircle className="w-5 h-5 shrink-0" />

          <span>
            {success}
          </span>
        </div>
      )}

      {/* ======================================
          Search
      ======================================= */}

      <div
        className="
          bg-white
          dark:bg-slate-800
          rounded-2xl
          border
          border-slate-100
          dark:border-slate-700
          p-4
          shadow-sm
        "
      >
        <div className="relative">

          <Search
            className="
              absolute
              right-3
              top-1/2
              -translate-y-1/2
              w-5
              h-5
              text-slate-400
            "
          />

          <input
            type="text"
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(
                e.target.value
              )
            }
            placeholder={
              lang === "ar"
                ? "ابحث بالاسم أو البريد أو الدور..."
                : "Search by name, email or role..."
            }
            dir={
              lang === "ar"
                ? "rtl"
                : "ltr"
            }
            className="
              w-full
              px-4
              py-3
              pr-11
              rounded-xl
              border
              border-slate-200
              dark:border-slate-600
              bg-slate-50
              dark:bg-slate-700
              text-slate-900
              dark:text-white
              outline-none
              focus:ring-2
              focus:ring-emerald-500
            "
          />

        </div>
      </div>

      {/* ======================================
          Users Table
      ======================================= */}

      <div
        className="
          bg-white
          dark:bg-slate-800
          rounded-3xl
          border
          border-slate-100
          dark:border-slate-700
          shadow-xl
          overflow-hidden
        "
      >
        {loading ? (

          <div
            className="
              flex
              flex-col
              items-center
              justify-center
              py-20
              text-slate-500
            "
          >
            <RefreshCw className="w-8 h-8 animate-spin text-emerald-500 mb-4" />

            <p className="font-bold">
              {lang === "ar"
                ? "جاري تحميل المستخدمين..."
                : "Loading users..."}
            </p>
          </div>

        ) : filteredUsers.length === 0 ? (

          <div
            className="
              flex
              flex-col
              items-center
              justify-center
              py-20
              text-center
            "
          >
            <Users className="w-12 h-12 text-slate-300 mb-4" />

            <h3
              className="
                font-extrabold
                text-slate-700
                dark:text-slate-200
              "
            >
              {lang === "ar"
                ? "لا يوجد مستخدمون"
                : "No users found"}
            </h3>

            <p
              className="
                text-sm
                text-slate-400
                mt-2
              "
            >
              {searchTerm
                ? lang === "ar"
                  ? "لا توجد نتائج مطابقة للبحث"
                  : "No matching search results"
                : lang === "ar"
                ? "لم يتم العثور على مستخدمين"
                : "No users were found"}
            </p>
          </div>

        ) : (

          <div className="overflow-x-auto">

            <table
              className="
                w-full
                text-right
                text-sm
              "
            >
              <thead>
                <tr
                  className="
                    border-b
                    border-slate-200
                    dark:border-slate-700
                    bg-slate-50
                    dark:bg-slate-900/40
                    text-slate-500
                    dark:text-slate-400
                    font-bold
                  "
                >
                  <th className="p-4 whitespace-nowrap">
                    {lang === "ar"
                      ? "المستخدم"
                      : "User"}
                  </th>

                  <th className="p-4 whitespace-nowrap">
                    {lang === "ar"
                      ? "البريد الإلكتروني"
                      : "Email"}
                  </th>

                  <th className="p-4 whitespace-nowrap">
                    {lang === "ar"
                      ? "رقم الهاتف"
                      : "Phone"}
                  </th>

                  <th className="p-4 whitespace-nowrap">
                    {lang === "ar"
                      ? "الدور"
                      : "Role"}
                  </th>

                  <th className="p-4 whitespace-nowrap">
                    {lang === "ar"
                      ? "الإجراءات"
                      : "Actions"}
                  </th>
                </tr>
              </thead>

              <tbody
                className="
                  divide-y
                  divide-slate-100
                  dark:divide-slate-700
                "
              >
                {filteredUsers.map(
                  (user) => (
                    <tr
                      key={user.id}
                      className="
                        hover:bg-slate-50
                        dark:hover:bg-slate-700/40
                        transition
                      "
                    >

                      {/* User */}

                      <td className="p-4">
                        <div className="flex items-center gap-3">

                          <div
                            className="
                              w-11
                              h-11
                              rounded-xl
                              bg-emerald-50
                              dark:bg-emerald-900/30
                              text-emerald-600
                              flex
                              items-center
                              justify-center
                              font-extrabold
                            "
                          >
                            {user.full_name
                              ?.charAt(0)
                              ?.toUpperCase() ||
                              "U"}
                          </div>

                          <div>
                            <p
                              className="
                                font-extrabold
                                text-slate-900
                                dark:text-white
                              "
                            >
                              {user.full_name}
                            </p>

                            <p
                              className="
                                text-xs
                                text-slate-400
                                mt-1
                              "
                            >
                              ID: {user.id}
                            </p>
                          </div>

                        </div>
                      </td>

                      {/* Email */}

                      <td
                        className="
                          p-4
                          font-mono
                          text-xs
                          text-slate-600
                          dark:text-slate-300
                        "
                      >
                        {user.email}
                      </td>

                      {/* Phone */}

                      <td
                        className="
                          p-4
                          text-slate-600
                          dark:text-slate-300
                        "
                      >
                        {user.phone || "-"}
                      </td>

                      {/* Role */}

                      <td className="p-4">
                        <span
                          className={`
                            inline-flex
                            items-center
                            gap-1.5
                            px-3
                            py-1.5
                            rounded-full
                            text-xs
                            font-extrabold
                            ${getRoleClass(
                              user.role
                            )}
                          `}
                        >
                          {user.role ===
                            "Admin" && (
                            <Shield className="w-3.5 h-3.5" />
                          )}

                          {getRoleLabel(
                            user.role
                          )}
                        </span>
                      </td>

                      {/* Actions */}

                      <td className="p-4">

                        <div
                          className="
                            flex
                            items-center
                            gap-2
                          "
                        >

                          <button
                            type="button"
                            onClick={() =>
                              openEditModal(
                                user
                              )
                            }
                            className="
                              p-2.5
                              rounded-xl
                              bg-blue-50
                              text-blue-600
                              hover:bg-blue-100
                              transition
                            "
                            title={
                              lang === "ar"
                                ? "تعديل"
                                : "Edit"
                            }
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleDelete(
                                user
                              )
                            }
                            disabled={
                              Number(
                                user.id
                              ) === 1
                            }
                            className="
                              p-2.5
                              rounded-xl
                              bg-red-50
                              text-red-600
                              hover:bg-red-100
                              transition
                              disabled:opacity-30
                              disabled:cursor-not-allowed
                            "
                            title={
                              Number(
                                user.id
                              ) === 1
                                ? lang === "ar"
                                  ? "لا يمكن حذف المدير الأساسي"
                                  : "Main administrator cannot be deleted"
                                : lang === "ar"
                                ? "حذف"
                                : "Delete"
                            }
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                        </div>

                      </td>

                    </tr>
                  )
                )}
              </tbody>
            </table>

          </div>
        )}
      </div>

      {/* ======================================
          Add/Edit Modal
      ======================================= */}

      {showModal && (
        <div
          className="
            fixed
            inset-0
            z-50
            bg-black/50
            backdrop-blur-sm
            flex
            items-center
            justify-center
            p-4
          "
        >
          <div
            className="
              w-full
              max-w-2xl
              max-h-[90vh]
              overflow-y-auto
              bg-white
              dark:bg-slate-800
              rounded-3xl
              shadow-2xl
            "
          >

            {/* Modal Header */}

            <div
              className="
                flex
                items-center
                justify-between
                p-6
                border-b
                border-slate-100
                dark:border-slate-700
              "
            >
              <div>
                <h2
                  className="
                    text-xl
                    font-extrabold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {editingUser
                    ? lang === "ar"
                      ? "تعديل المستخدم"
                      : "Edit User"
                    : lang === "ar"
                    ? "إضافة مستخدم جديد"
                    : "Add New User"}
                </h2>

                <p
                  className="
                    text-sm
                    text-slate-500
                    mt-1
                  "
                >
                  {lang === "ar"
                    ? "أدخل بيانات الحساب والصلاحيات"
                    : "Enter account information and role"}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={saving}
                className="
                  p-2
                  rounded-xl
                  bg-slate-100
                  dark:bg-slate-700
                  text-slate-500
                  hover:text-red-500
                  transition
                "
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}

            <form
              onSubmit={handleSubmit}
              className="p-6 space-y-5"
            >

              {/* Full Name */}

              <div>
                <label
                  className="
                    block
                    text-sm
                    font-bold
                    mb-2
                    text-slate-700
                    dark:text-slate-200
                  "
                >
                  {lang === "ar"
                    ? "الاسم الكامل"
                    : "Full Name"}
                </label>

                <div className="relative">

                  <User
                    className="
                      absolute
                      right-3
                      top-3.5
                      w-5
                      h-5
                      text-slate-400
                    "
                  />

                  <input
                    type="text"
                    name="full_name"
                    required
                    value={
                      formData.full_name
                    }
                    onChange={
                      handleChange
                    }
                    dir={
                      lang === "ar"
                        ? "rtl"
                        : "ltr"
                    }
                    placeholder={
                      lang === "ar"
                        ? "أدخل الاسم الكامل"
                        : "Enter full name"
                    }
                    className="
                      w-full
                      px-4
                      py-3
                      pr-11
                      rounded-xl
                      border
                      border-slate-200
                      dark:border-slate-600
                      bg-slate-50
                      dark:bg-slate-700
                      text-slate-900
                      dark:text-white
                      outline-none
                      focus:ring-2
                      focus:ring-emerald-500
                    "
                  />

                </div>
              </div>

              {/* Email */}

              <div>
                <label
                  className="
                    block
                    text-sm
                    font-bold
                    mb-2
                    text-slate-700
                    dark:text-slate-200
                  "
                >
                  {lang === "ar"
                    ? "البريد الإلكتروني"
                    : "Email"}
                </label>

                <div className="relative">

                  <Mail
                    className="
                      absolute
                      right-3
                      top-3.5
                      w-5
                      h-5
                      text-slate-400
                    "
                  />

                  <input
                    type="email"
                    name="email"
                    required
                    value={
                      formData.email
                    }
                    onChange={
                      handleChange
                    }
                    dir="ltr"
                    placeholder="example@nutricare.com"
                    className="
                      w-full
                      px-4
                      py-3
                      pr-11
                      rounded-xl
                      border
                      border-slate-200
                      dark:border-slate-600
                      bg-slate-50
                      dark:bg-slate-700
                      text-slate-900
                      dark:text-white
                      outline-none
                      focus:ring-2
                      focus:ring-emerald-500
                    "
                  />

                </div>
              </div>

              {/* Password */}

              <div>
                <label
                  className="
                    block
                    text-sm
                    font-bold
                    mb-2
                    text-slate-700
                    dark:text-slate-200
                  "
                >
                  {lang === "ar"
                    ? editingUser
                      ? "كلمة المرور الجديدة (اختياري)"
                      : "كلمة المرور"
                    : editingUser
                    ? "New Password (optional)"
                    : "Password"}
                </label>

                <div className="relative">

                  <Lock
                    className="
                      absolute
                      right-3
                      top-3.5
                      w-5
                      h-5
                      text-slate-400
                    "
                  />

                  <input
                    type="password"
                    name="password"
                    required={!editingUser}
                    value={
                      formData.password
                    }
                    onChange={
                      handleChange
                    }
                    dir="ltr"
                    placeholder="••••••••"
                    className="
                      w-full
                      px-4
                      py-3
                      pr-11
                      rounded-xl
                      border
                      border-slate-200
                      dark:border-slate-600
                      bg-slate-50
                      dark:bg-slate-700
                      text-slate-900
                      dark:text-white
                      outline-none
                      focus:ring-2
                      focus:ring-emerald-500
                    "
                  />

                </div>

                {editingUser && (
                  <p
                    className="
                      text-xs
                      text-slate-400
                      mt-2
                    "
                  >
                    {lang === "ar"
                      ? "اترك الحقل فارغًا للاحتفاظ بكلمة المرور الحالية."
                      : "Leave empty to keep the current password."}
                  </p>
                )}
              </div>

              {/* Phone */}

              <div>
                <label
                  className="
                    block
                    text-sm
                    font-bold
                    mb-2
                    text-slate-700
                    dark:text-slate-200
                  "
                >
                  {lang === "ar"
                    ? "رقم الهاتف"
                    : "Phone"}
                </label>

                <div className="relative">

                  <Phone
                    className="
                      absolute
                      right-3
                      top-3.5
                      w-5
                      h-5
                      text-slate-400
                    "
                  />

                  <input
                    type="tel"
                    name="phone"
                    value={
                      formData.phone
                    }
                    onChange={
                      handleChange
                    }
                    dir="ltr"
                    placeholder="+967..."
                    className="
                      w-full
                      px-4
                      py-3
                      pr-11
                      rounded-xl
                      border
                      border-slate-200
                      dark:border-slate-600
                      bg-slate-50
                      dark:bg-slate-700
                      text-slate-900
                      dark:text-white
                      outline-none
                      focus:ring-2
                      focus:ring-emerald-500
                    "
                  />

                </div>
              </div>

              {/* Gender */}

              <div>
                <label
                  className="
                    block
                    text-sm
                    font-bold
                    mb-2
                    text-slate-700
                    dark:text-slate-200
                  "
                >
                  {lang === "ar"
                    ? "الجنس"
                    : "Gender"}
                </label>

                <select
                  name="gender"
                  value={
                    formData.gender
                  }
                  onChange={
                    handleChange
                  }
                  className="
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    border
                    border-slate-200
                    dark:border-slate-600
                    bg-slate-50
                    dark:bg-slate-700
                    text-slate-900
                    dark:text-white
                    outline-none
                    focus:ring-2
                    focus:ring-emerald-500
                  "
                >
                  <option value="">
                    {lang === "ar"
                      ? "اختر الجنس"
                      : "Select gender"}
                  </option>

                  <option value="Male">
                    {lang === "ar"
                      ? "ذكر"
                      : "Male"}
                  </option>

                  <option value="Female">
                    {lang === "ar"
                      ? "أنثى"
                      : "Female"}
                  </option>
                </select>
              </div>

              {/* Date of Birth */}

              <div>
                <label
                  className="
                    block
                    text-sm
                    font-bold
                    mb-2
                    text-slate-700
                    dark:text-slate-200
                  "
                >
                  {lang === "ar"
                    ? "تاريخ الميلاد"
                    : "Date of Birth"}
                </label>

                <input
                  type="date"
                  name="date_of_birth"
                  value={
                    formData.date_of_birth
                  }
                  onChange={
                    handleChange
                  }
                  className="
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    border
                    border-slate-200
                    dark:border-slate-600
                    bg-slate-50
                    dark:bg-slate-700
                    text-slate-900
                    dark:text-white
                    outline-none
                    focus:ring-2
                    focus:ring-emerald-500
                  "
                />
              </div>

              {/* Role */}

              <div>
                <label
                  className="
                    block
                    text-sm
                    font-bold
                    mb-2
                    text-slate-700
                    dark:text-slate-200
                  "
                >
                  {lang === "ar"
                    ? "الدور"
                    : "Role"}
                </label>

                <select
                  name="role"
                  required
                  value={
                    formData.role
                  }
                  onChange={
                    handleChange
                  }
                  className="
                    w-full
                    px-4
                    py-3
                    rounded-xl
                    border
                    border-slate-200
                    dark:border-slate-600
                    bg-slate-50
                    dark:bg-slate-700
                    text-slate-900
                    dark:text-white
                    outline-none
                    focus:ring-2
                    focus:ring-emerald-500
                  "
                >
                  <option value="Admin">
                    {lang === "ar"
                      ? "مدير النظام"
                      : "Administrator"}
                  </option>

                  <option value="Nutritionist">
                    {lang === "ar"
                      ? "أخصائي التغذية"
                      : "Nutritionist"}
                  </option>

                  <option value="Receptionist">
                    {lang === "ar"
                      ? "موظف الاستقبال"
                      : "Receptionist"}
                  </option>

                  <option value="Patient">
                    {lang === "ar"
                      ? "مريض"
                      : "Patient"}
                  </option>
                </select>
              </div>

              {/* Form Actions */}

              <div
                className="
                  flex
                  gap-3
                  pt-3
                "
              >
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={saving}
                  className="
                    flex-1
                    py-3
                    rounded-xl
                    bg-slate-100
                    dark:bg-slate-700
                    text-slate-700
                    dark:text-slate-200
                    font-bold
                    transition
                    disabled:opacity-50
                  "
                >
                  {lang === "ar"
                    ? "إلغاء"
                    : "Cancel"}
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="
                    flex-1
                    py-3
                    rounded-xl
                    bg-emerald-500
                    hover:bg-emerald-600
                    disabled:bg-emerald-300
                    text-white
                    font-bold
                    transition
                    flex
                    items-center
                    justify-center
                    gap-2
                  "
                >
                  {saving ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />

                      {lang === "ar"
                        ? "جاري الحفظ..."
                        : "Saving..."}
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />

                      {editingUser
                        ? lang === "ar"
                          ? "حفظ التعديلات"
                          : "Save Changes"
                        : lang === "ar"
                        ? "إضافة المستخدم"
                        : "Add User"}
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
};