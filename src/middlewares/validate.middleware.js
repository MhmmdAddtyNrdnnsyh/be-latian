import { ZodError } from "zod";

export const validate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    if (error instanceof ZodError) {
      const formatted = error.issues.map((err) => ({
        field: err.path[0],
        message: err.message,
      }));

      return res.status(400).json({
        status: false,
        errors: formatted,
      });
    }

    return res.status(500).json({
      status: false,
      message: error.message,
    });
  }
};
