import validation from "../utils/validation.js";
export default (req, res, next) => {
  if (req.url === "/api/register") {
    const { error } = validation.registerSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        status: 400,
        message: error.details[0].message,
      });
    }
  }

  else if (req.url === "/api/login") {
    const { error } = validation.loginSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        status: 400,
        message: error.details[0].message,
      });
    }
  }

  return next();
};
