import path from "path";
import { successResponse } from "../../utils/response.js";
import * as menuItemService from "./menuitems.service.js";
import fs from "fs";

export const createMenuItem = async (req, res, next) => {
  try {
    const image = req.file
      ? path.relative(process.cwd(), req.file.path).replace(/\\/g, "/")
      : null;

    const menuItem = await menuItemService.createMenuItem({
      ...req.body,
      image,
    });

    return successResponse(res, {
      statusCode: 201,
      message: "Menu item created",
      data: menuItem,
    });
  } catch (err) {
    if (req.file) fs.unlinkSync(req.file.path);
    next(err);
  }
};

export const getMenuItems = async (req, res, next) => {
  try {
    const { items, pagination } = await menuItemService.getMenuItems(req.query);
    return successResponse(res, {
      message: "Menu items fetched",
      data: { items, pagination },
    });
  } catch (err) {
    next(err);
  }
};

export const getMenuItemById = async (req, res, next) => {
  try {
    const item = await menuItemService.getMenuItemById(req.params.id);
    if (!item) throw new Error("Menu item not found");

    return successResponse(res, { data: item });
  } catch (err) {
    next(err);
  }
};

export const updateMenuItem = async (req, res, next) => {
  try {
    const image = req.file
      ? path.relative(process.cwd(), req.file.path).replace(/\\/g, "/")
      : undefined;

    const item = await menuItemService.updateMenuItem(
      req.params.id,
      { ...req.body, ...(image && { image }) }
    );

    if (!item) throw new Error("Menu item not found");

    return successResponse(res, {
      message: "Menu item updated",
      data: item,
    });
  } catch (err) {
    if (req.file) fs.unlinkSync(req.file.path);
    next(err);
  }
};

export const deleteMenuItem = async (req, res, next) => {
  try {
    const item = await menuItemService.deleteMenuItem(req.params.id);
    if (!item) throw new Error("Menu item not found");

    if (item.image) fs.unlinkSync(path.join(process.cwd(), item.image));

    return successResponse(res, {
      message: "Menu item deleted",
    });
  } catch (err) {
    next(err);
  }
};
