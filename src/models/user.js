const { DataTypes, Model } = require("sequelize");
const bcrypt = require("bcryptjs");
const sequelize = require("../config/database");

class User extends Model {
  async comparePassword(password) {
    return bcrypt.compare(password, this.passwordHash);
  }
}

User.init(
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
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false
    },
    passwordHash: {
      type: DataTypes.STRING,
      allowNull: false,
      field: "password_hash"
    },
    role: {
      type: DataTypes.ENUM("admin", "manager", "worker"),
      allowNull: false,
      defaultValue: "worker"
    }
  },
  {
    sequelize,
    modelName: "User",
    tableName: "users",
    underscored: true,
    hooks: {
      async beforeCreate(user) {
        user.passwordHash = await bcrypt.hash(user.passwordHash, 10);
      },
      async beforeUpdate(user) {
        if (user.changed("passwordHash")) {
          user.passwordHash = await bcrypt.hash(user.passwordHash, 10);
        }
      }
    },
    defaultScope: {
      attributes: { exclude: ["passwordHash"] }
    },
    scopes: {
      withPassword: {
        attributes: { include: ["passwordHash"] }
      }
    }
  }
);

module.exports = User;
