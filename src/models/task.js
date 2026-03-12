const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/database");

class Task extends Model {}

Task.init(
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
    title: {
      type: DataTypes.STRING,
      allowNull: false
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    status: {
      type: DataTypes.ENUM("pending", "in_progress", "completed"),
      allowNull: false,
      defaultValue: "pending"
    },
    assignedTo: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "assigned_to"
    },
    dueDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: "due_date"
    }
  },
  {
    sequelize,
    modelName: "Task",
    tableName: "tasks",
    underscored: true
  }
);

module.exports = Task;
