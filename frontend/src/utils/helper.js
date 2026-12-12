import React from "react";

export const parseError = (err) => {
  if (err?.response?.data?.errors) return err.response.data.errors[0].message;
  if (err?.response?.data?.message) return err.response.data.message;
  return "An unexpected error occurred, please try again.";
};

export const validateEventForm = (formRefs) => {
  const formData = {
    title: formRefs.title.current?.value.trim(),
    price: +formRefs.price.current?.value,
    date: formRefs.date.current?.value.trim(),
    description: formRefs.description.current?.value.trim(),
  };

  if (
    !formData.title ||
    formData.price <= 0 ||
    !formData.date ||
    !formData.description
  ) {
    alert("Please fill in all fields with valid values");
    return null;
  }

  return formData;
};
