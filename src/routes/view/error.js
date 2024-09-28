/**
 * @description error 404 路由
 * @author ljf
 */

const router = require('koa-router')()

// 故意制造一个错误（验证 pm2 的进程守护）
router.get('/get-an-error', async (ctx, next) => {
  throw Error()
  ctx.body = {
    msg: 'xxx',
  }
})

// error
router.get('/error', async (ctx, next) => {
  await ctx.render('error')
})

// 404
// 下面的 * 表示：如果找不到其它路由，就全部匹配到这个 * 过来
router.get('*', async (ctx, next) => {
  await ctx.render('404')
})

module.exports = router
