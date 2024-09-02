/**
 * @description 微博数据模型单元测试
 * @author ljf
 */

const { Blog } = require('../../src/db/model/index')

test('Blog 微博数据模型的各个属性，符合预期', () => {
  // build 会构建一个内存的 Blog 实例，但不会提交到数据库中
  // 这个测试只是验证一下 Blog 模型的各个属性是否符合预期，它不会去访问数据库，所以不是异步的，不需要 async 和 await
  const user = Blog.build({
    userId: 1,
    content: '微博内容',
    image: '/test.png',
  })

  // 验证各个属性
  expect(user.userId).toBe(1)
  expect(user.content).toBe('微博内容')
  expect(user.image).toBe('/test.png')
})
