/**
 * @description 连接 redis 的方法 get set
 * @author ljf
 */

const redis = require('redis')
const {
  REDIS_CONF
} = require('../conf/db')
// 调用 REDIS_CONF ，是为了分层分模块，统一管理变量

// 创建客户端
const redisClient = redis.createClient(REDIS_CONF.port, REDIS_CONF.host)
// 第一个参数引用端口号，第二个参数引用本地地址

redisClient.on('error', err => {
  console.error('redis error', err)
})

/**
 * redis set
 * @param {string} key 键
 * @param {string} val 值
 * @param {number} timeout 过期时间，单位 s 
 */
function set(key, val, timeout = 60 * 60) {
  if (typeof val === 'object') {
    val = JSON.stringify(val)
  }
  redisClient.set(key, val) // 设置某一个缓存
  redisClient.expire(key, timeout) // 多长时间后，缓存将销毁
}

/**
 * redis get
 * @param {string} key 键 
 */
function get(key) {
  // 后台访问数据库，是IO操作，是异步的，所以需要使用 Promise
  const promise = new Promise((resolve, reject) => {
    redisClient.get(key, (err, val) => {
      if (err) {
        reject(err)
        return
      }
      if (val == null) {
        resolve(null)
        return
      }
      // try catch 尝试一下能不能将 val 转换成 JSON对象，不能的话，就直接返回了
      try {
        resolve(JSON.parse(val))
      } catch {
        resolve(val)
      }
    })
  })
  return promise
}

module.exports = {
  set,
  get
}