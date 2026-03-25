import * as z from "zod";
const AuthValidator=z.object({
    name:z.string().min(2, "Name must be at least 2 characters").max(25, "Name must be at most 25 characters").trim(),
    email:z.string().email("Invalid email").min(2, "Email must be at least 2 characters").max(50, "Email must be at most 50 characters"),
    password:z.string().min(8, "Password must be at least 8 characters").max(20, "Password must be at most 50 characters"),
})

const loginValidator=z.object({
    email:z.string().email("Invalid email").min(2, "Email must be at least 2 characters").max(50, "Email must be at most 50 characters"),
    password:z.string().min(8, "Password must be at least 8 characters").max(20, "Password must be at most 50 characters"),
})
export {AuthValidator, loginValidator}