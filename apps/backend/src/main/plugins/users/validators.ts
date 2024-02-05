import Joi from "joi";

const PhoneJoi = Joi.extend(require("joi-phone-number"));

export const id = Joi.number()
  .integer()
  .greater(0)
  .message("Must be a valid ID.")
  .label("User ID");

export const email = Joi.string()
  .email()
  .min(8)
  .max(254)
  .trim()
  .lowercase()
  .label("email");

export const lastName = Joi.string().min(3).max(50).trim().label("lastName");

export const firstName = Joi.string().max(100).trim().label("firstName");

export const phoneNumber = PhoneJoi.string()
  .phoneNumber()
  .trim()
  .label("Phone number");

export const password = Joi.string()
  .min(8)
  .max(100)
  .regex(/^(?=.*?[a-z])(?=.*?\d).*$/)
  .message("Must have at least one digit.")
  .label("Password");

export const roleId = Joi.number()
  .integer()
  .greater(0)
  .message("Must be a valid ID.")
  .label("Role ID");

export const isActive = Joi.bool()
  .label("is Active")
  .messages({ "any.only": "Must be a boolean." });

export const signUp = Joi.object().keys({
  email,
  firstName,
  lastName,
  password,
});

export const direction = Joi.string().valid("LTR", "RTL");

export const language = Joi.string().valid(
  "fr_CA",
  "fr_FR",
  "en_CA",
  "en_US",
  "en_GB",
  "ar_TN"
);

export const updateMyProfile = Joi.object().keys({
  email,
  firstName,
  lastName,
  phoneNumber,
  language,
});

export const createUser = Joi.object().keys({
  firstName: firstName.required(),
  lastName: lastName.required(),
  title: Joi.string().trim(),
  email: email.required(),
  phoneNumber,
  roleId,
  isActive,
  language,
  direction,
});

export const updateUser = Joi.object().keys({
  id: id.required(),
  lastName,
  title: Joi.string().trim(),
  email,
  phoneNumber,
  roleId,
  isActive,
  language,
  direction,
});

export const signIn = Joi.object().keys({
  email: email.required(),
  password: password.required(),
});

export const updateMyPassword = Joi.object().keys({
  oldPassword: password.required(),
  newPassword: password.required(),
});
