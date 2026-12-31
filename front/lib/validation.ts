import * as yup from "yup";

export const signUpSchema = yup.object({
  name: yup.string().trim().required("Please enter your name!"),
  email: yup
    .string()
    .trim()
    .required("Please enter your email!")
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email!"),
  password: yup
    .string()
    .required("Please enter a password!")
    .matches(/\S/, "Please enter a password!")
    .min(8, "Password must be at least 8 characters!"),
});

export type NewUser = yup.InferType<typeof signUpSchema>;
