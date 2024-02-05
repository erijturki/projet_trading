import { Context } from "@exiry/core/@types/context";
import { DateFilterInput } from "@exiry/core/@types/date.gql";
import type { Nodes } from "@exiry/core/@types/graphql";
import { StorageType } from "@exiry/core/utils/upload-handler";
import { RequestedFieldsData } from "@exiry/utils/graphql.utils";
import { getOption, getOptions } from "@exiry/utils/options.utils";
import {
  handleAttributes,
  handleDateFilterInput,
  handleOffsetPagination,
  handleOrder,
  handleSearchInput,
} from "@exiry/utils/sql.utils";

import { ApolloError } from "apollo-server-express";
import bcrypt from "bcrypt";
import { Op, WhereOptions } from "sequelize";
import urlJoin from "url-join";

import { UsersRole } from "../accesses/models";
import type { QueryUsersArgs } from "./@types";
import { User } from "./models";
import {
  UserAttributes,
  UserCreationAttributes,
  UserInstance,
} from "./models/User.model";
import { containerName as profilePictureContainerName } from "./rest-controller";

// Local CONST
const SALTS_ROUNDS = 10;

// Local types

type UserKey = keyof UserAttributes;

interface DataArgs extends QueryUsersArgs {
  attributes?: RequestedFieldsData;
}

export function getData(
  options: DataArgs,
  count: true
): Promise<Nodes<UserInstance>>;

export function getData(
  options: DataArgs,
  count?: false
): Promise<UserInstance[]>;

export async function getData(
  options: DataArgs,
  count?: boolean
): Promise<Nodes<UserInstance> | UserInstance[]> {
  const { filters, search, pagination, orderBy } = options;

  // Render the where
  const whereFilters: WhereOptions<UserAttributes> = {};
  console.log(filters);
  if (filters) {
    const dateKeys = ["createdAt", "updatedAt", "lastLogin"];
    for (const [key, value] of Object.entries(filters)) {
      if (dateKeys.includes(key)) {
        // @ts-ignore
        whereFilters[key as UserKey] = handleDateFilterInput(
          value as DateFilterInput
        );
      } else {
        whereFilters[key as UserKey] = value;
      }
    }
  }
  console.log(whereFilters);
  // Handlers
  const order = handleOrder(orderBy);
  const { limit, offset } = handleOffsetPagination(pagination);
  const attributes = handleAttributes(options.attributes, User, ["roleId"]);
  const sAttributes = [
    "firstName",
    "lastName",
    "phoneNumber",
    "email",
    "archivedEmail",
    "$role.name$",
  ];
  const whereSearch = handleSearchInput(search, sAttributes);

  // Render the options
  const sqOpts = {
    attributes,
    limit,
    offset,
    order,
    include: [
      {
        model: UsersRole,
        as: "role",
      },
    ],
    where: {
      [Op.and]: [whereFilters, whereSearch],
    },
  };

  if (count) {
    const data = await User.findAndCountAll(sqOpts);
    return {
      totalCount: data.count,
      nodes: data.rows || null,
    } as Nodes<UserInstance>;
  }

  return User.findAll(sqOpts);
}

export async function create(
  rawData: UserCreationAttributes
): Promise<UserInstance> {
  // Create the object
  const data: UserCreationAttributes = {
    email: rawData.email,
    password: "",
    isAdmin: false,
    isActive: rawData.isActive !== false,
    isEmailValid: rawData.isActive !== false,
  };

  // Trim the string
  if (rawData.firstName) data.firstName = rawData.firstName.trim();
  if (rawData.title) data.title = rawData.title.trim();
  if (rawData.lastName) data.lastName = rawData.lastName.trim();
  if (rawData.phoneNumber) data.phoneNumber = rawData.phoneNumber.trim();
  if (rawData.language) data.language = rawData.language.trim();
  if (rawData.direction)
    data.direction = rawData.direction.trim().toUpperCase();
  if (rawData.roleId) data.roleId = rawData.roleId;

  // Password
  if (rawData.password) {
    data.password = await bcrypt.hash(rawData.password, SALTS_ROUNDS);
  }

  return User.create(data);
}

export async function update(
  id: number,
  rawData: Partial<UserCreationAttributes>
): Promise<boolean> {
  // Verify data
  if (!id) {
    throw new Error("User ID is required to update a user.");
  }

  // Create a new object
  const data: Partial<UserCreationAttributes> = { ...rawData };

  // Trim the string
  if (rawData.email) data.email = rawData.email;
  if (rawData.archivedEmail) data.archivedEmail = rawData.archivedEmail;
  if (rawData.phoneNumber) data.phoneNumber = rawData.phoneNumber.trim();
  else if (rawData.phoneNumber === null) data.phoneNumber = null;
  if (rawData.firstName) data.firstName = rawData.firstName.trim();
  else if (rawData.firstName === null) data.firstName = null;
  if (rawData.title) data.title = rawData.title.trim();
  else if (rawData.title === null) data.title = null;
  if (rawData.lastName) data.lastName = rawData.lastName.trim();
  else if (rawData.lastName === null) data.lastName = null;
  if (rawData.language) data.language = rawData.language.trim();
  else if (rawData.language === null) data.language = null;
  if (rawData.direction) {
    data.direction = rawData.direction.trim().toUpperCase();
  } else if (rawData.direction === null) {
    data.direction = null;
  }
  if (typeof rawData.isActive === "boolean") data.isActive = rawData.isActive;
  if (rawData.roleId) data.roleId = rawData.roleId;
  else if (rawData.roleId === null) data.roleId = null;
  // Password
  if (rawData.password && rawData.password !== "") {
    data.password = await bcrypt.hash(rawData.password, SALTS_ROUNDS);
  }
  try {
    const op = await User.update(data, { where: { id } });
    console.log({ op });
    return op[0] > 0;
  } catch (error) {
    throw error;
  }
}

export async function toggleAdmin(id: number) {
  const user = await User.findByPk(id, { attributes: ["isAdmin"] });
  if (!user) throw new Error(`No user found with the UID: ${id}`);
  await user.update({ isAdmin: !user.isAdmin });
  return !user.isAdmin;
}

export async function destroy(id: number | string): Promise<boolean> {
  const uid = typeof id === "string" ? parseInt(id) : id;
  try {
    const op = await User.destroy({ where: { id: uid } });
    return op > 0;
  } catch (error) {
    throw error;
  }
}

export async function updateUserPassword(
  id: number,
  password: string
): Promise<boolean> {
  if (!id || !password) {
    throw new Error("updateUserPassword: `ID` and `password` are required.");
  }
  const op = await User.update(
    {
      newPassKey: null,
      password: await bcrypt.hash(password, SALTS_ROUNDS),
    },
    { where: { id } }
  );

  // TODO add email notification

  return op[0] > 0;
}

/**
 * Verify the `email` and `password` combination in the DB
 * @param email user email
 * @param password un-encrypted password string
 * @returns true if the there is a match
 */
export async function verifyEmailPassword(
  email: string,
  password: string
): Promise<boolean> {
  if (!email || !password) {
    throw new Error(
      "verifyEmailPassword: `email` and `password` are required."
    );
  }
  const user = await User.findOne({
    where: { email },
    attributes: ["password"],
  });

  if (!user) throw new Error("User is undefined.");

  const isCorrect = await bcrypt.compare(password.trim(), user.password);
  if (!isCorrect) throw new Error("Wrong password");

  return true;
}

/**
 * Check if the email exist on an other user
 * @param email the inputted email
 * @param userId an existent user id
 * @returns true if email exists or false if the emails does not
 */
export async function verifyEmailExists(
  email: string,
  userId?: number
): Promise<boolean> {
  if (!email) {
    throw new Error("verifyEmailExists: `email` is required.");
  }

  const user = await User.findOne({
    where: { email },
    attributes: ["id"],
  });

  if (user && userId) {
    return user.id !== userId;
  }

  return !!user;
}

/**
 * Check if the user is archived
 * @param email the inputted email
 * @param userId an existent user id
 * @returns true if user is archived false if not
 */
export async function verifyEmailArchived(
  email: string,
  id: number
): Promise<boolean> {
  const userInDb = await User.findOne({
    where: { id },
    attributes: ["id", "archivedEmail", "email"],
  });
  if (!userInDb) {
    return false;
  }

  if (userInDb.archivedEmail === email && userInDb.email === null) {
    return true;
  } else return false;
}

/**
 * Check if the phone number exist on an other user
 * @param phoneNumber the inputted phoneNumber
 * @param userId an existent user id
 * @returns true if phoneNumber exists or false if the phoneNumber does not
 */
export async function verifyPhoneNumber(
  phoneNumber: string,
  userId?: number
): Promise<boolean> {
  if (!phoneNumber) {
    throw new Error("verifyPhoneNumber: `phoneNumber` is required.");
  }

  const user = await User.findOne({
    where: { phoneNumber },
    attributes: ["id"],
  });

  if (user && userId) {
    return user.id !== userId;
  }

  return !!user;
}

/**
 * Save the context login data and save it into the DB,
 * this affects `lastIp`, `lastLogin`, `lastLoginAgent`
 * @param userId logged user ID
 * @param context GraphQL resolver `Context`
 * @returns
 */
export async function handleLoginDB(
  userId: number,
  context: Context
): Promise<void> {
  if (!userId || !context) {
    throw new Error("handleLoginDB: required params: `userId`, `context`.");
  }

  User.update(
    {
      lastIp: context.ip,
      lastLogin: new Date(),
      lastLoginAgent: context.agent,
    },
    { where: { id: userId } }
  );

  return;
}

/**
 * Checks if the new password key exists and is valid
 * or throws an error
 * @param string newPassKey
 * @returns integer User id
 */
export async function getUserByNewPassKey(newPassKey: string): Promise<number> {
  if (!newPassKey) {
    throw new Error("getUserByNewPassKey: `newPassKey` is required.");
  }

  // Get user by it's token
  // TODO check the {where} with Karim, make it work just for deploy
  const user = await User.findOne({
    where: { newPassKey },
    attributes: ["id", "newPassKeyRequestedAt"],
  });

  // Check if token exists and not used
  if (!user) {
    throw new Error("Passkey is not found.");
  }

  // Get token life span
  const options = await getOptions("reset_passkey_lifespan");
  const defaultLifeSpan = 6 * 60 * 60;
  const resetPasskeyLifespan = options[0] || defaultLifeSpan;

  // Check if the token did not expire
  const keyTimestamp = new Date(user.newPassKeyRequestedAt || "");
  const today = new Date();
  const keyLifeTime = (today.getTime() - keyTimestamp.getTime()) / 1000;
  if (keyLifeTime >= resetPasskeyLifespan) {
    // Delete old data for it's expired
    user.update({ newPassKey: null });
    throw new Error("Passkey has expired.");
  }

  return user.id;
}

export async function isCCLoginCheck(email: string): Promise<boolean> {
  const defaultCC_RoleId = await getOption("customer_contact_default_role");
  // const found = await User.findOne({
  //   where: { email, roleId: defaultCC_RoleId },
  // });
  // if (!found) {
  //   throw new Error("User is undefined nhh");
  // }
  // let contactId = found?.dataValues.id;
  // const isContact = await CustomerContact.findOne({
  //   where: { contactId },
  // });
  return true;
}

export async function isLoginCheck(email: string): Promise<boolean> {
  const cc = await getOption("customer_contact_default_role");
  const found = await User.findOne({
    where: {
      email,
    },
    raw: true,
  });

  if (!found) {
    throw new Error("User is undefined");
  }

  return found.roleId != cc;
}

interface GetUserEmailForEmail {
  id?: string | undefined;
  email?: string | undefined;
}

export async function getUserForEmail(
  params: GetUserEmailForEmail
): Promise<UserInstance> {
  const { id, email } = params;
  if (!id && !email) {
    throw new ApolloError("Selector required");
  }

  const where: WhereOptions<UserAttributes> = {};
  if (id) where.id = id;
  else if (email) where.email = email;
  const user = await User.findOne({
    where,
    attributes: [
      "id",
      "firstName",
      "lastName",
      "email",
      "archivedEmail",
      "language",
    ],
    raw: true,
  });
  console.log(user);
  if (user) {
    return user;
  } else {
    throw new ApolloError("No user found");
  }
}

export async function renderProfilePicture(
  profileImage: string
): Promise<string>;
export async function renderProfilePicture(
  profileImage: string | null
): Promise<string | null>;
export async function renderProfilePicture(profileImage: string | null) {
  if (!profileImage) return null;

  const options = await getOptions("storage-type");
  const storageType = (options[0] || "fs") as StorageType;

  if (storageType === "azure") {
    return profileImage || null;
  }

  // Create the profile image URL from FS
  const url = urlJoin(
    config.urls.server,
    "uploads",
    profilePictureContainerName,
    profileImage
  );

  return url;
}

export async function setUserMode(userId: number, mode: string) {
  try {
    await User.update({ mode }, { where: { id: userId } });
  } catch (error) {
    throw new ApolloError("error updating the user mode");
  }
}
