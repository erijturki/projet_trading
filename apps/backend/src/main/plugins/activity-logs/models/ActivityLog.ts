import { Model, Optional, DataTypes } from "sequelize";
import sequelize from "@exiry/core/models/db";

export interface ActivityLogAttributes {
  id: number;
  description: string;
  userId?: number | null;
  userName?: string | null;
  userEmail?: string | null;
  __typename?: "ActivityLog";
}

/**
 * We have to declare the {@type}Attributes to
 * tell Sequelize and TypeScript that the property id,
 * in this case, is optional to be passed at creation time
 */
export interface ActivityLogCreationAttributes
  extends Optional<ActivityLogAttributes, "id"> {}

export interface ActivityLogInstance
  extends Model<ActivityLogAttributes, ActivityLogCreationAttributes>,
    ActivityLogAttributes {
  createdAt?: Date;
  updatedAt?: Date;
}

const ActivityLog = sequelize.define<ActivityLogInstance>(
  "ActivityLog",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
      unique: true,
    },
    description: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    userId: {
      field: "user_id",
      type: DataTypes.INTEGER.UNSIGNED,
      allowNull: true,
    },
    userName: {
      field: "user_name",
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    userEmail: {
      field: "user_email",
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    __typename: {
      type: DataTypes.VIRTUAL,
      get: () => "ActivityLog",
      set: () => {
        throw new Error("Do not try to set the `__resolveType` value!");
      },
    },
  },
  {
    tableName: "activity_log",
  }
);

// Define the graphQL names
export const gqlNames: string[] = ["ActivityLog"];

export default ActivityLog;
