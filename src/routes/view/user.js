/**
 * @description user view 路由
 * @author ljf
 */

const router = require('koa-router')()
const { loginRedirect } = require('../../middlewares/loginChecks')

/**
 * 获取登录信息
 * @param {Object} ctx ctx
 */
function getLoginInfo(ctx) {
  let data = {
    isLogin: false, // 默认未登录
  }
  const userInfo = ctx.session.userInfo
  if (userInfo) {
    data = {
      isLogin: true,
      userName: userInfo.userName,
    }
  }
  return data
}

// 登录页
router.get('/login', async (ctx, next) => {
  // await ctx.render('login', {})
  await ctx.render('login', getLoginInfo(ctx))
})

// 注册页
router.get('/register', async (ctx, next) => {
  // await ctx.render('register', {})
  await ctx.render('register', getLoginInfo(ctx))
})

// 设置页
// 设置页需要有 ctx.session.userInfo 所以要使用 loginRedirect 中间件，判断是否登录
router.get('/setting', loginRedirect, async (ctx, next) => {
  await ctx.render('setting', ctx.session.userInfo)
})

module.exports = router
