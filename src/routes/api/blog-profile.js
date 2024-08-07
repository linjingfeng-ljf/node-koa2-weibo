/**
 * @description 个人主页 API 路由
 * @author ljf
 */

const router = require('koa-router')()
const {
  loginCheck
} = require('../../middlewares/loginChecks')
const {
  getProfileBlogList
} = require('../../controller/blog-profile')
const {
  follow,
  unFollow
} = require('../../controller/user-relation')
const {
  getBlogListStr
} = require('../../utils/blog')

router.prefix('/api/profile')

// 加载更多
router.get('/loadMore/:userName/:pageIndex', loginCheck, async (ctx, next) => {
  let {
    userName,
    pageIndex
  } = ctx.params
  pageIndex = parseInt(pageIndex) // 转换为 number 类型
  const result = await getProfileBlogList(userName, pageIndex)

  // 将数据渲染为 html 模板
  result.data.blogListTpl = getBlogListStr(result.data.blogList)
  ctx.body = result
})

// 关注
router.post('/follow', loginCheck, async (ctx, next) => {
  const {
    id: myUserId
  } = ctx.session.userInfo
  const {
    userId: curUserId
  } = ctx.request.body

  // 调用 controller 层，myUserId 去关注 curUserId
  ctx.body = await follow(myUserId, curUserId)
})

// 取消关注
router.post('/unFollow', loginCheck, async (ctx, next) => {
  const {
    id: myUserId
  } = ctx.session.userInfo
  const {
    userId: curUserId
  } = ctx.request.body

  // 调用 controller 层，myUserId 取消关注 curUserId
  ctx.body = await unFollow(myUserId, curUserId)
})

module.exports = router