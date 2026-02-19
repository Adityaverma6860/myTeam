

export const validateRegisterForm = (form) => {
  const errors = {};

  if (!form.name?.trim()) {
    errors.name = "Name is required";
  }

  if (!form.email?.trim()) {
    errors.email = "Email is required";
  }

  if (!form.password?.trim()) {
    errors.password = "Password is required";
  }

  if (!form.gender) {
    errors.gender = "Gender is required";
  }

  if (!form.dob) {
    errors.dob = "Date of birth is required";
  }

  if (!form.occupation?.trim()) {
    errors.occupation = "Occupation is required";
  }

  // ✅ CORRECT ADDRESS VALIDATION
  if (
    !form.address ||
    !form.address.locality?.trim() ||
    !form.address.city?.trim() ||
    !form.address.state?.trim() ||
    !form.address.country?.trim() ||
    !form.address.pincode?.trim()
  ) {
    errors.address = "Complete address is required";
  }

  return errors;
};
