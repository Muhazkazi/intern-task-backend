const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/database");

class DailyReport extends Model {}

DailyReport.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    projectId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "project_id"
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "user_id"
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    workDescription: {
      type: DataTypes.TEXT,
      allowNull: false,
      field: "work_description"
    },
    weather: {
      type: DataTypes.STRING,
      allowNull: false
    },
    workerCount: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "worker_count"
    }
  },
  {
    sequelize,
    modelName: "DailyReport",
    tableName: "daily_reports",
    underscored: true
  }
);

module.exports = DailyReport;
