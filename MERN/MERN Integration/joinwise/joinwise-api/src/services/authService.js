import bcrypt from "bcryptjs";
import User from "../models/User.js";

export async function registerUser({ name, email, password }) {
  const normalizedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();

  // Check whether an account already exists with this email.
  const existingUser = await User.findOne({
    email: normalizedEmail
  });

  if (existingUser) {
    const error = new Error("An account with this email already exists");
    error.statusCode = 409;
    throw error;
  }

  // Hash the password before storing anything in MongoDB.
  const passwordHash = await bcrypt.hash(password, 12);

  try {
    const user = await User.create({
      name: normalizedName,
      email: normalizedEmail,
      passwordHash
    });

    // Return only fields safe for the registration response.
    return {
      id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt
    };
  } catch (error) {
    // Handles concurrent registrations for the same unique email.
    if (error.code === 11000) {
      const duplicateError = new Error(
        "An account with this email already exists"
      );

      duplicateError.statusCode = 409;
      throw duplicateError;
    }

    throw error;
  }
}