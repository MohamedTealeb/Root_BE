import jwt from "jsonwebtoken";
import AppError from "../utils/response.js";
import { ERROR_CODES } from "../utils/errorCodes.js";
import userModel from "../Modules/auth/user.model.js";

export const requireAdmin = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : null;

    if (!token) {
      return next(new AppError(ERROR_CODES.AUTH_UNAUTHORIZED));
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return next(new AppError(ERROR_CODES.AUTH_UNAUTHORIZED));
    }

    const user = await userModel.findById(decoded.id);
    if (!user || user.role !== "admin") {
      return next(new AppError(ERROR_CODES.AUTH_UNAUTHORIZED));
    }

    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

