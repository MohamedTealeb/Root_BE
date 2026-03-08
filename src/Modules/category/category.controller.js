import path from "path";
import Category from "./category.model.js";
import AppError from "../../utils/response.js";
import { successResponse } from "../../utils/response.js";

export const createCategory = async (req, res, next) => {
  try {
    const imagePath = req.file
      ? path.relative(process.cwd(), req.file.path).replace(/\\/g, "/")
      : null;
      const category = await Category.create({
      ...req.body,
      image:imagePath
    });
    return successResponse(res, {
      statusCode: 201,
      message: "Category created",
      data: category
    });
  } catch (err) {
    if (err.code === 11000) {
      return next(
        new AppError("Category with this name and type already exists", 409)
      );
    }
    next(err);
  }
};

export const getCategories = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, type, isActive } = req.query;

    const parsedPage = Math.max(parseInt(page, 10) || 1, 1);
    const parsedLimit = Math.max(parseInt(limit, 10) || 10, 1);
    const skip = (parsedPage - 1) * parsedLimit;

    const filter = {};
    if (search) filter.name = { $regex: search, $options: "i" };
    if (type) filter.type = type;
    if (isActive !== undefined) filter.isActive = isActive === "true";

    const [categories, total] = await Promise.all([
      Category.find(filter)
        .populate("subcategories")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parsedLimit),
      Category.countDocuments(filter)
    ]);

    return successResponse(res, {
      message: "Categories fetched",
      data: {
        categories,
        pagination: {
          total,
          page: parsedPage,
          limit: parsedLimit,
          totalPages: Math.ceil(total / parsedLimit) || 1
        }
      }
    });
  } catch (err) {
    next(err);
  }
};

export const getCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id).populate("subcategories");
    if (!category) throw new AppError("Category not found", 404);
    return successResponse(res, {
      message: "Category fetched",
      data: category
    });
  } catch (err) {
    next(err);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const updateData = { ...req.body };
    if (req.file) {
      updateData.image = req.file.path.replace(/\\/g, "/");
    }

    const category = await Category.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true
    });
    if (!category) throw new AppError("Category not found", 404);
    return successResponse(res, {
      message: "Category updated",
      data: category
    });
  } catch (err) {
    next(err);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) throw new AppError("Category not found", 404);
    return successResponse(res, {
      message: "Category deleted",
      data: category
    });
  } catch (err) {
    next(err);
  }
};
