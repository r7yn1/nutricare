import React from "react";
import { useApp } from "../context/AppContext";

export const PatientFile = () => {

  const {
    patients,
    activePatientId
  } = useApp();


  const patient = patients.find(
    p => p.id === activePatientId
  );


  if (!patient) {
    return (
      <div className="p-6">
        لا يوجد مريض محدد
      </div>
    );
  }


  return (

    <div className="max-w-5xl mx-auto p-6 space-y-6">


      <div className="bg-white rounded-3xl shadow p-6">

        <h1 className="text-2xl font-bold">
          ملف المريض
        </h1>

        <p>
          الاسم: {patient.name}
        </p>

        <p>
          العمر: {patient.age}
        </p>

        <p>
          الجنس: {patient.gender}
        </p>

        <p>
          الوزن: {patient.weight} كجم
        </p>

        <p>
          الطول: {patient.height} سم
        </p>

        <p>
          BMI: {patient.bmi}
        </p>

        <p>
          الحالة الصحية: {patient.health_condition}
        </p>


      </div>


    </div>

  );

};