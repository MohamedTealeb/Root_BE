import path from "path";
import SubCategory from "./subcategory.model.js";
import AppError, { successResponse } from "../../utils/response.js";

export const createSubcategory = async (req, res, next) => {
  try {
    const imagePath = req.file
      ? path.relative(process.cwd(), req.file.path).replace(/\\/g, "/")
      : null;
    const subcategory = await SubCategory.create({
      ...req.body,
      image:imagePath
    });
    return successResponse(res, {
      statusCode: 201,
      message: "Subcategory created",
      data: subcategory
    });
  } catch (err) {
    next(err);
  }
};

export const getSubcategories = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search, category, isActive } = req.query;

    const parsedPage = Math.max(parseInt(page, 10) || 1, 1);
    const parsedLimit = Math.max(parseInt(limit, 10) || 10, 1);
    const skip = (parsedPage - 1) * parsedLimit;

    const filter = {};
    if (search) filter.name = { $regex: search, $options: "i" };
    if (category) filter.category = category;
    if (isActive !== undefined) filter.isActive = isActive === "true";

    const [subcategories, total] = await Promise.all([
      SubCategory.find(filter)
        .populate("category")
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parsedLimit),
      SubCategory.countDocuments(filter)
    ]);

    return successResponse(res, {
      message: "Subcategories fetched",
      data: {
        subcategories,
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

export const getSubcategory = async (req, res, next) => {
  try {
    const subcategory = await SubCategory.findById(req.params.id).populate("category");
    if (!subcategory) throw new AppError("Subcategory not found", 404);
    return successResponse(res, {
      message: "Subcategory fetched",
      data: subcategory
    });
  } catch (err) {
    next(err);
  }
};

export const updateSubcategory = async (req, res, next) => {
  try {
    const subcategory = await SubCategory.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate("category");
    if (!subcategory) throw new AppError("Subcategory not found", 404);
    return successResponse(res, {
      message: "Subcategory updated",
      data: subcategory
    });
  } catch (err) {
    next(err);
  }
};

export const deleteSubcategory = async (req, res, next) => {
  try {
    const subcategory = await SubCategory.findByIdAndDelete(req.params.id);
    if (!subcategory) throw new AppError("Subcategory not found", 404);
    return successResponse(res, {
      message: "Subcategory deleted",
      data: subcategory
    });
  } catch (err) {
    next(err);
  }
};

