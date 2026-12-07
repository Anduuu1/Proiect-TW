
import jwt from "jsonwebtoken";

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  // Verificăm dacă există un token în header.
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      error: "Autentificare necesară.",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ID-ul utilizatorului este preluat exclusiv din token.
    req.user = {
      id: Number(decoded.sub),
      email: decoded.email,
    };

    next();
  } catch (error) {
    return res.status(401).json({
      error: "Token invalid sau expirat.",
    });
  }
}
