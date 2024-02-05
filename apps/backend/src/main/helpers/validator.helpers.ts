import Joi from "joi";

export const JoiID = Joi.number()
  .integer()
  .greater(0)
  .message("Must be a valid ID.");

export const JoiEmail = Joi.string().email().min(8).max(254).trim().lowercase();

export const joiSlug = Joi.string()
  .regex(/^[a-z0-9-]+$/, { name: "must be a valid slug" })
  .trim();

export const joiColor = Joi.string()
  .trim()
  .regex(/^#[A-Fa-f0-9]{6}|^#[A-Fa-f0-9]{3}|/, {
    name: "must be a valid color",
  });
