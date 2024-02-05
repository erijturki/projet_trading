import Sequelize from "sequelize";
import { ActivityLog } from "./models";
import { ActivityLogInstance } from "./models/ActivityLog";
import { User } from "@main/plugins/users/models";
import { RequestedFieldsData } from "@exiry/utils/graphql.utils";
import {
  handleAttributes,
  handleOrder,
  handleOffsetPagination,
  handleSearchInput,
  handleDateFilterInput,
} from "@exiry/utils/sql.utils";
import { UserInstance } from "@main/plugins/users/models/User.model";
import type { Nodes } from "@exiry/core/@types/graphql";
import type { WhereOptions } from "sequelize";
import type { QueryActivityLogsArgs } from "./@types";

const { Op } = Sequelize;

interface DataArgs extends QueryActivityLogsArgs {
  attributes?: RequestedFieldsData;
}

export async function getData(
  options: DataArgs
): Promise<Nodes<ActivityLogInstance>> {
  const { date, search, pagination, orderBy } = options;

  const whereFilters: WhereOptions<ActivityLogInstance> = {};
  if (date) {
    whereFilters.createdAt = handleDateFilterInput(date);
  }

  // Handlers
  const order = handleOrder(orderBy);
  const { limit, offset } = handleOffsetPagination(pagination);
  const attributes = handleAttributes(options.attributes, ActivityLog);
  const sAttributes = ["description"];
  const whereSearch = handleSearchInput(search, sAttributes);

  const data = await ActivityLog.findAndCountAll({
    include: [
      {
        model: User,
        as: "author",
      },
    ],
    where: { [Op.and]: [whereSearch, whereFilters] },
    order,
    limit,
    offset,
    attributes,
  });

  return {
    totalCount: data.count,
    nodes: data.rows || null,
  };
}

/**
 * Create an ActivityLog and save it to the database
 * @param {string} description Description of the activity to be described, limited to 255 characters
 * @param {number} userId The User ID, not required if the action is executed by an unknown
 * @returns {boolean} returns true/false for success
 */
export async function createActivityLog(
  description: string,
  userId?: number
): Promise<boolean> {
  if (!description) {
    throw new Error("createActivityLog: `description` is required.");
  }

  let user: UserInstance | null = null;
  if (typeof userId === "number") {
    user = await User.findOne({
      where: { id: userId },
      attributes: ["id", "email", "firstName", "lastName"],
    });
  }

  let userName: string | null = null;
  if (user) {
    userName = user.firstName + " " + user.lastName;
  }

  const data = {
    description,
    userEmail: user?.email || null,
    userName,
    userId: user?.id || null,
  };

  try {
    await ActivityLog.create(data);
    return true;
  } catch (error) {
    catchError(error);
    return false;
  }
}
