import { UserController } from "../controllers/user.controller.js";
import { upload } from "../services/storage.service.js";
import { Router } from "express";
import { userSchema } from "../validators/user.validator.js";
import { validate } from "../middlewares/validate.middleware.js";

const router = Router();

router.get("/", UserController.getAll);
router.get("/:id", UserController.getById);
router.post(
  "/",
  upload.single("foto"),
  validate(userSchema),
  UserController.create
);
router.patch(
  "/:id",
  upload.single("foto"),
  validate(userSchema),
  UserController.update
);
router.delete("/:id", UserController.delete);

export default router;
