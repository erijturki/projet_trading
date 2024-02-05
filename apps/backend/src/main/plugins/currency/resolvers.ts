import { ContextWithAccess } from "@exiry/core/directives/hasAccess";
import { requestedFields } from "@exiry/utils/graphql.utils";
import { errorHandler } from "@main/helpers/error.helpers";
import { ApolloError } from "apollo-server-express";
import { GraphQLResolveInfo } from "graphql";
import { createActivityLog } from "../activity-logs/helpers";
import { OptionInput } from "../options/@types";
import { handleOptions } from "../options/helpers";
import {
  MutationCreateCurrencyArgs,
  MutationDeleteCurrencyArgs,
  MutationUpdateCurrencyArgs,
  QueryCurrenciesArgs,
  QueryCurrencyArgs,
} from "./@types";
import * as helpers from "./helpers";
import { Currency } from "./models";
import { CurrencyInstance } from "./models/Currency.model";
import * as validators from "./validators";
interface CurrencyExchangeRateInput {
  id: `exchange_${string}`;
  value: number;
}
const resolvers = {
  Query: {
    async currencies(
      _: any,
      args: QueryCurrenciesArgs,
      _ctx: any,
      info: GraphQLResolveInfo
    ) {
      const attributes = requestedFields(info);
      return await helpers.getAllCurrencies({ ...args, attributes });
    },
    async currency(
      _: any,
      { id }: QueryCurrencyArgs,
      _ctx: any,
      info: GraphQLResolveInfo
    ) {
      // Handle privilege

      const attributes = requestedFields(info);
      return await Currency.findByPk(id);
    },
    async nonBlockedCurrencies(
      _: any,
      args: QueryCurrenciesArgs,
      _ctx: any,
      info: GraphQLResolveInfo
    ) {
      const attributes = requestedFields(info);
      const data = await Currency.findAll({ where: { isBlocked: false } });
      return data;
    },
    async currenciesExchangeValues() {
      return helpers.getCurrenciesExchangeRates();
    },
  },
  Mutation: {
    async createCurrency(
      _: any,
      { input }: MutationCreateCurrencyArgs,
      { user }: ContextWithAccess,
      info: GraphQLResolveInfo
    ): Promise<CurrencyInstance> {
      try {
        // Create the item
        const newCurrency = await helpers.createCurrency(input);
        createActivityLog(`New currency was   created`, user.id);
        return newCurrency;
      } catch (error) {
        errorHandler(error, "Error creating the ticket response");
      }
    },
    async updateCurrency(
      _: any,
      { id, input }: MutationUpdateCurrencyArgs,
      { user }: ContextWithAccess,
      info: GraphQLResolveInfo
    ): Promise<CurrencyInstance | undefined> {
      try {
        const { value, error } = validators.updateCurrency.validate(input);
        if (error) {
          throw new ApolloError(error.message, "INPUT_VALIDATION");
        }
        // Update the item
        await helpers.updateCurrency(parseInt(id), value);
        createActivityLog(`currency #${id} updated`, user.id);
        // Return the right data
        const tt = await Currency.findByPk(id);
        if (tt) return tt;
      } catch (error) {
        errorHandler(error, "Error creating the ticket response");
      }
    },

    async updateCurrenciesExchangeRates(_: any, args: any) {
      console.log(args.data);
      const items = [] as OptionInput[];
      args.data.map((item: CurrencyExchangeRateInput) => {
        items.push({
          name: item.id,
          value: item.value.toString(),
        });
      });
      await handleOptions(items);
    },

    async deleteCurrency(
      _: any,
      { id }: MutationDeleteCurrencyArgs,
      { user }: ContextWithAccess,
      info: GraphQLResolveInfo
    ): Promise<CurrencyInstance | undefined> {
      try {
        const itemId = parseInt(id);
        const tt = await Currency.findByPk(id);
        // Delete the item
        await helpers.deleteCurrency(itemId);
        createActivityLog(`currency #${id} deleted`, user.id);
        if (tt) return tt;
      } catch (error) {
        errorHandler(error, "Error creating the ticket response");
      }
    },
    async toggleCurrencyBlocked(
      _: any,
      args: MutationDeleteCurrencyArgs,
      { user }: ContextWithAccess,
      info: GraphQLResolveInfo
    ): Promise<CurrencyInstance | undefined> {
      // Parse the ID
      const id = parseInt(args.id);

      try {
        const isBlocked = await helpers.toggleCurrencyBlocked(id);
        // Save into the log
        let log = `Currency  (UID: ${id}) `;
        if (isBlocked) log += `is blocked`;
        else log += `is no longer blocked`;
        // createActivityLog(log, user.id);
        // return ticket
        const aa = await Currency.findByPk(args.id);
        if (aa) return aa;
      } catch (error) {
        catchError(error);
        const _error = "Server is having issues processing the request.";
        throw new ApolloError(_error, "SERVER_ERROR");
      }
    },
  },
};

export default resolvers;
