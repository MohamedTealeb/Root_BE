import jwt from "jsonwebtoken";
import AppError from "../../utils/response.js";
import { ERROR_CODES } from "../../utils/errorCodes.js";
import userModel from "./user.model.js";

export const login = async ({ email, password } = {}) => {
  if (!email || !password) {
    throw new AppError(ERROR_CODES.AUTH_MISSING_CREDENTIALS);
  }

  const user = await userModel
    .findOne({ email, role: "admin" })
    .select("+password");

  if (!user) {
    throw new AppError(ERROR_CODES.AUTH_INVALID_CREDENTIALS);
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new AppError(ERROR_CODES.AUTH_INVALID_CREDENTIALS);
  }

  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  return { user, token };
};

export const signup = async ({ name, email, password } = {}) => {
  if (!name || !email || !password) {
    throw new AppError(ERROR_CODES.AUTH_SIGNUP_REQUIRED_FIELDS);
  }

  const existing = await userModel.findOne({ email });
  if (existing) {
    throw new AppError(ERROR_CODES.AUTH_EMAIL_IN_USE);
  }

  const user = await userModel.create({ name, email, password, role: "admin" });



  return { user };
};