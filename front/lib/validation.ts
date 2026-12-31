export const nameRules = {
  validate: (value: string) =>
    value.trim() !== "" || "Please enter your name!",
};

export const emailRules = {
  required: "Please enter your email!",
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Please enter a valid email!",
  },
};

export const newPasswordRules = {
  required: "Please enter a password!",
  minLength: {
    value: 8,
    message: "Password must be at least 8 characters!",
  },
  validate: (value: string) =>
    value.trim() !== "" || "Please enter a password!",
};
