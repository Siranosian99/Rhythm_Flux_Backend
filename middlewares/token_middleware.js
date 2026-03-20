import jwt from "jsonwebtoken";
    export function authMiddleware(req, res, next) {
    // const authHeader = req.headers.authorization;

    // if (!authHeader) {
    //     return res.status(401).json({ message: "No token" });
    // }

    // const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2OWJkMzAxMWRjZjM5MTRmZjlkZTBlNDIiLCJlbWFpbCI6InNpcmFub3MxOTk5QGdtYWlsLmNvbSIsImlzVmVyaWZpZWQiOmZhbHNlLCJpYXQiOjE3NzQwMDYyOTQsImV4cCI6MTc3NDYxMTA5NH0.BiVfndGRu8aDXNOFxpzrchS9_6X_0mdXN76M0uS3anM", process.env.REFRESH_KEY);
        req.user = decoded;
        console.log(req.user)
        next();
    } catch (error) {
        return res.status(401).json({ message: `Token expired or invalid ${error}-----` });
    }
    }