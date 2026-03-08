// import Joi from "joi";

// export const idParamSchema = {
//   params: Joi.object({
//     id: Joi.string().hex().length(24).required(),
//   }),
// };

// export const createMenuItemSchema = {
//   body: Joi.object({
//     name: Joi.string().trim().required(),
//     description: Joi.string().allow(""),
//     price: Joi.number().min(0).required(),
//     category: Joi.string().hex().length(24).required(),
//     subCategory: Joi.string().hex().length(24).optional(),
//     available: Joi.boolean().optional(),
//   }),
// };

// export const updateMenuItemSchema = {
//   body: Joi.object({
//     name: Joi.string().trim().optional(),
//     description: Joi.string().allow(""),
//     price: Joi.number().min(0).optional(),
//     category: Joi.string().hex().length(24).optional(),
//     subCategory: Joi.string().hex().length(24).optional(),
//     available: Joi.boolean().optional(),
//   }),
//   params: idParamSchema.params,
// };
