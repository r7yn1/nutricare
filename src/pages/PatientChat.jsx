import React, {
  useEffect,
  useState,
} from "react";

import { useApp } from "../context/AppContext";

import {
  Send,
  CheckCheck,
  Stethoscope,
} from "lucide-react";

export const PatientChat = () => {

  const {
    lang,
    activePatient,
  } = useApp();

  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);

  const patientId =
    activePatient?.id
      ? Number(activePatient.id)
      : null;

  // ==========================================
  // جلب الرسائل
  // ==========================================

  const fetchMessages = async () => {

    if (!patientId) return;

    try {

      const response = await fetch(
        `http://localhost:5000/api/chat/${patientId}`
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
        "Fetch patient chat error:",
        error
      );

    }
  };

  // ==========================================
  // تحميل الرسائل + تحديث تلقائي
  // ==========================================

  useEffect(() => {

    if (!patientId) return;

    fetchMessages();

    const interval =
      setInterval(() => {
        fetchMessages();
      }, 3000);

    return () =>
      clearInterval(interval);

  }, [patientId]);

  // ==========================================
  // إرسال رسالة
  // ==========================================

  const handleSend = async (e) => {

    e.preventDefault();

    if (
      !inputText.trim() ||
      !patientId ||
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
                patientId,

              sender_type:
                "patient",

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
        "Send patient message error:",
        error
      );

    } finally {

      setLoading(false);

    }
  };

  // ==========================================
  // اسم الطبيب
  // ==========================================

  const doctorName =
    activePatient?.assignedDoctor ||
    (
      lang === "ar"
        ? "لم يتم تعيين طبيب بعد"
        : "No doctor assigned yet"
    );

  return (

    <div className="max-w-4xl mx-auto px-4 py-8">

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
          flex-col
          h-[75vh]
        "
      >

        {/* Header */}

        <div
          className="
            p-5
            bg-gradient-to-r
            from-navy-900
            to-teal-900
            text-white
            flex
            items-center
            justify-between
          "
        >

          <div className="flex items-center gap-3">

            <div
              className="
                w-11
                h-11
                rounded-full
                bg-emerald-500
                text-white
                font-bold
                flex
                items-center
                justify-center
                border-2
                border-white/20
              "
            >
              <Stethoscope className="w-6 h-6" />
            </div>

            <div>

              <h3 className="font-extrabold text-base">
                {doctorName}
              </h3>

              <p
                className="
                  text-[11px]
                  text-emerald-300
                  flex
                  items-center
                  gap-1
                "
              >

                <span
                  className="
                    w-2
                    h-2
                    rounded-full
                    bg-emerald-400
                    animate-pulse
                  "
                />

                <span>
                  {lang === "ar"
                    ? "متصل الآن للاستشارات"
                    : "Online for Consultations"}
                </span>

              </p>

            </div>

          </div>

        </div>

        {/* Messages */}

        <div
          className="
            flex-1
            p-6
            overflow-y-auto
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
                flex-col
                items-center
                justify-center
                text-center
                px-6
              "
            >

              <div
                className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-emerald-50
                  dark:bg-emerald-900/20
                  text-emerald-500
                  flex
                  items-center
                  justify-center
                  mb-4
                "
              >
                <Stethoscope className="w-8 h-8" />
              </div>

              <h3
                className="
                  text-lg
                  font-extrabold
                  text-slate-700
                  dark:text-slate-200
                  mb-2
                "
              >
                {lang === "ar"
                  ? "لا توجد رسائل بعد"
                  : "No messages yet"}
              </h3>

              <p
                className="
                  text-sm
                  text-slate-400
                  dark:text-slate-500
                  max-w-sm
                  leading-relaxed
                "
              >
                {lang === "ar"
                  ? "ابدأ محادثة مع الطبيب من خلال إرسال استفسارك من الأسفل."
                  : "Start a conversation with your doctor by sending a message below."}
              </p>

            </div>

          ) : (

            messages.map((msg) => (

              <div
                key={msg.id}
                className={`
                  flex
                  flex-col
                  ${
                    msg.sender === "patient"
                      ? "items-end"
                      : "items-start"
                  }
                `}
              >

                <div
                  className={`
                    max-w-md
                    p-4
                    rounded-2xl
                    text-xs
                    sm:text-sm
                    shadow-sm
                    space-y-1

                    ${
                      msg.sender === "patient"
                        ? `
                          bg-emerald-500
                          text-white
                          rounded-br-none
                        `
                        : `
                          bg-white
                          dark:bg-slate-800
                          text-slate-800
                          dark:text-slate-100
                          rounded-bl-none
                          border
                          border-slate-200
                          dark:border-slate-700
                        `
                    }
                  `}
                >

                  <p className="leading-relaxed">
                    {msg.text}
                  </p>

                  <div
                    className={`
                      flex
                      items-center
                      gap-1
                      text-[9px]

                      ${
                        msg.sender === "patient"
                          ? `
                            text-emerald-100
                            justify-end
                          `
                          : `
                            text-slate-400
                          `
                      }
                    `}
                  >

                    <span>
                      {msg.time}
                    </span>

                    {msg.sender === "patient" && (

                      <CheckCheck
                        className="
                          w-3
                          h-3
                          text-emerald-200
                        "
                      />

                    )}

                  </div>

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
            bg-white
            dark:bg-slate-800
            border-t
            border-slate-200
            dark:border-slate-700
            flex
            items-center
            gap-3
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
                ? "اكتب استفسارك الطبي هنا..."
                : "Type your medical query..."
            }
            className="
              flex-1
              px-4
              py-3
              rounded-2xl
              bg-slate-100
              dark:bg-slate-700
              border-0
              text-sm
              text-slate-900
              dark:text-white
              placeholder-slate-400
              focus:ring-2
              focus:ring-emerald-500
              focus:outline-none
            "
          />

          <button
            type="submit"
            disabled={
              !inputText.trim() ||
              loading
            }
            className="
              p-3
              rounded-2xl
              bg-emerald-500
              hover:bg-emerald-600
              disabled:bg-slate-300
              disabled:cursor-not-allowed
              text-white
              shadow-md
              transition-all
            "
          >

            <Send className="w-5 h-5" />

          </button>

        </form>

      </div>

    </div>
  );
};