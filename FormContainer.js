"use client";

import FormModal from "./FormModal";

const FormContainer = ({ table, type, data, id }) => {
  let relatedData = {};

  if (type !== "delete") {
    switch (table) {
      case "subject":
        relatedData = {
          teachers: [
            { id: "t1", name: "John", surname: "Doe" },
            { id: "t2", name: "Jane", surname: "Smith" },
          ],
        };
        break;

      case "class":
        relatedData = {
          teachers: [
            { id: "t1", name: "John", surname: "Doe" },
          ],
          grades: [
            { id: 1, level: "Grade 1" },
            { id: 2, level: "Grade 2" },
          ],
        };
        break;

      case "teacher":
        relatedData = {
          subjects: [
            { id: 1, name: "Math" },
            { id: 2, name: "Science" },
          ],
        };
        break;

      case "student":
        relatedData = {
          grades: [
            { id: 1, level: "Grade 1" },
            { id: 2, level: "Grade 2" },
          ],
          classes: [
            { id: 1, name: "Class A" },
            { id: 2, name: "Class B" },
          ],
        };
        break;

      case "lesson":
        relatedData = {
          teachers: [
            { id: "t1", name: "John", surname: "Doe" },
          ],
          classes: [
            { id: 1, name: "Class A" },
          ],
        };
        break;

      case "attendance":
        relatedData = {
          students: [
            { id: 1, name: "Student One" },
            { id: 2, name: "Student Two" },
          ],
          classes: [
            { id: 1, name: "Class A" },
            { id: 2, name: "Class B" },
          ],
        };
        break;

      case "announcement":
        relatedData = {};
        break;

      default:
        relatedData = {};
    }
  }

  return (
    <div>
      <FormModal
        table={table}
        type={type}
        data={data}
        id={id}
        relatedData={relatedData}
      />
    </div>
  );
};

export default FormContainer;
