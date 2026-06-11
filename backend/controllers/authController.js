import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


// ================= REGISTER USER =================
export const registerUser = async (req, res) => {
  try {

    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        msg: "All fields are required",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        msg: "User already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      msg: "User Registered Successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      msg: error.message
    });

  }
};


// ================= LOGIN USER =================
export const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        msg: "User does not exist"
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {

      return res.status(400).json({
        success: false,
        msg: "Invalid credentials"
      });

    }

    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({

      success: true,
      msg: "Login successful",
      token,

      user: {
        id: user._id,
        username: user.username,
        email: user.email
      }

    });

  }

  catch (error) {

    res.status(500).json({
      success: false,
      msg: error.message
    });

  }

};


// ================= GET USERS =================
export const getUsers = async (req, res) => {

  try {

    const users = await User.find()
      .select("-password");

    res.status(200).json({
      success: true,
      users
    });

  }

  catch (error) {

    res.status(500).json({
      success: false,
      msg: error.message
    });

  }

};


// ================= UPDATE USER =================
export const updateUser = async (req, res) => {

  try {

    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true
      }
    ).select("-password");


    if (!updatedUser) {

      return res.status(404).json({
        success: false,
        msg: "User not found"
      });

    }

    res.status(200).json({

      success: true,
      msg: "User updated successfully",
      updatedUser

    });

  }

  catch (error) {

    res.status(500).json({
      success: false,
      msg: error.message
    });

  }

};


// ================= DELETE USER =================
export const deleteUser = async (req, res) => {

  try {

    const deletedUser = await User.findByIdAndDelete(
      req.params.id
    );

    if (!deletedUser) {

      return res.status(404).json({
        success: false,
        msg: "User not found"
      });

    }

    res.status(200).json({

      success: true,
      msg: "User deleted successfully"

    });

  }

  catch (error) {

    res.status(500).json({
      success: false,
      msg: error.message
    });

  }

};