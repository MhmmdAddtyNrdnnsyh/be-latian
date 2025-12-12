import { UserService } from "../services/user.service.js";
import {
  uploadBufferToS3,
  deleteBufferFromS3,
} from "../services/upload.service.js";
import dotenv from "dotenv";
dotenv.config();

export const UserController = {
  async getAll(req, res) {
    try {
      const users = await UserService.getALl();
      if (users.length === 0) return res.error("User Data Is Empty", 404);
      res.success("Success to get user data", users);
    } catch (error) {
      res.error(error.message, 500);
    }
  },
  async getById(req, res) {
    try {
      const user = await UserService.getById(req.params.id);
      if (!user) return res.error("User data not found", 404);
      res.success("success to get user data", user);
    } catch (error) {
      res.error(error.message, 500);
    }
  },
  async create(req, res) {
    try {
      const validated = req.body;
      let fotoKey = null;
      let fotoUrl = null;
      if (!req.file) return res.error("Photo Is Required", 400);
      fotoKey = `uploads/${Date.now()}-${req.file.originalname}`;
      await uploadBufferToS3(req.file.buffer, req.file.mimetype, fotoKey);
      fotoUrl = `https://${process.env.AWS_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${fotoKey}`;
      const user = await UserService.create({
        ...validated,
        fotoKey,
        fotoUrl,
      });
      return res.created("user data created", user);
    } catch (error) {
      res.error(error.message, 500);
    }
  },
  async update(req, res) {
    try {
      const validated = req.body;
      const user = await UserService.getById(req.params.id);
      if (!user) return res.error("User data not found", 404);
      let fotoKey = user.fotoKey;
      let fotoUrl = user.fotoUrl;
      if (req.file) {
        if (user.fotoKey) {
          await deleteBufferFromS3(user.fotoKey);
        }
        fotoKey = `uploads/${Date.now()}-${req.file.originalname}`;
        await uploadBufferToS3(req.file.buffer, req.file.mimetype, fotoKey);
        fotoUrl = `https://${process.env.AWS_BUCKET}.s3.${process.env.AWS_REGION}.amazonaws.com/${fotoKey}`;
      }
      const userUpdate = await UserService.update(req.params.id, {
        ...validated,
        fotoKey,
        fotoUrl,
      });
      res.updated("user update success", userUpdate);
    } catch (error) {
      res.error(error.message);
    }
  },
  async delete(req, res) {
    try {
      const user = await UserService.getById(req.params.id);
      if (!user) return res.error("user data not found", 404);
      if (user.fotoKey) {
        await deleteBufferFromS3(user.fotoKey);
      }
      await UserService.delete(req.params.id);
      res.deleted("success to delete user data");
    } catch (error) {
      res.error(error.message, 500);
    }
  },
};
