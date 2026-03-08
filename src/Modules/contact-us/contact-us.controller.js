import { createContactUs, getAllContactUs } from "./contact-us.service.js";

export const fetchAllContactUs = async (req, res) => {
    try {
        const contactUsEntries = await getAllContactUs();
        res.status(200).json(contactUsEntries);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};
export const createContactUsEntry = async (req, res) => {
    try {
        const contactUsData = req.body;
        const newEntry = await createContactUs(contactUsData);
        res.status(201).json(newEntry);
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};
