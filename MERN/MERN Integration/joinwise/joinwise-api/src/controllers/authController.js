import { registerUser } from "../services/authService.js";

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body ?? {};

    // Check field types before using string methods.
    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required"
      });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if (cleanName.length < 2 || cleanName.length > 60) {
      return res.status(400).json({
        success: false,
        message: "Name must contain 2–60 characters"
      });
    }

    if (cleanEmail.length > 254 || !isValidEmail(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: "Enter a valid email address"
      });
    }

    // This is the registration topic's password policy.
    // More advanced password security will be covered later.
    if (password.length < 8 || password.length > 72) {
      return res.status(400).json({
        success: false,
        message: "Password must contain 8–72 characters"
      });
    }

    const user = await registerUser({
      name: cleanName,
      email: cleanEmail,
      password
    });

    return res.status(201).json({
      success: true,
      message: "Registration successful",
      data: user
    });
  } catch (error) {
    next(error);
  }
}