export const jwtConfig = {
  secret: process.env.JWT_SECRET || "defaultSecret",
  expiresIn: "1h",
};
