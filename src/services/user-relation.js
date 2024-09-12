/**
 * @description 用户关系 services
 * @author ljf
 */

const { User, UserRelation } = require('../db/model/index')
const { formatUser } = require('./_format')
const Sequelize = require('sequelize')

/**
 * 获取关注该用户的用户列表，即该用户的粉丝
 * @param {number} followerId 被关注人的 id
 */
async function getUserByFollower(followerId) {
  const result = await User.findAndCountAll({
    // User 表的 id 去对应 UserRelation 表的 userId（一对多）
    // User.hasMany(UserRelation,{foreignKey:'userId'})
    // User 放在前面，所以 User 为主体，await User.findAndCountAll()
    attributes: ['id', 'userName', 'nickName', 'picture'],
    order: [['id', 'desc']],
    include: [
      {
        // 连表查询
        model: UserRelation, // 数据表
        where: {
          // 查询条件
          followerId, // 在 UserRelation 表中，找到 followerId 为具体某个值所对应的 userId（这些 userId 就是他的粉丝们）
          userId: {
            // 再去除“自己关注自己”的那个粉丝，即 userId 跟 followerId 相等的情况需要排除
            [Sequelize.Op.ne]: followerId, // 首页处设置了“自己关注自己”，所以这里要把“自己关注自己”这条多余的粉丝去掉
            // [Sequelize.Op.ne] 表示需要找到 userId 不等于 followerId
          },
          // “自己关注自己” 参考 services 文件夹的 user.js 的创建用户的接口 createUser
        },
      },
    ],
  })
  // result.count 总数
  // result.rows 查询结果，数组

  // 格式化
  let userList = result.rows.map((row) => row.dataValues) // 取出有用的数据
  userList = formatUser(userList) // 给每条数据添加默认的头像

  return {
    count: result.count,
    userList,
  }
}

/**
 * 获取关注人的列表
 * @param {number} followerId 粉丝的 id
 */
async function getFollowerByUser(userId) {
  const result = await UserRelation.findAndCountAll({
    // UserRelation 表的 followerId 去对应 User 表的 id（多对一）
    // UserRelation.belongsTo(User,{foreignKey:'followerId'})
    // UserRelation 放在前面，所以 UserRelation 为主体，await UserRelation.findAndCountAll()
    order: [['id', 'desc']],
    where: {
      // 查询条件
      userId, // 在 UserRelation 表中，找到 userId 为具体某个值所对应的 followerId（这些 followerId 就是他的关注人）
      followerId: {
        // 再去除“自己关注自己”的那个关注者，即 followerId 跟 userId 相等的情况需要排除
        [Sequelize.Op.ne]: userId, // 首页处设置了“自己关注自己”，所以这里要把“自己关注自己”这条多余的关注者去掉
        // [Sequelize.Op.ne] 表示需要找到 followerId 不等于 userId
      },
      // “自己关注自己” 参考 services 文件夹的 user.js 的创建用户的接口 createUser
    },
    include: [
      {
        // 连表查询
        model: User, // 数据表
        attributes: ['id', 'userName', 'nickName', 'picture'],
      },
    ],
  })
  // result.count 总数
  // result.rows 查询结果，数组

  // 格式化
  let userList = result.rows.map((row) => row.dataValues) // 取出有用的数据（UserRelation 表的每一行数据）
  userList = userList.map((item) => {
    let user = item.user
    user = user.dataValues
    user = formatUser(user) // 给每条数据添加默认的头像
    return user // 取出有用的数据（User 表的每一行数据）
  })

  return {
    count: result.count,
    userList,
  }
}

/**
 * 添加关注关系（userId 去关注 followerId）
 * @param {number} userId 用户 id
 * @param {number} followerId 被关注用户 id
 */
async function addFollower(userId, followerId) {
  const result = await UserRelation.create({
    userId,
    followerId,
  })
  return result.dataValues
}

/**
 * 删除关注关系（userId 取消关注 followerId）
 * @param {number} userId 用户 id
 * @param {number} followerId 被关注用户 id
 */
async function deleteFollower(userId, followerId) {
  const result = await UserRelation.destroy({
    where: {
      userId,
      followerId,
    },
  })
  return result > 0
}

module.exports = {
  getUserByFollower,
  getFollowerByUser,
  addFollower,
  deleteFollower,
}
