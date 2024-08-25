/**
 * @description user controller
 * @author ljf
 */

const {
  getUserInfo,
  createUser,
  deleteUser,
  updateUser,
} = require('../services/user')
const { SuccessModel, ErrorModel } = require('../model/ResModel')
const {
  registerUserNameNotExistInfo,
  registerUserNameExistInfo,
  registerFailInfo,
  loginFailInfo,
  deleteUserFailInfo,
  changeInfoFailInfo,
  changePasswordFailInfo,
} = require('../model/ErrorInfo')
const doCrypto = require('../utils/cryp')

//  查询数据库是异步的，所以需要用 async 和await
/**
 * 用户名是否存在
 * @param {string} userName 用户名
 */
async function isExist(userName) {
  // 业务逻辑处理（无）
  // 调用 services 获取数据
  // 统一返回格式
  const userInfo = await getUserInfo(userName)
  if (userInfo) {
    // { errno: 0, data: {...} }
    return new SuccessModel(userInfo)
  } else {
    // { errno: 10003, message: '用户名未存在' }
    return new ErrorModel(registerUserNameNotExistInfo)
  }
}

//  数据库插入数据是异步的，所以需要用 async 和await
/**
 * 注册
 * @param {string} userName 用户名
 * @param {string} password 密码
 * @param {number} gender 性别（1 男，2 女，3 保密）
 */
async function register({ userName, password, gender }) {
  // 业务逻辑处理
  const userInfo = await getUserInfo(userName)
  if (userInfo) {
    // 用户名已存在
    return new ErrorModel(registerUserNameExistInfo)
  }

  // 注册 services
  // 统一返回格式
  // 插入数据库有可能失败，所以使用 try catch
  try {
    await createUser({
      userName,
      password: doCrypto(password),
      gender,
    })
    return new SuccessModel()
  } catch (ex) {
    console.error(ex.message, ex.stack)
    return new ErrorModel(registerFailInfo)
  }
}

/**
 * 登录
 * @param {Object} ctx koa2 ctx
 * @param {string} userName 用户名
 * @param {string} password 密码
 */
async function login(ctx, userName, password) {
  // 获取用户信息
  const userInfo = await getUserInfo(userName, doCrypto(password))
  if (!userInfo) {
    // 登录失败
    return new ErrorModel(loginFailInfo)
  }

  // 登录成功
  // 保存 session （参考 app.js 和 routes 文件夹里面的 index.js 的 /json 路由）
  // 所有调用路由接口中，ctx 这个对象都是共享的
  // 在没有任何用户登录的时候，ctx.session 里面只有一个 cookie 属性
  // 在 redis-cli.exe 的黑窗口下，不同用户对应的 cookie 键都是一样的，例如：weibo:sess:OwIXLQaCrBxK96_twNtxh_WTsO10njlP
  // 但是 get weibo:sess:OwIXLQaCrBxK96_twNtxh_WTsO10njlP 里面的值，不同用户显示不同的信息
  // 这里通过有没有 ctx.session.userInfo 来判断当前用户是否登录
  // 退出登录的时候，就清除掉 ctx.session.userInfo
  if (ctx.session.userInfo == null) {
    ctx.session.userInfo = userInfo
  }
  return new SuccessModel()
}

/**
 * 删除当前用户
 * @param {string} userName 用户名
 */
async function deleteCurUser(userName) {
  const result = await deleteUser(userName)
  if (result) {
    // 成功
    return new SuccessModel()
  }
  // 失败
  return new ErrorModel(deleteUserFailInfo)
}

/**
 * 修改个人信息
 * @param {Object} ctx ctx
 * @param {string} nickName 昵称
 * @param {string} city 城市
 * @param {string} picture 图片
 */
async function changeInfo(ctx, { nickName, city, picture }) {
  const { userName } = ctx.session.userInfo

  // 昵称不存在的话，将用户名赋值给昵称
  if (!nickName) {
    nickName = userName
  }

  // 调用 service 层
  const result = await updateUser(
    {
      newNickName: nickName,
      newPicture: picture,
      newCity: city,
    },
    {
      userName,
    }
  )

  if (result) {
    // 执行成功
    Object.assign(ctx.session.userInfo, {
      nickName,
      city,
      picture,
    })
    // 返回成功
    return new SuccessModel()
  }
  // 返回失败
  return new ErrorModel(changeInfoFailInfo)
}

/**
 * 修改密码
 * @param {string} userName 用户名
 * @param {string} password  密码
 * @param {string} newPassword 新密码
 */
async function changePassword(userName, password, newPassword) {
  const result = await updateUser(
    {
      newPassword: doCrypto(newPassword),
    },
    {
      userName,
      password: doCrypto(password),
    }
  )
  if (result) {
    // 成功
    return new SuccessModel()
  }
  // 失败
  return new ErrorModel(changePasswordFailInfo)
}

/**
 * 退出登录
 * @param {Object} ctx ctx
 */
async function logout(ctx) {
  delete ctx.session.userInfo
  return new SuccessModel()
}

module.exports = {
  isExist,
  register,
  login,
  deleteCurUser,
  changeInfo,
  changePassword,
  logout,
}
