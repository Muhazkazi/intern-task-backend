const { Sequelize } = require("sequelize");
const env = require("./env");

const sequelize =
  env.dbDialect === "sqlite"
    ? new Sequelize({
        dialect: "sqlite",
        storage: env.dbStorage,
        logging: false
      })
    : new Sequelize(env.dbName, env.dbUser, env.dbPassword, {
        host: env.dbHost,
        port: env.dbPort,
        dialect: "mysql",
        logging: false
      });

module.exports = sequelize;
