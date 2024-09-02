/**
 * @description 时间相关的工具函数
 * @author ljf
 */

const { format } = require('date-fns')

/**
 * 格式化时间，如 2024-07-15 10:23
 * @param {string} str 时间字符串
 */
function timeFormat(str) {
  return format(new Date(str), 'yyyy-MM-dd HH:mm')
}

module.exports = {
  timeFormat,
}
