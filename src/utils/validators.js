export const emailPattern = {
  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  message: "Enter a valid email address",
};

export const passwordRules = {
  minLength: {
    value: 6,
    message: "Password must be at least 6 characters",
  },
};

export const phonePattern = {
  value: /^[0-9]{10}$/,
  message: "Enter a valid 10-digit phone number",
};

export const required = (label = "This field") => ({
  value: true,
  message: `${label} is required`,
});
