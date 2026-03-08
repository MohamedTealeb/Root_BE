import express from "express";
import {
    createMenuItem,
    getMenuItems,
    getMenuItemById,
    deleteMenuItem,
    updateMenuItem,
}from "./menuitems.controller.js";
     
import validate from "../../middelware/validate.js";
// import {
//   createMenuItemSchema,
//   updateMenuItemSchema,
//   idParamSchema,
// } from "./menuitems.validation.js";
import { upload } from "../../utils/multer.js";
import { requireAdmin } from "../../middelware/auth.middleware.js";

const router = express.Router();

router.get("/", getMenuItems);

router.get(
  "/:id",
  getMenuItemById
);

router.use(requireAdmin);

router.post(
  "/",
  upload.single("image"),
  createMenuItem
);


router.patch(
  "/:id",
  upload.single("image"),
  updateMenuItem
);

router.delete(
  "/:id",
  deleteMenuItem
);

export default router;
