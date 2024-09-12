const Sequilize = require('sequelize')

// 线下环境
const conf = {
  host: 'localhost', // 本地
  dialect: 'mysql' // 连接的是 mysql 数据库
}

// 线上环境：使用连接池（稳定，用于大量的连接）
// conf.pool = {
//   max: 5, // 连接池最大的连接数
//   min: 0, // 最小的连接数
//   idle: 10000 // 连接池10秒内没有被使用的话，则释放
// }

const seq = new Sequilize('koa2_weibo_db', 'root', '0000', conf)
// 括号里面的参数：数据库名称，用户名，密码，配置参数

// 测试连接（放在 sync.js 文件）
// seq.authenticate().then(() => {
//   console.log('ok')
// }).catch(() => {
//   console.log('err')
// })

module.exports = seq