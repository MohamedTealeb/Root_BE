import { Router } from "express";
import {
  createSubcategorySchema,
  updateSubcategorySchema
} from "./subcategory.validation.js";
import * as subcategoryController from "./subcategory.controller.js";
import validate from "../../middelware/validate.js";
import { requireAdmin } from "../../middelware/auth.middleware.js";
import { upload } from "../../utils/multer.js";

const router = Router();

router.get("/", subcategoryController.getSubcategories);
router.get("/:id", subcategoryController.getSubcategory);

router.use(requireAdmin);
router.post("/", upload.single("image"), validate(createSubcategorySchema), subcategoryController.createSubcategory);
router.patch("/:id", validate(updateSubcategorySchema), subcategoryController.updateSubcategory);
router.delete("/:id", subcategoryController.deleteSubcategory);

export default router;

