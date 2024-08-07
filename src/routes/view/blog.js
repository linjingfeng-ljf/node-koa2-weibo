/**
 * @description 微博 view 路由
 * @author ljf
 */

const router = require('koa-router')()
const {
  loginRedirect
} = require('../../middlewares/loginChecks')
const {
  getProfileBlogList
} = require('../../controller/blog-profile')
const {
  isExist
} = require('../../controller/user')
const {
  getSquareBlogList
} = require('../../controller/blog-square')
const {
  getFans,
  getFollowers
} = require('../../controller/user-relation')
const {
  getHomeBlogList
} = require('../../controller/blog-home')
const {
  getAtMeCount,
  getAtMeBlogList,
  markAsRead
} = require('../../controller/blog-at')

// 首页
router.get('/', loginRedirect, async (ctx, next) => {
  const userInfo = ctx.session.userInfo
  const {
    id: userId
  } = userInfo

  // 获取第一页数据
  // 调用 controller 层
  const result = await getHomeBlogList(userId)
  const {
    isEmpty,
    blogList,
    pageSize,
    pageIndex,
    count
  } = result.data

  // 获取粉丝
  // 调用 controller 层
  const fansResult = await getFans(userId)
  const {
    count: fansCount,
    fansList
  } = fansResult.data

  // 获取关注人列表
  // 调用 controller 层
  const followersResult = await getFollowers(userId)
  const {
    count: followersCount,
    followersList
  } = followersResult.data

  // 获取 @ 数量
  const atCountResult = await getAtMeCount(userId)
  const {
    count: atCount
  } = atCountResult.data

  await ctx.render('index', {
    userData: {
      userInfo,
      atCount,
      fansData: {
        count: fansCount,
        list: fansList
      },
      followersData: {
        count: followersCount,
        list: followersList
      },
    },
    blogData: {
      isEmpty,
      blogList,
      pageSize,
      pageIndex,
      count
    }
  })
})

// 点击自己的个人主页，跳转到下面的 “个人主页的公共路由”
router.get('/profile', loginRedirect, async (ctx, next) => {
  const {
    userName
  } = ctx.session.userInfo
  ctx.redirect(`/profile/${userName}`) // 路由跳转（携带自己的用户名）
})

// 个人主页的公共路由
router.get('/profile/:userName', loginRedirect, async (ctx, next) => {
  // 已登录的用户信息
  const myUserInfo = ctx.session.userInfo
  const myUserName = myUserInfo.userName

  // 当前查看的用户信息（自己 或者 他人）
  let curUserInfo
  const {
    userName: curUserName
  } = ctx.params
  const isMe = myUserName === curUserName
  if (isMe) {
    // 是当前登录用户
    curUserInfo = myUserInfo
  } else {
    // 不是当前登录用户
    const existResult = await isExist(curUserName)
    if (existResult.errno !== 0) {
      // 用户名不存在
      return
    }
    // 用户名存在
    curUserInfo = existResult.data
  }

  // 获取微博第一页数据
  // 调用 controller 层
  const result = await getProfileBlogList(curUserName, 0)
  const {
    isEmpty,
    blogList,
    pageSize,
    pageIndex,
    count
  } = result.data || {}

  // 获取粉丝
  // 调用 controller 层
  const fansResult = await getFans(curUserInfo.id)
  const {
    count: fansCount, // 解构出 count 之后，再将变量赋值给 fansCount
    fansList
  } = fansResult.data || {}

  // 获取关注人列表
  // 调用 controller 层
  const followersResult = await getFollowers(curUserInfo.id)
  const {
    count: followersCount, // 解构出 count 之后，再将变量赋值给 followersCount
    followersList
  } = followersResult.data || {}

  // 我是否关注了此人？（如果粉丝列表中有我自己，那么就代表我已经关注了此人）
  const amIFollowed = fansList.some(item => {
    return item.userName === myUserName
  })

  // 获取 @ 数量
  const atCountResult = await getAtMeCount(myUserInfo.id)
  const {
    count: atCount
  } = atCountResult.data

  await ctx.render('profile', {
    blogData: {
      isEmpty,
      blogList,
      pageSize,
      pageIndex,
      count
    },
    userData: {
      userInfo: curUserInfo,
      isMe,
      amIFollowed,
      atCount,
      fansData: {
        count: fansCount,
        list: fansList
      },
      followersData: {
        count: followersCount,
        list: followersList
      },
    }
  })
})

// 广场
router.get('/square', loginRedirect, async (ctx, next) => {
  // 获取微博数据，第一页
  const result = await getSquareBlogList(0)
  const {
    isEmpty,
    blogList,
    pageSize,
    pageIndex,
    count
  } = result.data || {}

  await ctx.render('square', {
    blogData: {
      isEmpty,
      blogList,
      pageSize,
      pageIndex,
      count
    }
  })
})

// atMe 路由
router.get('/at-me', loginRedirect, async (ctx, next) => {
  const {
    id: userId
  } = ctx.session.userInfo

  // 获取 @ 数量
  const atCountResult = await getAtMeCount(userId)
  const {
    count: atCount
  } = atCountResult.data

  // 获取第一页列表
  const result = await getAtMeBlogList(userId)
  const {
    isEmpty,
    blogList,
    pageSize,
    pageIndex,
    count
  } = result.data

  // 渲染页面
  await ctx.render('atMe', {
    atCount,
    blogData: {
      isEmpty,
      blogList,
      pageSize,
      pageIndex,
      count
    }
  })

  // 标记为已读（放在 渲染页面 的下面，减少渲染页面的时间和负载）
  if (atCount > 0) {
    await markAsRead(userId)
  }
})

module.exports = router