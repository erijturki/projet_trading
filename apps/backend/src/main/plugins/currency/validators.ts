import Joi from "joi";

interface UpdateCurrencySchema {
  name?: string;
  symbol?: string;
  decimals?: number;
}

export const updateCurrency = Joi.object<UpdateCurrencySchema>().keys({
  name: Joi.string().trim(),
  symbol: Joi.string().trim(),
  decimals: Joi.number(),
});
