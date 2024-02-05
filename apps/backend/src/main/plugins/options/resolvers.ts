import type { Context } from "@exiry/core/@types/context";
import { requestedFields } from "@exiry/utils/graphql.utils";
import { GraphQLResolveInfo } from "graphql";
import type { MutationUpdateOptionsArgs } from "./@types";
import * as helper from "./helpers";

const resolvers = {
  Query: {
    async options(
      _: unknown,
      _a: unknown,
      _c: Context,
      info: GraphQLResolveInfo
    ) {
      const attributes = requestedFields(info);
      console.log(attributes);
      return helper.getData(attributes);
    },
    async logoOptions(
      _: unknown,
      _a: unknown,
      _c: Context,
      info: GraphQLResolveInfo
    ) {
      const attributes = requestedFields(info);
      console.log(attributes);
      return helper.getLogoData(attributes);
    },
    async publicOptions() {
      return helper.getPublicOptions();
    },
  },
  Mutation: {
    async updateOptions(
      _: any,
      { data }: MutationUpdateOptionsArgs,
      ctx: Context,
      info: GraphQLResolveInfo
    ) {
      const attributes = requestedFields(info);
      await helper.handleOptions(data);
      return helper.getData(attributes);
    },
  },
};

export default resolvers;
