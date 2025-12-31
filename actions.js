"use server";

/**
 * Common response helper
 */
const successResponse = () => ({ success: true, error: false });
const errorResponse = () => ({ success: false, error: true });

/* =====================================================
   SUBJECT ACTIONS (Indian naming)
===================================================== */

export const createVishay = async (state, data) => {
  try {
    console.log("Creating Subject:", data);
    // API / DB logic can be added later
    return successResponse();
  } catch (err) {
    console.log(err);
    return errorResponse();
  }
};

export const updateVishay = async (state, data) => {
  try {
    console.log("Updating Subject:", data);
    return successResponse();
  } catch (err) {
    console.log(err);
    return errorResponse();
  }
};

export const deleteVishay = async (state, formData) => {
  try {
    const vishayId = formData.get("id");
    console.log("Deleting Subject ID:", vishayId);
    return successResponse();
  } catch (err) {
    console.log(err);
    return errorResponse();
  }
};

/* =====================================================
   CLASS ACTIONS
===================================================== */

export const createKaksha = async (state, data) => {
  try {
    console.log("Creating Class:", data);
    return successResponse();
  } catch (err) {
    console.log(err);
    return errorResponse();
  }
};

export const updateKaksha = async (state, data) => {
  try {
    console.log("Updating Class:", data);
    return successResponse();
  } catch (err) {
    console.log(err);
    return errorResponse();
  }
};

export const deleteKaksha = async (state, formData) => {
  try {
    const kakshaId = formData.get("id");
    console.log("Deleting Class ID:", kakshaId);
    return successResponse();
  } catch (err) {
    console.log(err);
    return errorResponse();
  }
};

/* =====================================================
   TEACHER ACTIONS (Indian names)
===================================================== */

export const createShikshak = async (state, data) => {
  try {
    const tishaTeacher = {
      username: data.username,
      naam: data.name,
      surname: data.surname,
      email: data.email,
      phone: data.phone,
      address: data.address,
      subjects: data.subjects || [],
    };

    console.log("Creating Teacher:", tishaTeacher);
    return successResponse();
  } catch (err) {
    console.log(err);
    return errorResponse();
  }
};

export const updateShikshak = async (state, data) => {
  try {
    if (!data.id) return errorResponse();

    console.log("Updating Teacher:", data);
    return successResponse();
  } catch (err) {
    console.log(err);
    return errorResponse();
  }
};

export const deleteShikshak = async (state, formData) => {
  try {
    const shikshakId = formData.get("id");
    console.log("Deleting Teacher ID:", shikshakId);
    return successResponse();
  } catch (err) {
    console.log(err);
    return errorResponse();
  }
};

/* =====================================================
   STUDENT ACTIONS (Indian names)
===================================================== */

export const createVidyarthi = async (state, data) => {
  try {
    const ishaStudent = {
      username: data.username,
      naam: data.name,
      surname: data.surname,
      classId: data.classId,
      gradeId: data.gradeId,
      address: data.address,
    };

    console.log("Creating Student:", ishaStudent);
    return successResponse();
  } catch (err) {
    console.log(err);
    return errorResponse();
  }
};

export const updateVidyarthi = async (state, data) => {
  try {
    if (!data.id) return errorResponse();

    console.log("Updating Student:", data);
    return successResponse();
  } catch (err) {
    console.log(err);
    return errorResponse();
  }
};

export const deleteVidyarthi = async (state, formData) => {
  try {
    const vidyarthiId = formData.get("id");
    console.log("Deleting Student ID:", vidyarthiId);
    return successResponse();
  } catch (err) {
    console.log(err);
    return errorResponse();
  }
};
