import { DateFilterInput } from "@exiry/core/@types/date.gql";
import type {
  PaginationCursor,
  PaginationOffset,
} from "@exiry/core/@types/pagination.gql";
import db from "@exiry/core/models/db";
import { RequestedFieldsData } from "@exiry/utils/graphql.utils";
import { ComparisonInput } from "@main/app/support-module/contracts/@type";
import { format } from "date-fns";
import type { WhereOptions } from "sequelize";
import {
  Model,
  ModelCtor,
  Op,
  Order,
  Sequelize,
  WhereAttributeHash,
} from "sequelize";
import { Attributes, InferAttributes } from "sequelize/types/model";

/**
 * Trims spacing, tabs and new line from SQL string
 * for better network performance
 * @param {string} sql SQL query with no comments
 * @returns {string} Pure SQL string
 */
export function trimSQLString(sql: string | readonly string[]): string {
  let str: string = Array.isArray(sql) ? sql.join(" ") : (sql as string);
  return str
    .replace(/\t/g, "")
    .replace(/\n/g, " ")
    .replace(/\s\s+/g, " ")
    .trim();
}

interface WhereAttributeDateInput extends WhereAttributeHash {
  [key: string]: Date | null;
}

export function handleDateFilterInput(
  input: DateFilterInput,
  dateOnly: boolean = false,
  key?: string
) {
  const { operator, date_1, date_2 } = input as DateFilterInput;
  let value = {} as WhereAttributeDateInput;
  if (operator === "IS_BETWEEN") {
    if (dateOnly) {
      const t = [];
      if (date_1) {
        t.push(
          db.where(db.literal(`CAST(${key} AS DATE)`), {
            [Op.gte]: db.literal(
              `CAST('${format(date_1, "yyyy-MM-dd")}' AS DATE)`
            ),
          })
        );
      }
      if (date_2) {
        t.push(
          db.where(db.literal(`CAST(${key} AS DATE)`), {
            [Op.gte]: db.literal(
              `CAST('${format(date_2, "yyyy-MM-dd")}' AS DATE)`
            ),
          })
        );
      }
      return { [Op.and]: t };
    } else {
      value = {
        [Op.gte]: date_1,
        [Op.lte]: date_2,
      };
    }
  } else if (operator === "IS_SET") {
    value = { [Op.not]: null };
  } else if (operator === "IS_NOT_SET") {
    value = { [Op.is]: null };
  } else if (date_1) {
    const ops = {
      IS_EQUAL_TO: Op.eq,
      IS_NOT_EQUAL_TO: Op.ne,
      IS_AFTER: Op.gt,
      IS_BEFORE: Op.lt,
      IS_AFTER_OR_EQUAL_TO: Op.gte,
      IS_BEFORE_OR_EQUAL_TO: Op.lte,
    };
    if (dateOnly) {
      return db.where(db.literal(`CAST(${key} AS DATE)`), {
        [ops[operator] || Op.eq]: db.literal(
          `CAST('${format(date_1, "yyyy-MM-dd")}' AS DATE)`
        ),
      });
    } else {
      value = { [ops[operator] || Op.eq]: date_1 };
    }
  } else {
    return;
  }

  return value;
}

/**
 * Check for the field DB name or return the given name if the same
 * @param name the Model attribute name
 * @param model the Model of Sequelize of the attribute
 * @param {boolean} [true] wrap if to wrap the return in Sequelize.col, default true
 * @returns a string with the DB name of the attributes or a wrapped version of it
 */
export function col(
  name: string,
  model: ModelCtor<Model>,
  wrap: boolean = true
) {
  const attrs = model?.rawAttributes || {};
  const field: string = attrs[name]?.field || name;
  if (wrap) return Sequelize.col(field);
  return field;
}

/**
 * Generate a Sequelize WhereOptions object with
 * the `sAttributes` fields in a OR SQL query example:
 * ```sql
 * (
      `User`.`email` LIKE 'search_term'
      OR `User`.`first_name` LIKE 'search_term'
    )
 * ```
 * @param search {string} the search string
 * @param sAttributes an array of the Sequelize Models
 * @returns a WhereOptions object for Sequelize
 */
export function handleSearchInput(
  search: string | null | undefined,
  sAttributes: string[]
): WhereOptions {
  if (!search) return {};
  const _search: { [key: string]: object } = {};
  for (const attribute of sAttributes) {
    _search[attribute] = { [Op.substring]: search };
  }
  return { [Op.or]: _search };
}

interface OrderBy {
  [key: string]: string | null | undefined;
}

/**
 * Generate a Sequelize Order object from the graphQL OrderBy object
 * @param orderBy OrderBy objet from graphQL
 * @returns a Order object for Sequelize
 */
export function handleOrder(
  orderBy?: OrderBy | null,
  // TODO ts :/
  options = {}
): Order {
  const dictionary = options.dictionary || {};
  const order: Order = [];
  if (orderBy) {
    for (let [key, value] of Object.entries(orderBy)) {
      const keys = Object.keys(dictionary);
      if (keys.includes(key)) {
        key = dictionary[key];
        //@ts-ignore
        order.push([...key, value]);
      } else {
        if (value) order.push([key, value]);
      }
    }
  }
  return order;
}

/**
 * `Experimental` Generates an object with limit and a where for Sequelize
 * Warning: Do no use if you have sorting
 * @param pagination GraphQL pagination object
 * @param model A Sequelize model instance
 * @returns an object with `limit` and a `where` for Sequelize
 */
export function handleCursorPaginationWhere(
  pagination: PaginationCursor,
  model: ModelCtor<Model>
) {
  const { after, before } = pagination;
  const limit = pagination.limit;
  let where: WhereOptions = {};
  if (after || before) {
    // Decode the cursor
    const inputCursor: string = after || before || "";
    try {
      const cursorString = Buffer.from(inputCursor, "base64").toString("ascii");
      const cursor = JSON.parse(cursorString);
      const cols = cursor[0].map((column: string) => col(column, model));
      const values = cursor[1].map((value: string) => db.escape(value));
      const op = before ? Op.lt : Op.gt;
      where = Sequelize.where(Sequelize.fn("", ...cols), {
        [op]: Sequelize.literal(`(${values.join(", ")})`),
      });
    } catch (error) {
      throw error;
    }
  }
  return { limit, where };
}

/**
 * Generates a limit and offset
 * @param pagination GraphQL pagination object
 * @param model A Sequelize model instance
 * @returns an object with `limit` and a `where` for Sequelize
 */
export function handleOffsetPagination(
  pagination: PaginationOffset | null | undefined
) {
  let limit: number | undefined;
  let offset: number | undefined;
  if (pagination) {
    offset = pagination.offset || undefined;
    limit = pagination.limit || undefined;
  }
  return { limit, offset };
}

export function handleAttributes<T extends Model>(
  attributes?: RequestedFieldsData,
  model?: ModelCtor<T>,
  additional?: Array<keyof T>
) {
  if (!attributes || attributes.fields.size === 0 || !model) {
    return additional;
  }

  const allowedAttributes = model.rawAttributes;
  const reqFields = Array.from(attributes.fields);

  const attrs = new Set([
    ...reqFields.filter((key) => !!allowedAttributes[key]),
    ...(additional || []),
  ]);
  if (attrs.size > 0) {
    return Array.from(attrs);
  }
  return undefined;
}

type Attrs<M extends Model> = keyof InferAttributes<M>;

export function toPlain<M extends Model>(
  response: M[]
): Record<Attrs<M>, any>[];

export function toPlain<M extends Model>(response: M): Record<Attrs<M>, any>;

export function toPlain<M extends Model>(response: M | M[]) {
  return Array.isArray(response)
    ? response.map(flattenDataValues)
    : flattenDataValues(response);
}

function flattenDataValues<M extends Model>({ dataValues }: M) {
  const flattenedObject = {} as Record<Attributes<M>, any>;
  const attributes = Object.keys(dataValues) as Attrs<M>[];
  attributes.forEach((key: Attributes<M>[number]) => {
    const dataValue = dataValues[key];

    if (
      Array.isArray(dataValue) &&
      dataValue[0] &&
      dataValue[0].dataValues &&
      typeof dataValue[0].dataValues === "object"
    ) {
      flattenedObject[key] = dataValues[key].map(flattenDataValues);
    } else if (
      dataValue &&
      dataValue.dataValues &&
      typeof dataValue.dataValues === "object"
    ) {
      flattenedObject[key] = flattenDataValues(dataValues[key]);
    } else {
      flattenedObject[key] = dataValues[key];
    }
  });

  return flattenedObject;
}

interface WhereAttributeComparisonInput extends WhereAttributeHash {
  [key: string]: number | null;
}
export function handleComparisonFilter(input: ComparisonInput) {
  const { operator, total } = input as ComparisonInput;
  let value = {} as WhereAttributeComparisonInput;
  console.log(operator, "operator");
  console.log(total, "total");

  if (!operator) return null;

  const ops = {
    EQUAL_TO: Op.eq,
    GREATER_THAN: Op.gt,
    LESS_THAN: Op.lt,
    GREATER_THAN_OR_EQUAL_TO: Op.gte,
    LESS_THAN_OR_EQUAL_TO: Op.lte,
  };

  value = { [ops[operator] || Op.eq]: total };

  return value;
}
