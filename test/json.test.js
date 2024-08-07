/**
 * @description json test
 * @author ljf
 */

const server = require('./server')

// 网络请求都是异步的，所以要用 async 和 await
// test 是单元测试
// expect 是期待什么值
// toEqual 是等于什么值（对象类型）
test('json 接口返回数据格式正确', async () => {
  const res = await server.get('/json')
  expect(res.body).toEqual({
    title: 'koa2 json'
  })
  expect(res.body.title).toBe('koa2 json')
})