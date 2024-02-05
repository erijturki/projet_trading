import { gql } from "apollo-server-express";
import fs from "fs";
import path from "path";
import resolvers from "./resolvers";
import REST_Controller from "./routes";

const filePath = path.join(__dirname, "./schema.graphql");
const text = fs.readFileSync(filePath, "utf-8");
const schema = gql(text);

export default { schema, resolvers, REST_Controller };
