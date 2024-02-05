import Option, { OptionInstance } from "@exiry/core/models/Option.model";
import { dl_Options } from "@exiry/core/utils/options.utils";
import { RequestedFieldsData } from "@exiry/utils/graphql.utils";
import { handleAttributes } from "@exiry/utils/sql.utils";
import type { OptionInput, PublicOption } from "./@types";

export async function getData(
  attrs: RequestedFieldsData
): Promise<OptionInstance[]> {
  const attributes = handleAttributes(attrs, Option);
  return Option.findAll({ attributes });
}

export async function getPublicOptions(): Promise<PublicOption> {
  const result = await Option.findAll({
    where: { name: ["allowed-upload-types", "default_language"] },
    nest: true,
    raw: true,
  });
  const allowedUploadTypes = result.filter((el) => {
    return el.name === "allowed-upload-types";
  });
  const defaultLanguage = result.filter((el) => {
    return el.name === "default_language";
  });
  return {
    allowedUploadTypes: allowedUploadTypes[0]?.value,
    defaultLanguage: defaultLanguage[0]?.value,
  };
}

export async function handleOptions(data: OptionInput[]): Promise<void> {
  const promises: Promise<void>[] = [];
  for (const item of data) {
    console.log(item.name);
    promises.push(
      new Promise(async (resolve, reject) => {
        const option = await Option.findOne({
          attributes: ["id", "name"],
          where: { name: item.name },
        });
        if (option) {
          console.log("im hereee1", option);
          await option
            .update({ value: item.value })
            .then(() => resolve())
            .catch(reject);
          dl_Options.clear(item.name);
        } else {
          await Option.create({ name: item.name, value: item.value || null })
            .then(() => resolve())
            .catch(reject);
        }
      })
    );
  }
  await Promise.all(promises);
}
export async function getLogoData(
  attrs: RequestedFieldsData
): Promise<OptionInstance[]> {
  const attributes = handleAttributes(attrs, Option);

  return await Option.findAll({
    where: { name: ["logo_light", "logo_dark"] },
    attributes,
    nest: true,
    raw: true,
  });
}
