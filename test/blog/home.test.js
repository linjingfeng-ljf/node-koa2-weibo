/**
 * @description 首页 test
 * @author ljf
 */

const server = require('../server')
// const {
//   COOKIE
// } = require('../testUserInfo') // 这种方法调用的 COOKIE ，在创建微博的测试中，显示“10005 您尚未登录”，就是 COOKIE 无效（不知道为什么）

// 存储微博 id
let BLOG_ID = ''

// 获取 COOKIE 有两种方法：
// 方法1（操作方法）：直接在浏览器登录一下，拿到临时的 COOKIE ，不过时间久了，每次都要更换 COOKIE
// const COOKIE = 'weibo.sid=hnufcsfBaVKdv7HBAPdo2hsRDk1mTVsW; weibo.sid.sig=e8p2GywwKgNChVWl5vI9VjT3FyY'
// 方法2（流程复杂）：重新写一个注册 登录 删除的测试流程，就能拿到 COOKIE（参考测试文件夹 user 的 login.test.js ）

// 用户信息（为了获取 COOKIE）
const userName = `u_${Date.now()}`
const password = `p_${Date.now()}`
const testUser = {
  userName,
  password,
  nickName: userName,
  gender: 1,
}

// 存储 cookie（为了获取 COOKIE）
let COOKIE = ''

// 注册（为了获取 COOKIE）
test('注册一个用户，应该成功', async () => {
  const res = await server.post('/api/user/register').send(testUser)
  expect(res.body.errno).toBe(0)
})

// 登录（为了获取 COOKIE）
test('登录，应该成功', async () => {
  const res = await server.post('/api/user/login').send({
    userName,
    password,
  })
  expect(res.body.errno).toBe(0)
  COOKIE = res.headers['set-cookie'].join(';')
})

// -------------------------- 以下才是要测试的 ------------------------------

// 创建微博
test('创建一条微博，应该成功', async () => {
  // 定义测试内容
  const content = '单元测试自动创建的微博_' + Date.now()
  const image = '/xxx.png'

  // 开始测试
  const res = await server
    .post('/api/blog/create')
    .send({
      content,
      image,
    })
    .set('cookie', COOKIE)
  expect(res.body.errno).toBe(0)
  expect(res.body.data.content).toBe(content)
  expect(res.body.data.image).toBe(image)

  // 记录微博 id
  BLOG_ID = res.body.data.id
})

// 加载第一页数据
test('首页，加载第一页数据', async () => {
  const res = await server.get(`/api/blog/loadMore/0`).set('cookie', COOKIE)
  expect(res.body.errno).toBe(0)

  const data = res.body.data

  // toHaveProperty 表示对象里面应该有这个属性
  expect(data).toHaveProperty('isEmpty')
  expect(data).toHaveProperty('blogList')
  expect(data).toHaveProperty('pageSize')
  expect(data).toHaveProperty('pageIndex')
  expect(data).toHaveProperty('count')
})

// ------------------------------- 以上才是要测试的 ---------------------------------

// 删除（为了获取 COOKIE）
test('删除用户，应该成功', async () => {
  const res = await server.post('/api/user/delete').set('cookie', COOKIE)
  expect(res.body.errno).toBe(0)
})

// 退出（为了获取 COOKIE）
test('退出登录，应该成功', async () => {
  const res = await server.post('/api/user/logout').set('cookie', COOKIE)
  expect(res.body.errno).toBe(0)
})
