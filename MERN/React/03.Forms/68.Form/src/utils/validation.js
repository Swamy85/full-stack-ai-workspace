export function validateForm(formData) {
  const errors = {};

  // Validate Name
  if (!formData.name.trim()) {
    errors.name = "Name is required";
  } else if (formData.name.trim().length < 3) {
    errors.name = "Name must contain at least 3 characters";
  }

  // Validate Email
  if (!formData.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = "Enter a valid email address";
  }

  // Validate Phone
  if (!formData.phone.trim()) {
    errors.phone = "Phone number is required";
  } else if (!/^\d{10}$/.test(formData.phone)) {
    errors.phone = "Phone must contain exactly 10 digits";
  }

  // Validate Job Role
  if (!formData.role) {
    errors.role = "Please select a job role";
  }

  // Validate Experience
  if (!formData.experience.trim()) {
    errors.experience = "Experience is required";
  }

  return errors;
}