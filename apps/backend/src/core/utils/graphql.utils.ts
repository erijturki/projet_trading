import models from "../models";
import Sequelize from "sequelize";
import { GraphQLResolveInfo } from "graphql";
import graphqlFields from "graphql-fields";

const { Op } = Sequelize;

interface RequestedFieldsDataChildren {
  [key: string]: RequestedFieldsData;
}
export interface RequestedFieldsData {
  fields: Set<string>;
  children?: RequestedFieldsDataChildren;
}

/**
 * Clean the tree and returns
 * @param keys tree object from the `graphql-fields` NPM package
 * @returns a tree object
 */
const requestedFieldsCleaner = (keys: any) => {
  const data: RequestedFieldsData = {
    fields: new Set(),
  };
  for (const k in keys) {
    if (Object.keys(keys[k]).length === 0) {
      // If the object has no sub-keys, then return it's name
      data.fields.add(k);
    } else {
      if (!data.children) data.children = {};
      const _n = keys[k].nodes ? keys[k].nodes : keys[k];
      data.children[k] = requestedFieldsCleaner(_n);
    }
  }
  return data;
};

/**
 * Get the requested attributes from a graphql call
 * using the NPM package `graphql-fields`
 * @param {GraphQLResolveInfo} info The information object from resolver' function
 */
export function requestedFields(info: GraphQLResolveInfo) {
  const gqlFields = graphqlFields(info, {}, { processArguments: true });
  const node = gqlFields.nodes || gqlFields;
  return requestedFieldsCleaner(node);
}

export function getIncludesFields(
  requestedFields: RequestedFieldsData,
  search?: string
) {
  // Handle includes
  const include = [];
  for (const k in requestedFields)
    if (requestedFields[k] !== null) {
      // Let's upper case the first letter of the model
      let modelName = k.charAt(0).toUpperCase() + k.slice(1);
      // Setting arrays of to match schema and DB
      const a = models.gqlNames.a;
      const b = models.gqlNames.b;
      // Set the model name to the DB model name
      if (!models[modelName] && a.includes(modelName))
        modelName = b[a.indexOf(modelName)];
      if (!models[modelName]) continue;
      // Cleaning the fields of unexisting DB fields and checking for children
      const _fields = [];
      const children: {
        [key: string]: null | any;
      } = {};
      for (const fKey in requestedFields[k]) {
        const field = requestedFields[k]![fKey];
        if (
          field === null &&
          Object.keys(models[modelName].rawAttributes).includes(fKey)
        ) {
          _fields.push(fKey);
        } else if (field !== null && Object.keys(field).length) {
          children[fKey] = field;
        }
      }
      // Get the modal in a const
      const model = models[modelName];
      // Create the element to be includes
      const itemToInclude: any = {
        model,
        as: k,
        attributes: _fields.length > 0 ? _fields : null,
        include: getIncludesFields(children),
      };

      // Adding search
      if (search) {
        const searchWhere: { [key: string]: any } = {};
        const tblAttrs = model.rawAttributes;
        for (const attribute of Object.keys(tblAttrs)) {
          if (tblAttrs[attribute]._searchable !== false) {
            searchWhere[attribute] = { [Op.like]: `%${search}%` };
          }
        }
        itemToInclude.where = { [Op.or]: searchWhere };
      }

      // Get children includes
      include.push(itemToInclude);
    }
  return include;
}
