import { successResponse } from "../../utils/response.js";
import * as authService from "./auth.service.js";

export const login = async (req, res, next) => {
  try {
    const { token } = await authService.login(req.body);
    successResponse(res, {
      message: "Login successful",
      data: {
        token
      }
    });
  } catch (error) {
    next(error);
  }
};

export const signup = async (req, res,next ) => {
  try {
     const { user } = await authService.signup(req.body);
    successResponse(res, {
      message: "Signup successful",
      data: {
     user
      }
    });
  } catch (error) {
    next(error);
  }
};