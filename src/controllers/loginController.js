const userModel = require("../models/user");

exports.getLoginPage = (req, res) => {
  res.render("login", { error: null });
};

exports.postLogin = async (req, res) => {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email, password });
  if (!user) {
    return res.render("login", { error: "Invalid credentials" });
  }
  return res.render("success", { email });
};

exports.getForgotPassword = (req, res) => {
  res.render("forgot-password");
};
