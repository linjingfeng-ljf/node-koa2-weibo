/**
 * @description 这是个测试文件，没啥用的，这个文件在被 app.js 引用之后，才能生效，生效就体现在，路由可以访问 /index1 或者 /string 或者 /json
 */

const router = require('koa-router')()
const { loginCheck, loginRedirect } = require('../middlewares/loginChecks')

router.get('/index1', loginRedirect, async (ctx, next) => {
  // --inspect=9229 和 debugger 一起使用，可以调试 node 项目
  // localhost:3000/index1 路由设置为这个。然后打开新网页窗口，chrome://inspect。点击inspect，就会弹出类似F12的调试窗口，它跟运行node项目的黑窗口是一样的
  // console.log('after')
  // debugger
  // console.log('before')

  // 验证路由 error 跳转
  // 需要配合 app.js 的 redirect: '/error',
  // throw new Error('error')

  // router.get('/index1', ...)   这里表示页面对应的路由，'/index1' 要与下面的渲染页面的 'index1' 相对应
  // await ctx.render('index1', {})   ctx.render 表示渲染页面，index1 表示 views 文件夹里面的 index1.ejs
  // koa 是用异步编程的，下面的 await 表示：只有返回了数据，才能渲染模板页面
  await ctx.render('index1', {
    title: 'Hello Koa 2!',
    msg: '你好',
    isMe: true,
    blogList: [
      {
        id: 1,
        title: 'aaa',
      },
      {
        id: 1,
        title: 'aaa',
      },
    ],
  })
})

router.get('/string', loginCheck, async (ctx, next) => {
  ctx.body = 'koa2 string'
})

router.get('/json', async (ctx, next) => {
  // const session = ctx.session // 存储用户的登录信息
  // if (session.viewNum == null) {
  //   session.viewNum = 0
  // }
  // session.viewNum++
  ctx.body = {
    title: 'koa2 json',
    // viewNum: session.viewNum
  }
})

module.exports = router
