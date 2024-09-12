/**
 * @description
 * @author ljf
 */

const {
  getAtRelationCount,
  getAtUserBlogList,
  updateAtRelation,
} = require('../services/at-relation')
const { SuccessModel } = require('../model/ResModel')
const { PAGE_SIZE } = require('../conf/constant')

/**
 * 获取 @ 我的微博数量
 * @param {number} userId 当前用户的 id
 */
async function getAtMeCount(userId) {
  // 调用 service 层
  const count = await getAtRelationCount(userId)
  return new SuccessModel({
    count,
  })
}

/**
 * 获取 @ 用户的微博列表
 * @param {number} userId 当前用户 id
 * @param {number} pageIndex at 列表的当前页
 */
async function getAtMeBlogList(userId, pageIndex = 0) {
  // 调用 service 层
  const result = await getAtUserBlogList({
    userId,
    pageIndex,
    pageSize: PAGE_SIZE,
  })
  const { count, blogList } = result

  return new SuccessModel({
    isEmpty: blogList.length === 0,
    blogList,
    pageSize: PAGE_SIZE,
    pageIndex,
    count,
  })
}

/**
 * 标记为已读
 * @param {number} userId 当前用户 id
 */
async function markAsRead(userId) {
  // 如果对数据库有 “新增” “更新” 时，最好都用 try catch
  try {
    await updateAtRelation(
      {
        newIsRead: true,
      },
      {
        userId,
        isRead: false,
      }
    )
  } catch (ex) {
    console.error(ex)
  }

  // 不需要返回 SuccessModel 或者 ErrorModel（所有用 try catch 来包裹一下，至少知道是否有报错）
}

module.exports = {
  getAtMeCount,
  getAtMeBlogList,
  markAsRead,
}
