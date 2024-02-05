// Needs to be required first
import "./libraries/logger.lib";

import "./libraries/sentry.lib";

import "./config";

import { ApolloServer } from "apollo-server-express";
import express from "express";
import http from "http";

// import the app
import modules from "@main/app";
import plugins from "@main/plugins";

import { makeExecutableSchema } from "@graphql-tools/schema";
import { ApolloServerPluginLandingPageDisabled } from "apollo-server-core";
import path from "path";
import directives from "./directives";
import mainSchema from "./main-schema.gql";
import scalarsResolvers from "./scalars";

logger.info("\n");
logger.info("Welcome to Exiry backend Server");
logger.info("\n");

export default async function server(port: number | string) {
  const app = express();

  // Create the schema
  let schema = makeExecutableSchema({
    typeDefs: [
      mainSchema,
      ...directives.typeDef,
      ...plugins.schema,
      ...modules.schema,
    ],
    resolvers: [scalarsResolvers, ...plugins.resolvers, ...modules.resolvers],
  });

  // Apply the directive to the schema
  for (const transformer of directives.transformer) {
    if (typeof transformer !== "function") continue;
    schema = transformer(schema);
  }

  const server = new ApolloServer({
    schema,
    csrfPrevention: true,
    plugins: [ApolloServerPluginLandingPageDisabled()],
    context: (context) => {
      // Initiate the context to null
      return {
        ...context,
        user: null,
        privilege: null,
        ip: null,
        agent: null,
      };
    },
  });

  // Start the Apollo Server before going further
  await server.start();

  // Start the DB
  const { start } = await import("./models");
  await start();

  // Start the email services
  const { emailService } = await import("./libraries/email.lib");
  await emailService();

  //Serve public folders
  const filePath = path.join(__dirname, "../../public");
  app.use(express.static(filePath));

  // Apply Middleware to the graphQl server
  server.applyMiddleware({
    app,
    cors: true,
    bodyParserConfig: true,
    path: "/graphql",
  });

  // Set the powered by mark
  app.use(function (req, res, next) {
    res.setHeader("X-Powered-By", "Tekru Technologies - TN");
    res.header("Access-Control-Allow-Origin", "*");
    res.header(
      "Access-Control-Allow-Headers",
      "Origin, X-Requested-With, Content-Type, Accept, authorization"
    );
    next();
  });

  // Set the API if needed
  for (const module of modules.routes || []) {
    app.use(`/api/v1/${module.name}`, module.router);
  }

  // Set the API if needed
  for (const plugin of plugins.routes || []) {
    app.use(`/api/v1/${plugin.name}`, plugin.router);
  }

  const httpServer = http.createServer(app);
  return httpServer.listen(port, () => {
    const { graphqlPath } = server;
    logger.info(`Server ready at */:${port}${graphqlPath}`);
  });
}
