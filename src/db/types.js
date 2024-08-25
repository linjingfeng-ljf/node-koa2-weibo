/**
 * @description 封装 sequelize 数据类型
 * @author ljf
 */

const Sequelize = require('sequelize')

module.exports = {
  STRING: Sequelize.STRING, // 字符串
  DECIMAL: Sequelize.DECIMAL, // 个位数数值
  TEXT: Sequelize.TEXT, // 文本
  INTEGER: Sequelize.INTEGER, // int类型
  BOOLEAN: Sequelize.BOOLEAN, // 布尔值
}
