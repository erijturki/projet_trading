import ActivityLog from "./ActivityLog";
import { User } from "@main/plugins/users/models";

ActivityLog.belongsTo(User, {
  as: "author",
  foreignKey: "userId",
  targetKey: "id",
});

export { ActivityLog };
