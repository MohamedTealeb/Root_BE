import Joi from "joi";

export const createCategorySchema = Joi.object({
  name: Joi.string().min(2).required(),
  type: Joi.string().valid("food", "drink").required(),
  isActive: Joi.boolean(),
  image: Joi.string().optional()
});

export const updateCategorySchema = Joi.object({
  name: Joi.string().min(2),
  type: Joi.string().valid("food", "drink"),
  isActive: Joi.boolean()
});