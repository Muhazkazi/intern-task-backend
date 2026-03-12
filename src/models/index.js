const sequelize = require("../config/database");
const User = require("./user");
const Project = require("./project");
const DailyReport = require("./dailyReport");
const Task = require("./task");

User.hasMany(Project, { foreignKey: "createdBy", as: "createdProjects" });
Project.belongsTo(User, { foreignKey: "createdBy", as: "creator" });

User.hasMany(DailyReport, { foreignKey: "userId", as: "dailyReports" });
DailyReport.belongsTo(User, { foreignKey: "userId", as: "user" });

Project.hasMany(DailyReport, { foreignKey: "projectId", as: "dailyReports" });
DailyReport.belongsTo(Project, { foreignKey: "projectId", as: "project" });

Project.hasMany(Task, { foreignKey: "projectId", as: "tasks" });
Task.belongsTo(Project, { foreignKey: "projectId", as: "project" });

User.hasMany(Task, { foreignKey: "assignedTo", as: "assignedTasks" });
Task.belongsTo(User, { foreignKey: "assignedTo", as: "assignee" });

const syncDatabase = async (force = false) => {
  await sequelize.authenticate();
  await sequelize.sync({ force });
};

module.exports = {
  sequelize,
  User,
  Project,
  DailyReport,
  Task,
  syncDatabase
};
