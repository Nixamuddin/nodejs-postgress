import express from 'express';
import { login, register } from '../controller/Auth.controller.js';
import { validateMiddleware } from '../MiddleWare/ValidationMiddleware.js';
import { AuthValidator, loginValidator } from '../utils/AuthValidator.js';
const user_router = express.Router();
user_router.post("/register",validateMiddleware(AuthValidator), register)
user_router.post("/login",validateMiddleware(loginValidator), login)
export default user_router;