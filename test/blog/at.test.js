/**
 * @description 微博 @ 关系 test
 * @author ljf
 */

const server = require('../server')
const { COOKIE, USER_NAME_1, COOKIE_1 } = require('../testUserInfo')

let BLOG_ID

test('张三创建一条微博，@李四，应该成功', async () => {
  const content = '单元测试自动创建的微博 @李四 - ' + USER_NAME_1
  const res = await server
    .post('/api/blog/create')
    .send({
      content,
    })
    .set('cookie', COOKIE)
  expect(res.body.errno).toBe(0)

  // 记录微博 id
  BLOG_ID = res.body.data.id
})

test('获取李四的 @ 列表（第一页），应该有刚刚创建的微博', async () => {
  const res = await server
    .get('/api/atMe/loadMore/0') // 李四的 @ 列表可能有很多条，但它是倒叙排列的，所以第一页肯定有刚刚创建的微博
    .set('cookie', COOKIE_1)
  expect(res.body.errno).toBe(0)

  const data = res.body.data
  const blogList = data.blogList
  const isHaveCurBlog = blogList.some((blog) => blog.id === BLOG_ID)
  expect(isHaveCurBlog).toBe(true)
})
