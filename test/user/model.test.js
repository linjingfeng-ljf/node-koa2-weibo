/**
 * @description user model test
 * @author ljf
 */

const { User } = require('../../src/db/model/index')

test('User 用户数据模型的各个属性，符合预期', () => {
  // build 会构建一个内存的 User 实例，但不会提交到数据库中
  // 这个测试只是验证一下 User 模型的各个属性是否符合预期，它不会去访问数据库，所以不是异步的，不需要 async 和 await
  const user = User.build({
    userName: 'zhangsan',
    password: 'p123456',
    nickName: '张三',
    // gender: 1,
    picture: '/xxx.png',
    city: '东莞',
  })

  // 验证各个属性
  expect(user.userName).toBe('zhangsan')
  expect(user.password).toBe('p123456')
  expect(user.nickName).toBe('张三')
  expect(user.gender).toBe(3) // 测试 gender 默认值
  expect(user.picture).toBe('/xxx.png')
  expect(user.city).toBe('东莞')
})
