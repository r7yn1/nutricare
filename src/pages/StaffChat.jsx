import React, {
  useEffect,
  useState,
} from "react";

import { useApp } from "../context/AppContext";

import {
  Send,
  Stethoscope,
  User,
  MessageCircle,
  Search,
} from "lucide-react";

export const StaffChat = () => {

  const {
    lang,
    patients = [],
  } = useApp();

  const [
    selectedPatient,
    setSelectedPatient,
  ] = useState(null);

  const [
    inputText,
    setInputText,
  ] = useState("");

  const [
    messages,
    setMessages,
  ] = useState([]);

  const [
    loading,
    setLoading,
  ] = useState(false);

  // ==========================================
  // جلب رسائل المريض
  // ==========================================

  const fetchMessages = async () => {

    if (!selectedPatient?.id) {
      return;
    }

    try {

      const response =
        await fetch(
          `http://localhost:5000/api/chat/${selectedPatient.id}`
        );

      if (!response.ok) {
        throw new Error(
          "Failed to fetch messages"
        );
      }

      const data =
        await response.json();

      setMessages(data);

    } catch (error) {

      console.error(
        "Fetch staff chat error:",
        error
      );

    }
  };

  // ==========================================
  // تحميل الرسائل وتحديثها
  // ==========================================

  useEffect(() => {

    if (!selectedPatient?.id) {
      setMessages([]);
      return;
    }

    fetchMessages();

    const interval =
      setInterval(() => {
        fetchMessages();
      }, 3000);

    return () =>
      clearInterval(interval);

  }, [selectedPatient]);

  // ==========================================
  // إرسال رسالة الطبيب
  // ==========================================

  const handleSend = async (e) => {

    e.preventDefault();

    if (
      !inputText.trim() ||
      !selectedPatient?.id ||
      loading
    ) {
      return;
    }

    const text =
      inputText.trim();

    setLoading(true);

    try {

      const response =
        await fetch(
          "http://localhost:5000/api/chat",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              patient_id:
                Number(
                  selectedPatient.id
                ),

              sender_type:
                "doctor",

              message:
                text,
            }),
          }
        );

      const data =
        await response.json();

      if (!response.ok) {

        throw new Error(
          data.error ||
            "Failed to send message"
        );
      }

      setInputText("");

      await fetchMessages();

    } catch (error) {

      console.error(
        "Send doctor message error:",
        error
      );

    } finally {

      setLoading(false);

    }
  };

  return (

    <div className="max-w-6xl mx-auto px-4 py-8">

      <div
        className="
          bg-white
          dark:bg-slate-800
          rounded-3xl
          shadow-xl
          border
          border-slate-100
          dark:border-slate-700
          overflow-hidden
          flex
          h-[75vh]
        "
      >

        {/* Sidebar */}

        <aside
          className="
            w-full
            md:w-80
            border-l
            border-slate-200
            dark:border-slate-700
            bg-slate-50
            dark:bg-slate-900/40
          "
        >

          <div
            className="
              p-5
              border-b
              border-slate-200
              dark:border-slate-700
            "
          >

            <div className="flex items-center gap-3 mb-4">

              <div
                className="
                  w-10
                  h-10
                  rounded-xl
                  bg-emerald-100
                  dark:bg-emerald-900/30
                  text-emerald-600
                  dark:text-emerald-400
                  flex
                  items-center
                  justify-center
                "
              >
                <MessageCircle className="w-5 h-5" />
              </div>

              <div>

                <h2
                  className="
                    font-extrabold
                    text-slate-900
                    dark:text-white
                  "
                >
                  {lang === "ar"
                    ? "محادثات المرضى"
                    : "Patient Chats"}
                </h2>

                <p
                  className="
                    text-xs
                    text-slate-500
                    dark:text-slate-400
                  "
                >
                  {lang === "ar"
                    ? "اختر مريضًا لبدء المحادثة"
                    : "Select a patient"}
                </p>

              </div>

            </div>

            <div className="relative">

              <Search
                className="
                  absolute
                  right-3
                  top-1/2
                  -translate-y-1/2
                  w-4
                  h-4
                  text-slate-400
                "
              />

              <input
                type="text"
                placeholder={
                  lang === "ar"
                    ? "البحث عن مريض..."
                    : "Search patient..."
                }
                className="
                  w-full
                  pr-10
                  pl-3
                  py-2.5
                  rounded-xl
                  bg-white
                  dark:bg-slate-800
                  border
                  border-slate-200
                  dark:border-slate-700
                  text-sm
                  text-slate-900
                  dark:text-white
                  placeholder-slate-400
                  focus:outline-none
                  focus:ring-2
                  focus:ring-emerald-500
                "
              />

            </div>

          </div>

          {/* Patients */}

          <div
            className="
              overflow-y-auto
              h-[calc(75vh-145px)]
            "
          >

            {patients.length === 0 ? (

              <div
                className="
                  p-6
                  text-center
                  text-sm
                  text-slate-400
                  dark:text-slate-500
                "
              >
                {lang === "ar"
                  ? "لا يوجد مرضى حاليًا"
                  : "No patients available"}
              </div>

            ) : (

              patients.map((patient) => (

                <button
                  key={patient.id}
                  onClick={() =>
                    setSelectedPatient(
                      patient
                    )
                  }
                  className={`
                    w-full
                    p-4
                    text-right
                    border-b
                    border-slate-100
                    dark:border-slate-700
                    transition
                    ${
                      selectedPatient?.id ===
                      patient.id
                        ? "bg-emerald-50 dark:bg-emerald-900/20"
                        : "hover:bg-slate-100 dark:hover:bg-slate-800"
                    }
                  `}
                >

                  <div className="flex items-center gap-3">

                    <div
                      className="
                        w-10
                        h-10
                        rounded-full
                        bg-emerald-100
                        dark:bg-emerald-900/30
                        text-emerald-600
                        dark:text-emerald-400
                        flex
                        items-center
                        justify-center
                      "
                    >
                      <User className="w-5 h-5" />
                    </div>

                    <div className="min-w-0">

                      <h4
                        className="
                          font-bold
                          text-sm
                          text-slate-900
                          dark:text-white
                          truncate
                        "
                      >
                        {patient.name}
                      </h4>

                      <p
                        className="
                          text-[11px]
                          text-slate-500
                          dark:text-slate-400
                        "
                      >
                        {patient.phone ||
                          patient.email ||
                          ""}
                      </p>

                    </div>

                  </div>

                </button>

              ))

            )}

          </div>

        </aside>

        {/* Chat */}

        <section className="flex-1 flex flex-col">

          {!selectedPatient ? (

            <div
              className="
                flex-1
                flex
                flex-col
                items-center
                justify-center
                text-center
                p-8
              "
            >

              <div
                className="
                  w-20
                  h-20
                  rounded-3xl
                  bg-emerald-50
                  dark:bg-emerald-900/20
                  text-emerald-500
                  flex
                  items-center
                  justify-center
                  mb-5
                "
              >
                <Stethoscope className="w-10 h-10" />
              </div>

              <h3
                className="
                  text-xl
                  font-extrabold
                  text-slate-800
                  dark:text-white
                  mb-2
                "
              >
                {lang === "ar"
                  ? "اختر مريضًا من القائمة"
                  : "Select a patient"}
              </h3>

            </div>

          ) : (

            <>

              {/* Header */}

              <div
                className="
                  p-5
                  border-b
                  border-slate-200
                  dark:border-slate-700
                  flex
                  items-center
                  gap-3
                "
              >

                <div
                  className="
                    w-11
                    h-11
                    rounded-full
                    bg-emerald-500
                    text-white
                    flex
                    items-center
                    justify-center
                  "
                >
                  <User className="w-6 h-6" />
                </div>

                <div>

                  <h3
                    className="
                      font-extrabold
                      text-slate-900
                      dark:text-white
                    "
                  >
                    {selectedPatient.name}
                  </h3>

                  <p className="text-[11px] text-emerald-500">
                    {lang === "ar"
                      ? "محادثة مع المريض"
                      : "Patient conversation"}
                  </p>

                </div>

              </div>

              {/* Messages */}

              <div
                className="
                  flex-1
                  overflow-y-auto
                  p-6
                  space-y-4
                  bg-slate-50/50
                  dark:bg-slate-900/50
                "
              >

                {messages.length === 0 ? (

                  <div
                    className="
                      h-full
                      flex
                      items-center
                      justify-center
                      text-sm
                      text-slate-400
                      dark:text-slate-500
                    "
                  >
                    {lang === "ar"
                      ? "لا توجد رسائل بعد"
                      : "No messages yet"}
                  </div>

                ) : (

                  messages.map((msg) => (

                    <div
                      key={msg.id}
                      className={`
                        flex
                        ${
                          msg.sender === "doctor"
                            ? "justify-start"
                            : "justify-end"
                        }
                      `}
                    >

                      <div
                        className={`
                          max-w-md
                          px-4
                          py-3
                          rounded-2xl
                          ${
                            msg.sender ===
                            "doctor"
                              ? "bg-emerald-500 text-white rounded-br-none"
                              : "bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-700 rounded-bl-none"
                          }
                        `}
                      >

                        <p className="text-sm leading-relaxed">
                          {msg.text}
                        </p>

                        <p
                          className={`
                            text-[9px]
                            mt-1
                            ${
                              msg.sender ===
                              "doctor"
                                ? "text-emerald-100"
                                : "text-slate-400"
                            }
                          `}
                        >
                          {msg.time}
                        </p>

                      </div>

                    </div>

                  ))

                )}

              </div>

              {/* Input */}

              <form
                onSubmit={handleSend}
                className="
                  p-4
                  border-t
                  border-slate-200
                  dark:border-slate-700
                  flex
                  gap-3
                  bg-white
                  dark:bg-slate-800
                "
              >

                <input
                  type="text"
                  value={inputText}
                  onChange={(e) =>
                    setInputText(
                      e.target.value
                    )
                  }
                  placeholder={
                    lang === "ar"
                      ? "اكتب ردك للمريض..."
                      : "Type your reply..."
                  }
                  className="
                    flex-1
                    px-4
                    py-3
                    rounded-2xl
                    bg-slate-100
                    dark:bg-slate-700
                    text-sm
                    text-slate-900
                    dark:text-white
                    placeholder-slate-400
                    focus:outline-none
                    focus:ring-2
                    focus:ring-emerald-500
                  "
                />

                <button
                  type="submit"
                  disabled={
                    !inputText.trim() ||
                    loading
                  }
                  className="
                    px-4
                    rounded-2xl
                    bg-emerald-500
                    hover:bg-emerald-600
                    disabled:bg-slate-300
                    text-white
                    transition
                  "
                >

                  <Send className="w-5 h-5" />

                </button>

              </form>

            </>

          )}

        </section>

      </div>

    </div>
  );
};