/**
 * @description 用户关系 单元测试
 * @author ljf
 */

const server = require('../server')
const { getFans, getFollowers } = require('../../src/controller/user-relation')
// api 只有关注和取消关注，而获取粉丝列表和关注人列表，只能通过 controller 来测试

const {
  // 张三
  ID,
  COOKIE,
  USER_NAME,
  // 李四
  ID_1,
  USER_NAME_1,
} = require('../testUserInfo')

// 前提条件：先让张三取消关注李四（为了避免现在的张三关注了李四）
test('无论如何，先取消关注', async () => {
  const res = await server
    .post('/api/profile/unFollow')
    .send({
      userId: ID_1,
    })
    .set('cookie', COOKIE)
  expect(1).toBe(1) // 一定让它通过
})

// 添加关注
test('张三关注李四，应该成功', async () => {
  const res = await server
    .post('/api/profile/follow')
    .send({
      userId: ID_1,
    })
    .set('cookie', COOKIE)
  expect(res.body.errno).toBe(0)
})

// 获取粉丝
test('获取李四的粉丝，应该有张三', async () => {
  const result = await getFans(ID_1)
  const { count, fansList } = result.data
  const hasUserName = fansList.some((fansInfo) => {
    return fansInfo.userName === USER_NAME
  })
  expect(count > 0).toBe(true)
  expect(hasUserName).toBe(true)
})

// 获取关注人
test('获取张三的粉丝，应该有李四', async () => {
  const result = await getFollowers(ID)
  const { count, followersList } = result.data
  const hasUserName = followersList.some((followersInfo) => {
    return followersInfo.userName === USER_NAME_1
  })
  expect(count > 0).toBe(true)
  expect(hasUserName).toBe(true)
})

// 获取 @ 列表
test('获取张三的 @ 列表，应该有李四', async () => {
  const res = await server.get('/api/user/getAtList').set('cookie', COOKIE)
  const atList = res.body
  const hasUserName = atList.some((item) => {
    // '昵称 - userName'
    console.log('每一项', item)
    return item.indexOf(`- ${USER_NAME_1}`) > 0
  })
  console.log('昵称', hasUserName)
  expect(hasUserName).toBe(true)
})

// 取消关注
test('张三取消关注李四，应该成功', async () => {
  const res = await server
    .post('/api/profile/unFollow')
    .send({
      userId: ID_1,
    })
    .set('cookie', COOKIE)
  expect(res.body.errno).toBe(0)
})
