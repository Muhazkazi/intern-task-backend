const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/database");

class Project extends Model {}

Project.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    startDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: "start_date"
    },
    endDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: "end_date"
    },
    status: {
      type: DataTypes.ENUM("planned", "active", "completed"),
      allowNull: false,
      defaultValue: "planned"
    },
    budget: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true
    },
    location: {
      type: DataTypes.STRING,
      allowNull: true
    },
    createdBy: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "created_by"
    }
  },
  {
    sequelize,
    modelName: "Project",
    tableName: "projects",
    underscored: true
  }
);

module.exports = Project;
