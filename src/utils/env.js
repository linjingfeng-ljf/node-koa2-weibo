/**
 * @description 环境变量
 * @author ljf
 */

// 在 package.json 文件中，拿到环境变量的值
const ENV = process.env.NODE_ENV

module.exports = {
  isDEV: ENV === 'dev',
  notDEV: ENV !== 'dev',
  isProd: ENV === 'production',
  notProd: ENV !== 'production',
  isTest: ENV === 'test',
  notTest: ENV !== 'test'
}