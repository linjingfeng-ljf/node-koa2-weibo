/**
 * @description sequelize 实例
 * @author ljf
 */

const Sequilize = require('sequelize')
const {
  MYSQL_CONF
} = require('../conf/db')
const {
  isProd,
  isTest
} = require('../utils/env')

const {
  host,
  user,
  password,
  database
} = MYSQL_CONF

// 线下环境
const conf = {
  host, // 本地
  dialect: 'mysql' // 连接的是 mysql 数据库
}

// 如果在单元测试时，不要在服务端的黑窗口，打印 sql 语句
if (isTest) {
  conf.logging = () => {}
}

// 线上环境：使用连接池（稳定，用于大量的连接）
if (isProd) {
  conf.pool = {
    max: 5, // 连接池最大的连接数
    min: 0, // 最小的连接数
    idle: 10000 // 连接池10秒内没有被使用的话，则释放
  }
}

const seq = new Sequilize(database, user, password, conf)
// 括号里面的参数：数据库名称，用户名，密码，配置参数

// 测试连接
// seq.authenticate().then(() => {
//   console.log('ok')
// }).catch(() => {
//   console.log('err')
// })

module.exports = seq