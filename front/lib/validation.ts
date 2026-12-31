import * as yup from "yup";

const emailSchema = yup
  .string()
  .trim()
  .required("Please enter your email!")
  .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email!");

export const signUpSchema = yup.object({
  name: yup.string().trim().required("Please enter your name!"),
  email: emailSchema,
  password: yup
    .string()
    .required("Please enter a password!")
    .matches(/\S/, "Please enter a password!")
    .min(8, "Password must be at least 8 characters!"),
});

export const signInSchema = yup.object({
  email: emailSchema,
  password: yup.string().required("Please enter your password!"),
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

export type NewUser = yup.InferType<typeof signUpSchema>;
export type UserCredentials = yup.InferType<typeof signInSchema>;
export type BudgetValues = yup.InferType<typeof budgetSchema>;
