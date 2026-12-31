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

export type NewUser = yup.InferType<typeof signUpSchema>;
export type UserCredentials = yup.InferType<typeof signInSchema>;
