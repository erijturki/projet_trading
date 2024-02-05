import { handleException } from "@exiry/core/utils/error.helper";
import { IResolvers } from "@graphql-tools/utils";
import { CronJob } from "cron";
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
  crons: CronJob[];
}

const plugins: Modules = { schema: [], resolvers: [], routes: [], crons: [] };

readdirSync(__dirname, { withFileTypes: true })
  .filter((dirent) => dirent.isDirectory())
  .map((dirent) => {
    try {
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const plugin = require("./" + dirent.name);
      plugins.schema.push(plugin.default.schema);
      plugins.resolvers.push(plugin.default.resolvers);
      if (Array.isArray(plugin.default.crons)) {
        plugins.crons.push(...plugin.default.crons);
      }
      if (plugin.default.REST_Controller) {
        plugins.routes.push({
          name: dirent.name,
          router: plugin.default.REST_Controller,
        });
      }
    } catch (error) {
      handleException(error);
    }
  });

export default plugins;
