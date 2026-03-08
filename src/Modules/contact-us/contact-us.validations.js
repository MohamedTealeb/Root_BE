import joi from "joi";
export const validateContactUs = joi.object({
    name: joi.string().min(2).max(100).required(),
    email: joi.string().email().required(),
    subject: joi.string().min(5).max(150).required(),
    message: joi.string().min(10).max(1000).required()
});