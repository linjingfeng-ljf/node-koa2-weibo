/**
 * @description 微博 @ 用户关系 service
 * @author ljf
 */

const { AtRelation, Blog, User } = require('../db/model/index')
const { formatUser, formatBlog } = require('./_format')

/**
 * 创建微博 @ 用户的关系
 * @param {number} blogId 微博 id
 * @param {number} userId 用户 id
 */
async function createAtRelation(blogId, userId) {
  const result = await AtRelation.create({
    blogId,
    userId,
  })
  return result.dataValues
}

/**
 * 获取 @ 用户的微博数量（未读的）
 * @param {number} userId 当前用户的 id
 */
async function getAtRelationCount(userId) {
  const result = await AtRelation.findAndCountAll({
    where: {
      userId,
      isRead: false,
    },
  })
  return result.count
}

/**
 * 获取 @ 用户的微博列表
 * @param {Object} param0 查询条件 { userId, pageIndex, pageSize = 10 }
 */
async function getAtUserBlogList({ userId, pageIndex, pageSize = 10 }) {
  const result = await Blog.findAndCountAll({
    // 查询微博列表
    limit: pageSize,
    offset: pageSize * pageIndex,
    order: [['id', 'desc']],
    include: [
      {
        // 连表查询
        model: AtRelation, // 关联 @ 列表
        attributes: ['userId', 'blogId'],
        where: {
          userId, // 查询条件（获取当前用户被 @ 的微博列表）
        },
      },
      {
        // 关联用户信息
        model: User,
        attributes: ['userName', 'nickName', 'picture'],
      },
    ],
  })

  // result.count 总数
  // result.rows 数据列表，数组

  // 格式化
  let blogList = result.rows.map((row) => row.dataValues)
  blogList = formatBlog(blogList)
  blogList = blogList.map((blogItem) => {
    blogItem.user = formatUser(blogItem.user.dataValues)
    return blogItem
  })

  return {
    count: result.count,
    blogList,
  }
}

/**
 * 更新 AtRelation
 * @param {Object} param0 更新内容
 * @param {Object} param1 查询条件
 */
async function updateAtRelation(
  {
    newIsRead, // 要更新的内容
  },
  {
    // 更新条件
    userId,
    isRead,
  }
) {
  // 拼接更新内容
  const updateData = {}
  if (newIsRead) {
    updateData.isRead = newIsRead
  }

  // 拼接查询条件
  const whereData = {}
  if (userId) {
    whereData.userId = userId
  }
  if (isRead) {
    whereData.isRead = isRead
  }

  // 执行更新
  const result = await AtRelation.update(updateData, {
    where: whereData,
  })
  return result[0] > 0 // 更新之后，result[0] 就是更新的条数，肯定大于 0
}

module.exports = {
  createAtRelation,
  getAtRelationCount,
  getAtUserBlogList,
  updateAtRelation,
}
