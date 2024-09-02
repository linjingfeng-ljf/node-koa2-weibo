/**
 * @description 首页 controller
 * @author ljf
 */

const xss = require('xss')
const { createBlog, getFollowersBlogList } = require('../services/blog')
const { SuccessModel, ErrorModel } = require('../model/ResModel')
const { createBlogFailInfo } = require('../model/ErrorInfo')
const { PAGE_SIZE } = require('../conf/constant')
const { REG_FOR_AT_WHO } = require('../conf/constant')
const { getUserInfo } = require('../services/user')
const { createAtRelation } = require('../services/at-relation')

/**
 * 创建微博
 * @param {Object} param0 创建微博所需的数据 { userId, content, image }
 */
async function create({ userId, content, image }) {
  // 分析并收集 content 中的 @ 用户
  // content 格式如 '哈罗 @李四 - lisi 你好 @王五 - wangwu'
  const atUserNameList = []
  content = content.replace(REG_FOR_AT_WHO, (matchStr, nickName, userName) => {
    // replace 替换与正则表达式有关， REG_FOR_AT_WHO: /@(.+?)\s-\s(\w+?)\b/g
    // matchStr 匹配到 @张三 - zhangsan
    // nickName 匹配到正则表达式的第一个括号
    // userName 匹配到正则表达式的第二个括号

    // 目的不是 replace ，而是获取 userName
    atUserNameList.push(userName)
    return matchStr // 替换的内容，保持不变（目的不是这里）
  })

  // 根据 @ 用户名查询用户信息
  // Promise.all() 所有接口调用成功，才会返回，它里面接收的参数是 promise对象的数组
  // 方式一：数组的 map 方法，箭头函数如果需要{ }，那么要 return
  const atUserList = await Promise.all(
    atUserNameList.map((userName) => {
      return getUserInfo(userName)
    })
  )

  // 方式二：数组的 map 方法，箭头函数如果不需要{ }，就可以省略 return
  // const atUserList = await Promise.all(
  //   atUserNameList.map(userName => getUserInfo(userName))
  // )

  // 根据用户信息，获取用户 id
  const atUserIdList = atUserList.map((user) => user.id)

  // 调用 service 层
  try {
    // 创建微博
    const blog = await createBlog({
      userId,
      content: xss(content),
      image,
    })

    // 创建 @ 关系
    // Promise.all() 所有接口调用成功，才会返回，它里面接收的参数是 promise对象的数组
    await Promise.all(
      atUserIdList.map((userId) => {
        return createAtRelation(blog.id, userId)
      })
    )

    return new SuccessModel(blog)
  } catch (ex) {
    console.error(ex.message, ex.stack)
    return new ErrorModel(createBlogFailInfo)
  }
}

/**
 * 获取首页微博列表
 * @param {number} userId 用户 id
 * @param {number} pageIndex 当前第几页
 */
async function getHomeBlogList(userId, pageIndex = 0) {
  // 调用 service 层
  const result = await getFollowersBlogList({
    userId,
    pageIndex,
    pageSize: PAGE_SIZE,
  })
  const { count, blogList } = result || {}

  return new SuccessModel({
    isEmpty: blogList.length === 0,
    blogList,
    pageSize: PAGE_SIZE,
    pageIndex,
    count,
  })
}

module.exports = {
  create,
  getHomeBlogList,
}
