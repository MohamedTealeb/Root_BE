import contactUsModel from "./contact-us.model.js";

 

export const createContactUs = async (contactUsData) => {
  const contactUs = new contactUsModel(contactUsData);
  return await contactUs.save();
};

export const getAllContactUs = async () => {
  return await contactUsModel.find();
};

export const getContactUsById = async (id) => {
  return await contactUsModel.findById(id);
};

export const updateContactUs = async (id, contactUsData) => {
  return await contactUsModel.findByIdAndUpdate(id, contactUsData, { new: true });
};

export const deleteContactUs = async (id) => {
  return await contactUsModel.findByIdAndDelete(id);
};