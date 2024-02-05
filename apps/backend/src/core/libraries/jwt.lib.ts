import jwt from "express-jwt";

export default jwt({
  secret: config.jwt_secret,
  credentialsRequired: false,
  algorithms: ["HS256"],
});
