import { Router } from "express";
import { login, signup } from "./auth.controller.js";
import { login as loginSchema } from "./auth.validation.js";
import validate from "../../middelware/validate.js";

const router = Router();
router.post("/login", validate(loginSchema), login);
router.post("/signup", signup);

export default router;