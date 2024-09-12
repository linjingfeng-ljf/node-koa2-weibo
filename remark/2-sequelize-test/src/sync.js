const seq = require('./seq')

require('./model')

// 测试连接
seq.authenticate().then(() => {
  console.log('auth ok')
}).catch(() => {
  console.log('auth err')
})

// 执行同步
seq.sync({
  force: true // 表示强制覆盖数据库原有表
}).then(() => {
  console.log('sync ok')
  process.exit() // 退出数据库连接
})