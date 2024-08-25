/**
 * @description user API 路由
 * @author ljf
 */

const router = require('koa-router')()
const {
  isExist,
  register,
  login,
  deleteCurUser,
  changeInfo,
  changePassword,
  logout,
} = require('../../controller/user')
const userValidate = require('../../validator/user')
const { genValidator } = require('../../middlewares/validator')
const { isTest } = require('../../utils/env')
const { loginCheck } = require('../../middlewares/loginChecks')
const { getFollowers } = require('../../controller/user-relation')

router.prefix('/api/user') // 路由前缀

// 用户名是否存在
router.post('/isExist', async (ctx, next) => {
  const { userName } = ctx.request.body

  // 调用 controller 层的逻辑
  ctx.body = await isExist(userName)
})

// 注册路由
router.post('/register', genValidator(userValidate), async (ctx, next) => {
  // 当前这里有2个中间件
  // genValidator(userValidate) 是校验函数（中间件，通过了就会走 next 函数；就进入到下一个 async(ctx,next)=>{} ）
  // 校验通过了，才调用 controller 层的逻辑
  const { userName, password, gender } = ctx.request.body

  // 调用 controller 层的逻辑
  // 如果传参较多，可以用一个对象来包裹，解析的时候，就用解构赋值，这样可以不用考虑传参的顺序（3个或3个以上）
  ctx.body = await register({
    userName,
    password,
    gender,
  })
})

// 登录
router.post('/login', async (ctx, next) => {
  const { userName, password } = ctx.request.body

  // 调用 controller 层的逻辑
  ctx.body = await login(ctx, userName, password)
})

// 删除
router.post('/delete', loginCheck, async (ctx, next) => {
  if (isTest) {
    // 测试环境下，测试账号登录之后，删除自己
    const { userName } = ctx.session.userInfo
    ctx.body = await deleteCurUser(userName)
  }
})

// 修改个人信息
router.patch(
  '/changeInfo',
  loginCheck,
  genValidator(userValidate),
  async (ctx, next) => {
    // loginCheck 验证是否登录的中间件
    // genValidator(userValidate) 验证form表单规则的中间件
    const { nickName, city, picture } = ctx.request.body

    // 调用 controller 层的逻辑
    ctx.body = await changeInfo(ctx, {
      nickName,
      city,
      picture,
    })
  }
)

// 修改密码
router.patch(
  '/changePassword',
  loginCheck,
  genValidator(userValidate),
  async (ctx, next) => {
    const { password, newPassword } = ctx.request.body
    const { userName } = ctx.session.userInfo

    // 调用 controller 层的逻辑
    ctx.body = await changePassword(userName, password, newPassword)
  }
)

// 退出登录
router.post('/logout', loginCheck, async (ctx, next) => {
  // 调用 controller 层的逻辑
  ctx.body = await logout(ctx)
})

// 获取 @ 列表，即关注人列表
router.get('/getAtList', loginCheck, async (ctx, next) => {
  const { id: userId } = ctx.session.userInfo
  const result = await getFollowers(userId)
  const { followersList } = result.data
  const list = followersList.map((user) => {
    return `${user.nickName} - ${user.userName}`
  })

  // 格式如： ['张三 - zhangsan', '李四 - lisi', '昵称 - userName']
  ctx.body = list
})

module.exports = router
