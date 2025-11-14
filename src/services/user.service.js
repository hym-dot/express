import User from '../models/user.model.js';

export default {
  getAll: () => User.find(),
  getById: (id) => User.findById(id),
  create: (data) => User.create(data),
  update: (id, data) => User.findByIdAndUpdate(id, data, { new: true }),
  remove: (id) => User.findByIdAndDelete(id),
};
