import * as isAuthenticated from "./isAuthenticated";
import * as hasAccess from "./hasAccess";
import * as ip from "./ip";
import * as ua from "./ua";
import * as isCustomerAuthenticated from "./isCustomerAuthenticated";

export default {
  typeDef: [
    isAuthenticated.typeDef,
    hasAccess.typeDef,
    ip.typeDef,
    ua.typeDef,
    isCustomerAuthenticated.typeDef,
  ],
  transformer: [
    isAuthenticated.transformer,
    hasAccess.transformer,
    ip.transformer,
    ua.transformer,
    isCustomerAuthenticated.transformer,
  ],
};
