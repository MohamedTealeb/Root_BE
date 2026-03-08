


import * as categoryController from "./category.controller.js";
import { successResponse } from "../../utils/response.js";

export const createCategory = async (req, res, next) => {
  try {
    const category = await categoryController.createCategory(req.body);
     
    successResponse(res, { message: "Category created", data: category });
  } catch (err) {
    next(err);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    const categories = await categoryController.getCategories();
    successResponse(res, { message: "Categories fetched", data: categories });
  } catch (err) {
    next(err);
  }
};

export const getCategory = async (req, res, next) => {
  try {
    const category = await categoryController.getCategoryById(req.params.id);
    successResponse(res, { message: "Category fetched", data: category });
  } catch (err) {
    next(err);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const category = await categoryController.updateCategory(req.params.id, req.body);
    successResponse(res, { message: "Category updated", data: category });
  } catch (err) {
    next(err);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const category = await categoryController.deleteCategory(req.params.id);
    successResponse(res, { message: "Category deleted", data: category });
  } catch (err) {
    next(err);
  }
};
