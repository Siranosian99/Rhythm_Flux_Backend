import jwt from "jsonwebtoken";
export async function authMiddleware(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ message: "No token" });
    // console.log(`token isnt here fuck you ${token}`);
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;
    // console.log(req.user);

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid token" });
    console.log(error);
  }
}
