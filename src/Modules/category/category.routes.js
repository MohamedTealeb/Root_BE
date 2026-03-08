import { Router } from "express";
import { createCategorySchema, updateCategorySchema } from "./category.validation.js";
import * as categoryController from "./category.controller.js";
import validate from "../../middelware/validate.js";
import { requireAdmin } from "../../middelware/auth.middleware.js";
import { upload } from "../../utils/multer.js";

const router = Router();

router.get("/", categoryController.getCategories);
router.get("/:id", categoryController.getCategory);


router.use(requireAdmin);
router.post("/", upload.single("image"), validate(createCategorySchema), categoryController.createCategory);
router.patch(
  "/:id",
  upload.single("image"),
  validate(updateCategorySchema),
  categoryController.updateCategory,
);
router.delete("/:id", categoryController.deleteCategory);

export default router;
