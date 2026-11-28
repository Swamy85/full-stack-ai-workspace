import bcrypt from "bcryptjs";
import User from "../models/User.js";

export async function loginUser({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();

  // passwordHash is excluded by default, so explicitly select it.
  const user = await User.findOne({
    email: normalizedEmail
  }).select("+passwordHash");

  // Use the same message for an unknown email and wrong password.
  if (!user) {
    return null;
  }

  const isMatch = await bcrypt.compare(
    password,
    user.passwordHash
  );

  if (!isMatch) {
    return null;
  }

  // Never return the password hash to the controller or frontend.
  return {
    id: user._id,
    name: user.name,
    email: user.email
  };
}