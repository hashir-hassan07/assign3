import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { createUser, findUserByEmail } from "../models/userModel.js";

function signAuthToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: "7d" },
  );
}

/**
 * Registers a new user account and returns a signed JWT token.
 */
export async function signup(request, response, next) {
  try {
    const name = typeof request.body.name === "string" ? request.body.name.trim() : "";
    const email = typeof request.body.email === "string" ? request.body.email.trim().toLowerCase() : "";
    const password = request.body.password;

    if (
      !name ||
      name.length > 100 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof password !== "string" ||
      password.length < 8
    ) {
      return response.status(400).json({
        message: "Enter your name, a valid email address, and a password of at least 8 characters.",
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await createUser({ name, email, passwordHash });
    const token = signAuthToken(user);
    response.status(201).json({ token, user });
  } catch (error) {
    if (error.code === "23505") {
      return response.status(409).json({ message: "An account with that email already exists." });
    }
    next(error);
  }
}

/**
 * Authenticates an existing user and returns a signed JWT token.
 */
export async function login(request, response, next) {
  try {
    const { email, password } = request.body;
    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
      return response.status(400).json({ message: "Email and password are required." });
    }

    const user = await findUserByEmail(email.trim().toLowerCase());
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
      return response.status(401).json({ message: "That email and password don’t look right." });
    }

    const safeUser = { id: user.id, name: user.name, email: user.email };
    const token = signAuthToken(safeUser);
    response.json({ token, user: safeUser });
  } catch (error) {
    next(error);
  }
}
