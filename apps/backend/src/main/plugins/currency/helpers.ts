import Option from "@exiry/core/models/Option.model";
import {
  handleAttributes,
  handleSearchInput,
} from "@exiry/core/utils/sql.utils";
import { RequestedFieldsData } from "@exiry/utils/graphql.utils";
import { Op } from "sequelize";
import { QueryCurrenciesArgs } from "./@types";
import { Currency } from "./models";
import {
  CurrencyAttributes,
  CurrencyCreationAttributes,
  CurrencyInstance,
} from "./models/Currency.model";

interface DataArgs extends QueryCurrenciesArgs {
  attributes?: RequestedFieldsData;
}
export async function getAllCurrencies(
  options: DataArgs,
  count?: boolean
): Promise<CurrencyInstance[]> {
  const { search } = options;

  // Handlers
  const attributes = handleAttributes(options.attributes, Currency);
  const sAttributes = ["name", "symbol", "decimals"];
  const whereSearch = handleSearchInput(search, sAttributes);

  // Render the options
  const sqOpts = {
    attributes,

    where: {
      [Op.and]: [whereSearch],
    },
  };

  return Currency.findAll(sqOpts);
}
export async function createCurrency(input: CurrencyCreationAttributes) {
  return Currency.create(input);
}

export async function updateCurrency(
  id: number,
  input: Partial<Omit<CurrencyAttributes, "id">>
) {
  return Currency.update(input, { where: { id } });
}

export async function deleteCurrency(id: number) {
  return Currency.destroy({ where: { id } });
}

export async function toggleCurrencyBlocked(id: number) {
  const bbb = await Currency.findByPk(id, {
    attributes: ["id", "isBlocked"],
  });
  if (!bbb) throw new Error(`No currency  found with the UID: ${id}`);
  await bbb.update({ isBlocked: !bbb.isBlocked });
  return !bbb.isBlocked;
}

export async function getCurrenciesExchangeRates() {
  const currencies = await Currency.findAll({
    where: { isBlocked: false },
    attributes: ["id", "name", "symbol"],
  });
  const slugs = currencies.map((c) => `exchange_${c.symbol.toLowerCase()}`);
  const options = await Option.findAll({ where: { name: slugs } });
  return currencies.map((currency) => {
    const option = options.find(
      (option) => option.name === `exchange_${currency.symbol.toLowerCase()}`
    );
    return {
      id: `exchange_${currency.symbol.toLowerCase()}`,
      value: option?.value ? parseFloat(option.value) : 0,
      name: currency.name,
    };
  });
}
