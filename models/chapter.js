'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Chapter extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Chapter.belongsTo(models.Comic, { foreignKey: 'comicId' })
      Chapter.hasMany(models.Page, { foreignKey: 'chapterId' })
    }
  }
  Chapter.init({
    comicId: DataTypes.INTEGER,
    title: DataTypes.STRING,
    chapterNumber: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Chapter',
  });
  return Chapter;
};