"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

/* =========================
   Lazy Loaded Forms
========================= */

const TeacherForm = dynamic(() => import("./forms/TeacherForm"), {
  loading: () => <p>Loading...</p>,
});

const StudentForm = dynamic(() => import("./forms/StudentForm"), {
  loading: () => <p>Loading...</p>,
});

const SubjectForm = dynamic(() => import("./forms/SubjectForm"), {
  loading: () => <p>Loading...</p>,
});

const ClassForm = dynamic(() => import("./forms/ClassForm"), {
  loading: () => <p>Loading...</p>,
});

const AttendanceForm = dynamic(() => import("./forms/AttendanceForm"), {
  loading: () => <p>Loading...</p>,
});

const AnnouncementForm = dynamic(() => import("./forms/AnnouncementForm"), {
  loading: () => <p>Loading...</p>,
});

/* =========================
   Forms Map
========================= */

const forms = {
  teacher: (setOpen, type, data, relatedData) => (
    <TeacherForm type={type} data={data} setOpen={setOpen} relatedData={relatedData} />
  ),

  student: (setOpen, type, data, relatedData) => (
    <StudentForm type={type} data={data} setOpen={setOpen} relatedData={relatedData} />
  ),

  subject: (setOpen, type, data, relatedData) => (
    <SubjectForm type={type} data={data} setOpen={setOpen} relatedData={relatedData} />
  ),

  class: (setOpen, type, data, relatedData) => (
    <ClassForm type={type} data={data} setOpen={setOpen} relatedData={relatedData} />
  ),

  attendance: (setOpen, type, data, relatedData) => (
    <AttendanceForm type={type} data={data} setOpen={setOpen} relatedData={relatedData} />
  ),

  announcement: (setOpen, type, data, relatedData) => (
    <AnnouncementForm type={type} data={data} setOpen={setOpen} relatedData={relatedData} />
  ),
};

/* =========================
   Component
========================= */

const FormModal = ({ table, type, data, id, relatedData }) => {
  const [open, setOpen] = useState(false);

  const size = type === "create" ? "w-8 h-8" : "w-7 h-7";
  const bgColor =
    type === "create"
      ? "bg-lamaYellow"
      : type === "update"
      ? "bg-lamaSky"
      : "bg-lamaPurple";

  const handleDelete = () => {
    toast(`${table} deleted (frontend mock)`);
    setOpen(false);
  };

  const RenderForm = () => {
    if (type === "delete" && id) {
      return (
        <div className="p-4 flex flex-col gap-4">
          <p className="text-center font-medium">
            Are you sure you want to delete this {table}?
          </p>
          <button
            onClick={handleDelete}
            className="bg-red-600 text-white px-4 py-2 rounded-md self-center"
          >
            Delete
          </button>
        </div>
      );
    }

    if (type === "create" || type === "update") {
      return forms[table]
        ? forms[table](setOpen, type, data, relatedData)
        : <p>Form not found</p>;
    }

    return null;
  };

  return (
    <>
      <button
        className={`${size} flex items-center justify-center rounded-full ${bgColor}`}
        onClick={() => setOpen(true)}
      >
        <Image src={`/${type}.png`} alt="" width={16} height={16} />
      </button>

      {open && (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center">
          <div className="bg-white p-4 rounded-md relative w-[90%] md:w-[70%] lg:w-[60%] xl:w-[50%]">
            <RenderForm />

            <button
              className="absolute top-4 right-4"
              onClick={() => setOpen(false)}
            >
              <Image src="/close.png" alt="close" width={14} height={14} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default FormModal;
