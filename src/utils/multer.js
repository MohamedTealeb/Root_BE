import multer from "multer";
import path from "path";
import fs from "fs";

const uploadsBase = path.join(process.cwd(), "uploads");
const uploadConfig = {
  category: {
    path: path.join(uploadsBase, "categories"),
    prefix: "category",
  },
  subcategory: {
    path: path.join(uploadsBase, "subcategories"),
    prefix: "subcategory",
  },
  menuitem: {
    path: path.join(uploadsBase, "menuitems"),
    prefix: "menuitem",
  },
};

const getConfigByUrl = (url) => {
  if (url.includes("/subcategory")) return uploadConfig.subcategory;
  if (url.includes("/menuitem")) return uploadConfig.menuitem;
  if (url.includes("/category")) return uploadConfig.category;
  return {
    path: path.join(uploadsBase, "general"),
    prefix: "file",
  };
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    try {
      const { path: uploadPath } = getConfigByUrl(req.originalUrl);
      fs.mkdirSync(uploadPath, { recursive: true });
      cb(null, uploadPath);
    } catch (err) {
      cb(err);
    }
  },

  filename: (req, file, cb) => {
    const { prefix } = getConfigByUrl(req.originalUrl);
    const uniqueName = `${prefix}_${Date.now()}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only images are allowed"));
  }
};

export const upload = multer({
  storage,
  fileFilter,
  
});
