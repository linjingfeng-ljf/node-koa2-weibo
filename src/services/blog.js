/**
 * @description 微博 service
 * @author ljf
 */

const { Blog, User, UserRelation } = require('../db/model/index')
const { formatUser, formatBlog } = require('./_format')

/**
 * 创建微博
 * @param {Object} param0 创建微博的数据 { userId, content, image }
 */
async function createBlog({ userId, content, image }) {
  const result = await Blog.create({
    userId,
    content,
    image,
  })
  return result.dataValues
}

/**
 * 根据用户获取微博列表
 * @param {Object} param0 查询参数 { userName, pageIndex, pageSize }
 */
async function getBlogListByUser({ userName, pageIndex = 0, pageSize = 10 }) {
  const userWhereOpts = {}
  if (userName) {
    userWhereOpts.userName = userName
  }

  // 执行查询（查询总数和连表查询）
  const result = await Blog.findAndCountAll({
    limit: pageSize, // 每页多少条
    offset: pageSize * pageIndex, // 跳过多少条
    order: [
      // 排序
      ['id', 'desc'],
    ],
    include: [
      // 连表查询
      {
        model: User, // 连表的数据表
        attributes: ['userName', 'nickName', 'picture'], // 查询的属性列
        where: userWhereOpts, // 查询条件
      },
    ],
  })
  // result.count 总数，跟分页无关
  // result.rows 查询结果，数组

  let blogList = result.rows.map((row) => row.dataValues) // 获取微博列表
  blogList = formatBlog(blogList) // 格式化时间
  blogList = blogList.map((blogItem) => {
    const user = blogItem.user.dataValues // 获取连表的用户信息
    blogItem.user = formatUser(user) // 格式化用户信息
    return blogItem
  })

  return {
    count: result.count,
    blogList,
  }
}

/**
 * 获取关注者的微博列表（首页）
 * @param {Object} param0 查询条件 { userId, pageIndex = 0, pageSize = 10 }
 */
async function getFollowersBlogList({ userId, pageIndex = 0, pageSize = 10 }) {
  const result = await Blog.findAndCountAll({
    // 查询博客
    limit: pageSize, // 每页多少条
    offset: pageSize * pageIndex, // 跳过多少条
    order: [['id', 'desc']],
    include: [
      // 连表查询（2个对象，2张表）
      {
        model: User, // 查用户（获取当前微博是哪个用户的）
        attributes: ['userName', 'nickName', 'picture'],
      },
      {
        model: UserRelation, // 查关注者
        attributes: ['userId', 'followerId'],
        where: {
          userId,
          // 通过粉丝的 id ，也就是当前登录用户的 id ，去查 UserRelation 表里面的所有的 followerId ，即查到所有关注者的 id
          // Blog 的 userId 会关联到 UserRelation 的 followerId，建立了外键关系（参考 src/db/model/index.js）
          // 这时候 Blog 的 userId 就会找到。通过 Blog 表，查到所有关注者发表的微博
          // 再通过 User 表，查到所有关注者的 id 对应的用户
        },
      },
    ],
  })
  // result.count 总数，跟分页无关
  // result.rows 查询结果，数组

  // 格式化数据
  let blogList = result.rows.map((row) => row.dataValues) // 获取微博的有用数据
  blogList = formatBlog(blogList) // 格式化微博的创建时间
  blogList = blogList.map((blogItem) => {
    blogItem.user = formatUser(blogItem.user.dataValues) // 获取用户的有用数据，并且格式化默认头像
    return blogItem
  })

  return {
    count: result.count,
    blogList,
  }
}

module.exports = {
  createBlog,
  getBlogListByUser,
  getFollowersBlogList,
}
