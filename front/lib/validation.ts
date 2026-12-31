import * as yup from "yup";

const emailSchema = yup
  .string()
  .trim()
  .required("Please enter your email!")
  .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email!");

const newPasswordSchema = yup
  .string()
  .required("Please enter a password!")
  .matches(/\S/, "Please enter a password!")
  .min(8, "Password must be at least 8 characters!");

export const signUpSchema = yup.object({
  name: yup.string().trim().required("Please enter your name!"),
  email: emailSchema,
  password: newPasswordSchema,
});

export const signInSchema = yup.object({
  email: emailSchema,
  password: yup.string().required("Please enter your password!"),
});

export const forgotPasswordSchema = yup.object({ email: emailSchema });

export const resetPasswordSchema = yup.object({
  otpCode: yup
    .string()
    .trim()
    .required("Please enter the code!")
    .matches(/^\d{6}$/, "Code must be 6 digits!"),
  newPassword: newPasswordSchema,
});

export const budgetSchema = yup.object({
  category: yup.string().required("Please choose a category!"),
  maximum: yup
    .number()
    .typeError("Please enter a number!")
    .required("Please enter a maximum!")
    .min(1, "Maximum must be at least 1!"),
  theme: yup.string().required("Please choose a theme!"),
});

export const potSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Please enter a pot name!")
    .max(30, "Name must be at most 30 characters!"),
  target: yup
    .number()
    .typeError("Please enter a number!")
    .required("Please enter a target!")
    .min(1, "Target must be at least 1!"),
  theme: yup.string().required("Please choose a theme!"),
});

export const moneySchema = yup.object({
  amount: yup
    .number()
    .typeError("Please enter a number!")
    .required("Please enter an amount!")
    .min(1, "Amount must be at least 1!"),
});

export type NewUser = yup.InferType<typeof signUpSchema>;
export type UserCredentials = yup.InferType<typeof signInSchema>;
export type ForgotPasswordValues = yup.InferType<typeof forgotPasswordSchema>;
export type ResetPasswordValues = yup.InferType<typeof resetPasswordSchema>;
export type BudgetValues = yup.InferType<typeof budgetSchema>;
export type PotValues = yup.InferType<typeof potSchema>;
export type MoneyValues = yup.InferType<typeof moneySchema>;
