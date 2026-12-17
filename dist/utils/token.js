import jwt from "jsonwebtoken";
const jwt_secret = process.env.JWT_SECRET || "6ad85efd-5d84-83ea-bd4f-1bce06e19060";
export const generateToken = (payload) => {
    return jwt.sign(payload, jwt_secret, { expiresIn: "1h" });
};
const getSecret = () => {
    const secret = process.env.JWT_SECRET;
    if (!secret)
        throw new Error("JWT_SECRET manquant dans le .env");
    return secret;
};
export const signToken = (payload) => {
    return jwt.sign(payload, getSecret(), {
        expiresIn: (process.env.JWT_EXPIRES_IN ?? "7d")
    });
};
export const verifyToken = (token) => {
    const decoded = jwt.verify(token, getSecret());
    if (typeof decoded === "string") {
        throw new Error("payload JWT invalid");
    }
    const sub = Number(decoded.sub);
    const id = Number(decoded.id);
    if (!Number.isInteger(sub) || sub <= 0 || !Number.isInteger(id) || id <= 0 || typeof decoded.role !== "string") {
        throw new Error("claims JWT invalides");
    }
    return { sub, id, role: decoded.role };
};
export class AppError extends Error {
    status;
    code;
    constructor(message, status, code) {
        super(message);
        this.name = "AppError";
        this.status = status;
        this.code = code;
    }
}
//# sourceMappingURL=token.js.map