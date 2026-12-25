import jwt from "jsonwebtoken";

/**
 * Protects private routes by verifying the Bearer JWT token from the Authorization header.
 */
export function requireAuth(request, response, next) {
  const authorization = request.headers.authorization;
  const token = authorization?.startsWith("Bearer ") ? authorization.slice(7) : null;
  if (!token) {
    return response.status(401).json({ message: "Please sign in to continue." });
  }

  try {
    request.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    response.status(401).json({ message: "Your session has expired. Please sign in again." });
  }
}
