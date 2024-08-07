/**
 * @description 用户关系 controller
 * @author ljf
 */

const {
  getUserByFollower,
  getFollowerByUser,
  addFollower,
  deleteFollower
} = require('../services/user-relation')
const {
  SuccessModel,
  ErrorModel
} = require('../model/ResModel')
const {
  addFollowerFailInfo,
  deleteFollowerFailInfo
} = require('../model/ErrorInfo')

/**
 * 根据 userId 获取粉丝列表
 * @param {number} userId 用户 id
 */
async function getFans(userId) {
  // 调用 service 层
  const {
    count,
    userList
  } = await getUserByFollower(userId)

  return new SuccessModel({
    count,
    fansList: userList
  })
}

/**
 * 根据 userId 获取关注人列表
 * @param {number} userId 用户 id
 */
async function getFollowers(userId) {
  // 调用 service 层
  const {
    count,
    userList
  } = await getFollowerByUser(userId)

  return new SuccessModel({
    count,
    followersList: userList
  })
}

/**
 * 关注（myUserId 去关注 curUserId）
 * @param {number} myUserId 当前登录的用户 id
 * @param {number} curUserId 要被关注的用户 id
 */
async function follow(myUserId, curUserId) {
  // 调用 service 层
  try {
    await addFollower(myUserId, curUserId)
    return new SuccessModel()
  } catch (ex) {
    return new ErrorModel(addFollowerFailInfo)
  }
}

/**
 * 取消关注（myUserId 取消关注 curUserId）
 * @param {number} myUserId 当前登录的用户 id
 * @param {number} curUserId 要被关注的用户 id
 */
async function unFollow(myUserId, curUserId) {
  // 调用 service 层
  const result = await deleteFollower(myUserId, curUserId)
  if (result) {
    return new SuccessModel()
  }
  return new ErrorModel(deleteFollowerFailInfo)
}

module.exports = {
  getFans,
  getFollowers,
  follow,
  unFollow
}