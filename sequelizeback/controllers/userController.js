const User = require("../models/user");
exports.createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

exports.getUsers = async (req, res) => {
  const users = await User.findAll();
  res.json(users);
};
exports.deleteUser = async (req, res) => {
  try {
    const id = req.params.id;

    const deleted = await User.destroy({
      where: { id },
    });

    if (!deleted) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: "Failed to delete user" });
  }
};
exports.editUser = async (req, res) => {
  try {
    const id = req.params.id;

    await User.update(req.body, {
      where: { id },
    });

    const updatedUser = await User.findByPk(id);

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(updatedUser);
  } catch (error) {
    res.status(500).json({ error: "Failed to update user" });
  }
};
