import sequelize from "@exiry/core/models/db";
import { CustomerContact_Instance } from "@main/app/support-module/customer/models/CustomerContact.model";
import { UserRoleInstance } from "@main/plugins/accesses/models/UsersRole.model";
import { DataTypes, Model, Optional } from "sequelize";

export interface UserAttributes {
  id: number;
  email: string | null;
  archivedEmail?: string | null;
  phoneNumber?: string | null;
  password: string;
  firstName?: string | null;
  lastName?: string | null;
  title?: string | null;
  profileImage?: string | null;
  language?: string | null;
  direction?: string | null;
  isAdmin?: boolean;
  isActive?: boolean;
  isEmailValid?: boolean;
  roleId?: number | null;
  lastIp?: string | null;
  lastLogin?: Date | null;
  lastLoginAgent?: string | null;
  lastPasswordChange?: Date | null;
  newPassKey?: string | null;
  newPassKeyRequestedAt?: Date | null;
  newPassKeyRequestedIp?: string | null;
  newPassKeyRequestedAgent?: string | null;
  emailActivationKey?: string | null;
  emailActivatedAt?: Date | null;
  mode?: string | null;
  __typename?: "User";
}

/**
 * We have to declare the {@type}Attributes to
 * tell Sequelize and TypeScript that the property id,
 * in this case, is optional to be passed at creation time
 */
export interface UserCreationAttributes
  extends Optional<UserAttributes, "id"> {}

export interface UserInstance
  extends Model<UserAttributes, UserCreationAttributes>,
    UserAttributes {
  CustomerContact?: CustomerContact_Instance;
  contacts?: UserInstance;
  role: UserRoleInstance;
  createdAt?: Date;
  updatedAt?: Date;
}

const User = sequelize.define<UserInstance>(
  "User",
  {
    id: {
      type: DataTypes.INTEGER.UNSIGNED,
      primaryKey: true,
      allowNull: false,
      autoIncrement: true,
      unique: true,
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: true,
      unique: true,
      defaultValue: null,
    },
    archivedEmail: {
      type: DataTypes.STRING(100),
      allowNull: true,
      defaultValue: null,
      field: "archived_email",
    },
    phoneNumber: {
      type: DataTypes.STRING(100),
      field: "phone_number",
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    firstName: {
      type: DataTypes.STRING(100),
      field: "first_name",
      set(v: string) {
        this.setDataValue(
          "firstName",
          v.slice(0, 1).toUpperCase() + v.slice(1).toLowerCase()
        );
      },
    },
    lastName: {
      type: DataTypes.STRING(100),
      field: "last_name",
      set(v: string) {
        this.setDataValue("lastName", v.toUpperCase());
      },
    },
    profileImage: {
      type: DataTypes.STRING(200),
      field: "profile_image",
    },
    language: {
      type: DataTypes.STRING(5),
      defaultValue: "fr_FR",
      allowNull: true,
    },
    direction: {
      type: DataTypes.STRING(3),
      defaultValue: null,
      allowNull: true,
    },
    isAdmin: {
      field: "is_admin",
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    isActive: {
      field: "is_active",
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    isEmailValid: {
      field: "is_email_valid",
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    roleId: {
      type: DataTypes.INTEGER({ decimals: 3 }).UNSIGNED,
      field: "role_id",
      allowNull: true,
    },
    lastIp: {
      type: DataTypes.STRING(32),
      field: "last_ip",
      allowNull: true,
    },
    lastLogin: {
      type: DataTypes.DATE,
      field: "last_login",
      allowNull: true,
    },
    lastLoginAgent: {
      type: DataTypes.STRING,
      field: "new_pass_key_requested_agent",
      allowNull: true,
    },
    lastPasswordChange: {
      type: DataTypes.DATE,
      field: "last_password_change",
      allowNull: true,
    },
    newPassKey: {
      type: DataTypes.STRING(128),
      field: "new_pass_key",
      allowNull: true,
    },
    newPassKeyRequestedAt: {
      type: DataTypes.DATE,
      field: "new_pass_key_requested_at",
      allowNull: true,
    },
    newPassKeyRequestedIp: {
      type: DataTypes.STRING(32),
      field: "new_pass_key_requested_ip",
      allowNull: true,
    },
    newPassKeyRequestedAgent: {
      type: DataTypes.STRING,
      field: "new_pass_key_requested_agent",
      allowNull: true,
    },
    emailActivationKey: {
      type: DataTypes.STRING(128),
      field: "email_activation_key",
      allowNull: true,
    },
    emailActivatedAt: {
      type: DataTypes.DATE,
      field: "email_activated_at",
      allowNull: true,
    },
    title: {
      type: DataTypes.STRING(50),
      allowNull: true,
      defaultValue: null,
    },
    mode: {
      type: DataTypes.STRING(10),
      field: "mode",
      allowNull: false,
      defaultValue: "light",
    },
    __typename: {
      type: DataTypes.VIRTUAL,
      get: () => "User",
      set: () => {
        throw new Error("Do not try to set the `__typename` value!");
      },
    },
  },
  {
    tableName: "users",
  }
);

// Define the graphQL names
export const gqlNames: string[] = ["Users", "Staff", "AssignedBy", "Customer"];

export default User;
