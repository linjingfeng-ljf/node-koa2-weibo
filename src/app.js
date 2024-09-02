const path = require('path')
const Koa = require('koa')
const app = new Koa()
const views = require('koa-views')
const json = require('koa-json')
const onerror = require('koa-onerror')
const bodyparser = require('koa-bodyparser')
const logger = require('koa-logger')
const session = require('koa-generic-session')
const redisStore = require('koa-redis')
const koaStatic = require('koa-static')

const { REDIS_CONF } = require('./conf/db')
const { isProd } = require('./utils/env')
const { SESSION_SECRET_KEY } = require('./conf/secretKeys')

// 路由
const indexTest = require('./routes/index') // 测试文件
const atAPIRouter = require('./routes/api/blog-at')
const squareAPIRouter = require('./routes/api/blog-square')
const profileAPIRouter = require('./routes/api/blog-profile')
const homeAPIRouter = require('./routes/api/blog-home')
const blogViewRouter = require('./routes/view/blog')
const utilsAPIRouter = require('./routes/api/utils')
const userViewRouter = require('./routes/view/user')
const userAPIRouter = require('./routes/api/user')
const errorViewRouter = require('./routes/view/error')

// error handler
let onerrorConf = {} // 设置跳转路由报错时，跳转到 '/error' （线上环境才需要）
if (isProd) {
  onerrorConf = {
    redirect: '/error',
  }
}

// 监听错误信息事件
onerror(app, onerrorConf)

// middlewares
// 提交 post 事件的传参，解析 json form 传参
app.use(
  bodyparser({
    enableTypes: ['json', 'form', 'text'],
  })
)
app.use(json()) // 解析 json 传参

app.use(logger()) // 日志

// 静态文件处理
// public 和 uploadFiles 文件夹下的文件，可以直接通过 http 访问（例如：localhost:3000/1.jpg）
// app.use(require('koa-static')(__dirname + '/public')) // 引用静态文件
// app.use(require('koa-static')(__dirname + '../uploadFiles')) // 这样写是不对的，引用了两次 require('koa-static')
app.use(koaStatic(__dirname + '/public')) // 引用静态文件（__dirname 当前目录下的 public 文件夹）
app.use(koaStatic(path.join(__dirname, '..', 'uploadFiles'))) // 引用静态文件（__dirname 是当前目录，.. 是上一级目录，找到 uploadFiles 文件夹）

// 解析 ejs 后端模板引擎
// ejs 是一种SSR（服务端渲染）的模板引擎
app.use(
  views(__dirname + '/views', {
    extension: 'ejs',
  })
)

// session 配置（写在定义路由之前）
// 用户的登录信息，一般用 cookie 来做标识（在客户端，浏览器上的）；服务端验证用户的 cookie 信息，是用 session 做的（服务端）
// 如果把用户的 session 都放在 node 进程中的话，那么 node 的内存很快就没了（操作系统会限制每个进程的最大可用内存），所以需要把 session 放在 redis 中
// 线上环境的 node 是多进程的，但是不同进程之间的 session 是不共享的，就会导致用户登录了 session1 ，但是某些操作用到了 session2，还是要重新登录一次
// 所以 session 必须放在同一个地方，就放在内存 redis
// node 进程 和 redis 进程 和 mysql 进程，各自分开，方便扩展
// 客户端的 cookie 对应着服务端的 session
app.keys = [SESSION_SECRET_KEY] // 生成 cookie 密文，防止黑客攻击
app.use(
  session({
    key: 'weibo.sid', // cookie name 的前缀，显示在浏览器的，默认是 'koa.sid' （用户在浏览器显示出来的 cookie 与 服务端 redis 的存储 session 是对应上的）
    prefix: 'weibo:sess:', // redis key 的前缀，显示在服务器的 redis，默认是 'koa:sess:' （用户在浏览器显示出来的 cookie 与 服务端 redis 的存储 session 是对应上的）
    cookie: {
      path: '/', // 任何路径都会携带 cookie
      httpOnly: true, // 只允许服务端作修改
      maxAge: 24 * 60 * 60 * 1000, // 过期时间，单位是毫秒，这里表示1天
    },
    // ttl 表示 redis 的过期时间，如果不写的话，默认与 cookie 的过期时间一致
    // ttl: 24 * 60 * 60 * 1000,
    store: redisStore({
      all: `${REDIS_CONF.host}:${REDIS_CONF.port}`, // redis 的访问地址
    }),
  })
)
// 补充 session
// 获取 session 的方法，在调用路由 router.post 或者 router.get 的 ctx 中，ctx.session
// ctx 这个对象，在所有的调用接口中，都是共享的
// 如果上面设置了 session 的配置参数后，在 redis-cli.exe 的黑窗口，就会生成一个 key ，例如：weibo:sess:OwIXLQaCrBxK96_twNtxh_WTsO10njlP（时间到了，自动销毁）
// 在A浏览器，不同用户都是用同一个 redis key ，但是 get weibo:sess:OwIXLQaCrBxK96_twNtxh_WTsO10njlP 里面的值，不同用户显示不同信息
// 在A浏览器的暗黑模式下，也能生成另一个 redis key ；在B浏览器，也能生成另一个 redis key
// 用一个用户，在A浏览器的白模式，A浏览器的暗黑模式，B浏览器的白模式，会在 redis-cli.exe 的黑窗口下，生成3个 key

// logger（打印在启动服务的窗口上）
app.use(async (ctx, next) => {
  const start = new Date()
  await next()
  const ms = new Date() - start
  console.log(`${ctx.method} ${ctx.url} - ${ms}ms`)
})

// 路由注册 routes
app.use(indexTest.routes(), indexTest.allowedMethods()) // 测试文件
app.use(atAPIRouter.routes(), atAPIRouter.allowedMethods())
app.use(squareAPIRouter.routes(), squareAPIRouter.allowedMethods())
app.use(profileAPIRouter.routes(), profileAPIRouter.allowedMethods())
app.use(homeAPIRouter.routes(), homeAPIRouter.allowedMethods())
app.use(blogViewRouter.routes(), blogViewRouter.allowedMethods())
app.use(utilsAPIRouter.routes(), utilsAPIRouter.allowedMethods())
app.use(userViewRouter.routes(), userViewRouter.allowedMethods())
app.use(userAPIRouter.routes(), userAPIRouter.allowedMethods())
app.use(errorViewRouter.routes(), errorViewRouter.allowedMethods()) // 404 路由注册到最后面

// error-handling
// 控制台 F12 console.log
app.on('error', (err, ctx) => {
  console.error('server error', err, ctx)
})

module.exports = app
