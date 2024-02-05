import Option, { OptionInstance } from "@exiry/core/models/Option.model";
import DataLoader from "dataloader";
import QuickLRU from "quick-lru";
import Country from "../models/Country.model";

export const dl_Options = new DataLoader<string, OptionInstance | null>(
  async (names: readonly string[]) => {
    const options = await Option.findAll({
      attributes: ["name", "value"],
      where: { name: names },
    });

    return names.map((name) => {
      const option = options.find((option) => option.name === name);
      return option || null;
    });
  },
  {
    cacheMap: new QuickLRU({ maxSize: 25 }),
  }
);

/**
 * Return an option from the database table Options
 * @param {string} name option name
 * @returns {string} option value
 */

type AvailableOptionFormat = "string" | "boolean" | "float" | "int";
type OptionType<T> = T extends "boolean"
  ? boolean
  : T extends "float" | "int"
  ? number
  : string;

/**
 * Get a single option from the database table Options
 *
 * @param {string} name is the name of the option to look at
 * @returns the option in string value or a null
 */
export async function getOption(name: string): Promise<string | null>;

/**
 * Get a single option from the database table Options
 *
 * @param {string} name  is the name of the option to look at
 * @param {AvailableOptionFormat} format optional - can be `string`, `boolean`, `float` or `int`. Uses formatter or parsers to force the format on the string gotten from the database
 * @returns the option parsed value or a null
 */
export async function getOption<T extends AvailableOptionFormat>(
  name: string,
  format?: T
): Promise<OptionType<T> | null>;

export async function getOption<T extends AvailableOptionFormat>(
  name: string,
  format?: T
): Promise<OptionType<T> | null> {
  // Validate input
  if (!name) return null;

  // Get the option
  const option = await dl_Options.load(name);

  const optionValue = option?.value || "";
  let value: any = optionValue;

  switch (format) {
    case "boolean":
      value = optionValue==="true";
    case "float":
      value = parseFloat(optionValue);
    case "int":
      value = parseInt(optionValue);
  }

  return (value as OptionType<T>) || null;
}

type Options<T extends readonly string[]> = { [K in keyof T]: string | null };

/**
 * Return an array of options' value from the database table Options
 * @param names options name
 * @returns array of options' values
 */
export async function getOptions<T extends readonly string[]>(
  ...names: T
): Promise<Options<T>> {
  // Get the options
  const options = await dl_Options.loadMany(names);

  return names.map((name) => {
    const option = options.find(
      (option) => option?.name === name
    ) as OptionInstance | null;
    return option?.value || null;
  }) as Options<T>;
}

export async function getFormattedAddress(): Promise<string> {
  const [street, city, countryId, zip] = await getOptions(
    "business_address_street",
    "business_address_city",
    "business_address_country_id",
    "business_address_zip"
  );

  let addressParts: string[] = [];

  if (street) addressParts.push(street);
  if (city) addressParts.push(city);

  if (countryId) {
    const country = await Country.findByPk(countryId, { attributes: ["iso2"] });
    if (country?.iso2) addressParts.push(country.iso2);
  }

  if (zip) addressParts.push(zip);

  return addressParts.join(", ");
}
