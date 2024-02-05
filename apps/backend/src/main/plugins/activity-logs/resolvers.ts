import * as helper from "./helpers";
import { requestedFields } from "@exiry/utils/graphql.utils";
import { GraphQLResolveInfo } from "graphql";
import type { Context } from "@exiry/core/@types/context";
import type { QueryActivityLogsArgs } from "./@types";

const resolvers = {
  Query: {
    async activityLogs(
      _: any,
      args: QueryActivityLogsArgs,
      ctx: Context,
      info: GraphQLResolveInfo
    ) {
      const attributes = requestedFields(info);
      return helper.getData({ ...args, attributes });
    },
  },
};

export default resolvers;
