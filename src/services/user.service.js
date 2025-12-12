import User from "../models/user.model.js";

export const UserService = {
  async getALl() {
    const users = await User.findAll();
    return users;
  },
  async getById(id) {
    const user = await User.findByPk(id);
    return user;
  },
  async create(data) {
    const user = await User.create(data);
    return data;
  },
  async update(id, data) {
    const user = await User.findByPk(id);
    if (!user) return null;

    await user.update(data);
    return user;
  },
  async delete(id) {
    const user = await User.findByPk(id);
    if (!user) return null;

    await user.destroy();
    return user;
  },
};
