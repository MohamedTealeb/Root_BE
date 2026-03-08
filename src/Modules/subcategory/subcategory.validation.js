import Joi from "joi";

export const createSubcategorySchema = Joi.object({
  name: Joi.string().min(2).required(),
  category: Joi.string().length(24).hex().required(),
  isActive: Joi.boolean()
});

export const updateSubcategorySchema = Joi.object({
  name: Joi.string().min(2),
  category: Joi.string().length(24).hex(),
  isActive: Joi.boolean()
}).min(1);

