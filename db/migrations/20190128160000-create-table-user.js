"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createEnum("enum_user_gender", ["female", "male"]);

    await queryInterface.createTable("user", {
      id: {
        type: Sequelize.UUID,
        primaryKey: true,
      },
      email: {
        type: Sequelize.STRING,
        unique: true,
      },
      password: Sequelize.STRING,
      first_name: Sequelize.STRING,
      last_name: Sequelize.STRING,
      gender: {
        type: Sequelize.ENUM("female", "male"),
      },
      birthday: Sequelize.DATEONLY,
      created_at: Sequelize.DATE,
      updated_at: Sequelize.DATE,
      deleted_at: Sequelize.DATE,
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("user");
    await queryInterface.dropEnum("enum_user_gender");
  },
};
