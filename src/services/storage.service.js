import multer from "multer";

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpg", "image/jpeg", "image/png", "image/webp"];
  if (!allowedTypes.includes(file.mimetype)) {
    cb(new Error("Invalid Type File. Only JPG, JPEG, PNG, WEBP"));
  } else {
    cb(null, true);
  }
};

export const upload = multer({
  storage,
  fileFilter,
});
