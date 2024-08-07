/**
 * @description 存储配置
 * @author ljf
 */

const {
  isProd
} = require('../utils/env')

let REDIS_CONF = {
  port: 6379, // 启动 redis 的端口号
  host: '127.0.0.1' // 本地地址
}

let MYSQL_CONF = {
  host: 'localhost', // 数据库本地地址
  user: 'root', // 数据库用户名称
  password: '0000', // 数据库用户密码
  port: '3306', // 数据库默认端口
  database: 'koa2_weibo_db' // 项目用到的某个数据库
}

// 通过环境变量，动态修改各种配置
if (isProd) {
  // 线上得 redis 配置
  REDIS_CONF = {
    port: 6379,
    host: '127.0.0.1'
  }

  // 线上的 mysql 配置
  MYSQL_CONF = {
    host: 'localhost',
    user: 'root',
    password: '0000',
    port: '3306',
    database: 'koa2_weibo_db'
  }
}

module.exports = {
  REDIS_CONF,
  MYSQL_CONF
}