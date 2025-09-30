const { validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user");

const JWT_SECRET = process.env.JWT_SECRET;

exports.registerLearner = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ success: false, errors: errors.array() });

    const { name, email, password, mobile, targetExam, preferredLanguage } =
      req.body;

    const existing = await userModel.findByEmail(email);
    if (existing)
      return res
        .status(409)
        .json({ success: false, message: "Email already registered" });

    const userId = await userModel.createUser({
      role: "learner",
      name,
      email,
      password,
      mobile,
      targetExam,
      preferredLanguage,
    });

    const token = jwt.sign({ id: userId, role: "learner" }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res
      .status(201)
      .json({
        success: true,
        message: "Registration successful",
        userId,
        token,
      });
  } catch (err) {
    next(err);
  }
};

exports.registerEducator = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ success: false, errors: errors.array() });

    const {
      name,
      email,
      password,
      mobile,
      subjects,
      qualification,
      experience,
      bio,
    } = req.body;

    const existing = await userModel.findByEmail(email);
    if (existing)
      return res
        .status(409)
        .json({ success: false, message: "Email already registered" });

    const userId = await userModel.createUser({
      role: "educator",
      name,
      email,
      password,
      mobile,
      subjects,
      qualification,
      experience,
      bio,
    });

    const token = jwt.sign({ id: userId, role: "educator" }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res
      .status(201)
      .json({
        success: true,
        message: "Educator registration successful",
        userId,
        token,
      });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res.status(400).json({ success: false, errors: errors.array() });

    const { email, password, role } = req.body;
    const user = await userModel.findByEmail(email);
    if (!user || user.role !== role)
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok)
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ success: true, token, userId: user.id });
  } catch (err) {
    next(err);
  }
};
