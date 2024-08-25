/**
 * @description 用户数据模型
 * @author ljf
 */

const seq = require('../seq')
const { STRING, DECIMAL } = require('../types')

// 创建 users 表
const User = seq.define('user', {
  userName: {
    type: STRING, // 数据类型
    allowNull: false, // 不允许为空
    unique: true, // 唯一性
    comment: '用户名，唯一', // 描述
  },
  password: {
    type: STRING,
    allowNull: false,
    comment: '密码',
  },
  nickName: {
    type: STRING,
    allowNull: false,
    comment: '昵称',
  },
  gender: {
    type: DECIMAL,
    allowNull: false,
    defaultValue: 3, // 默认值
    comment: '性别（1 男性，2 女性，3 保密）',
  },
  picture: {
    type: STRING,
    comment: '头像，图片地址',
  },
  city: {
    type: STRING,
    comment: '城市',
  },
})

module.exports = User
