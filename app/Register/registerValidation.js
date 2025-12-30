// // components/Register/registerValidation.js

// export const validateRegisterForm = (form) => {
//   const errors = {};
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   // Name
//   if (!form.name || form.name.length < 3) {
//     errors.name = "Name must be at least 3 characters";
//   }

//   // Email
//   if (!form.email || !emailRegex.test(form.email)) {
//     errors.email = "Enter a valid email";
//   }

//   // Second Email
//   if (!form.secondemail || !emailRegex.test(form.secondemail)) {
//     errors.secondemail = "Enter a valid second email";
//   } else if (form.email === form.secondemail) {
//     errors.secondemail = "Second email must be different";
//   }

//   // Password
//   if (!form.password || form.password.length < 6) {
//     errors.password = "Password must be at least 6 characters";
//   }

//   // DOB
//   if (!form.dob) {
//     errors.dob = "Date of birth is required";
//   }

//   // Gender
//   if (!form.gender) {
//     errors.gender = "Gender is required";
//   }

//   // Occupation
//   if (!form.occupation) {
//     errors.occupation = "Occupation is required";
//   }

//   // Address
//   // if (!form.address || form.address.length < 10) {
//   //   errors.address = "Address must be at least 10 characters";
//   // }
//   // Check formattedAddress string
// if (!form.address?.formattedAddress || form.address.formattedAddress.length < 10) {
//   errors.address = "Address must be at least 10 characters";
// }


//   return errors;
// };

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
