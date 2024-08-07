/**
 * @description sequelize 同步数据库
 * @author ljf
 */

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
  force: true // 表示强制覆盖数据库原有表（这两行代码，只能二选一）
  // alter: true // 不会覆盖数据库原有数据（这两行代码，只能二选一）
}).then(() => {
  console.log('sync ok')
  process.exit() // 退出数据库连接
})