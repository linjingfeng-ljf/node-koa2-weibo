/**
 * @description 登录验证的中间件
 * @author ljf
 */

const { ErrorModel } = require('../model/ResModel')
const { loginCheckFailInfo } = require('../model/ErrorInfo')

/**
 * API 登录验证
 * @param {Object} ctx ctx
 * @param {function} next next
 */
async function loginCheck(ctx, next) {
  if (ctx.session && ctx.session.userInfo) {
    // 已登录
    await next()
    return
  }
  // 未登录
  ctx.body = new ErrorModel(loginCheckFailInfo)
}

/**
 * 页面登录验证
 * @param {Object} ctx ctx
 * @param {function} next next
 */
async function loginRedirect(ctx, next) {
  if (ctx.session && ctx.session.userInfo) {
    // 已登录
    await next()
    return
  }
  // 未登录
  const curUrl = ctx.url // 当前路由
  // console.log(curUrl, encodeURIComponent(curUrl)) 一个地址是 localhost:3000/setting ，那么 curUrl 是 /setting ，encodeURIComponent(curUrl) 是 %2Fsetting
  ctx.redirect('/login?url=' + encodeURIComponent(curUrl))
  // ctx.redirect 路由的跳转（这里是跳转到 login ，并且携带参数，encodeURIComponent 是路由的编码）
  // 例子：去访问设置页，发现没有登录，就被强制跳转到登录页，此时带上设置页路由的信息，当登录成功后，还是要自动跳转到设置页去的
  // 配合 views 文件夹的 login.ejs
}

module.exports = {
  loginCheck,
  loginRedirect,
}
