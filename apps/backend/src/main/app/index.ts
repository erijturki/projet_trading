import { IResolvers } from "@graphql-tools/utils";
import { Router } from "express";
import { readdirSync } from "fs";
import { DocumentNode } from "graphql";

interface RouterModule {
  name: string;
  router: Router;
}
interface Modules {
  schema: DocumentNode[];
  resolvers: IResolvers[];
  routes: RouterModule[];
}

const modules: Modules = { schema: [], resolvers: [], routes: [] };

readdirSync(__dirname, { withFileTypes: true })
  .filter((dirent) => dirent.isDirectory())
  .map((dirent) => {
    try {
      const module = require("./" + dirent.name);
      if (Array.isArray(module.default.resolvers)) {
        modules.schema.push(...module.default.schema);
      } else {
        modules.schema.push(module.default.schema);
      }
      if (Array.isArray(module.default.resolvers)) {
        modules.resolvers.push(...module.default.resolvers);
      } else {
        modules.resolvers.push(module.default.resolvers);
      }
      if (Array.isArray(module.default.routes)) {
        modules.routes.push(...module.default.routes);
      }
      if (module.default.REST_Controller) {
        modules.routes.push({
          name: dirent.name,
          router: module.default.REST_Controller,
        });
      }
    } catch (error) {
      console.log({ dirname: dirent.name });
      console.error(error);
    }
  });

export default modules;
