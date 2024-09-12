const router = require('koa-router')()
const jwt = require('jsonwebtoken')
const util = require('util')
const verify = util.promisify(jwt.verify)
// jwt.verify 是异步的，所以需要使用 util.promisify 转换为 promise

// 引入 token 的固定加密参数
const {
  SECRET
} = require('../conf/constants')

router.get('/', async (ctx, next) => {
  await ctx.render('index', {
    title: 'Hello Koa 2!'
  })
})

router.get('/string', async (ctx, next) => {
  ctx.body = 'koa2 string'
})

router.get('/json', async (ctx, next) => {
  ctx.body = {
    title: 'koa2 json'
  }
})

// 模拟登陆
router.post('/login', async (ctx, next) => {
  const {
    userName,
    password
  } = JSON.parse(ctx.request.body)
  // 登陆成功，获取用户信息
  let userInfo
  if (userName === 'zhangsan' && password === 'abc') {
    console.log('用户名和密码', userName, password)
    userInfo = {
      userId: 1,
      userName: 'zhangsan',
      nickName: '张三',
      gender: 1 // 男
    }
  }

  // 加密 userInfo ，生成 token
  let token
  if (userInfo) {
    token = jwt.sign(userInfo, SECRET, {
      expiresIn: '1h' // 1小时后，token 过期
    })
  }

  if (userInfo == null) {
    ctx.body = {
      err: -1,
      msg: '登陆失败'
    }
    return
  }
  ctx.body = {
    err: 0,
    data: token
  }
})

// 获取用户信息
router.get('/getUserInfo', async (ctx, next) => {
  const token = ctx.header.authorization
  // token 是以下的格式：
  // Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsInVzZXJOYW1lIjoiemhhbmdzYW4iLCJuaWNrTmFtZSI6IuW8oOS4iSIsImdlbmRlciI6MSwiaWF0IjoxNjI1OTA4Mjg5LCJleHAiOjE2MjU5MTE4ODl9.lOda7Pu0HSp57yDSauvLG6Tc72GGiYYGcu1Yb0_ktdo

  // 尝试解析 token ，有可能会失败，所以用上 try catch
  // 解析是个异步过程，所以用上 await
  try {
    const payload = await verify(token.split(' ')[1], SECRET)
    // token.split(' ')[1]  去除前面的 Bearer
    ctx.body = {
      err: 0,
      userInfo: payload
    }
  } catch (ex) {
    ctx.body = {
      err: -1,
      msg: 'verify token failed'
    }
  }
})

module.exports = router