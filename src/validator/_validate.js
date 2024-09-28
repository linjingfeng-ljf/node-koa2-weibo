/**
 * @description json schema 校验
 * @author ljf
 */

const Ajv = require('ajv')
const ajv = new Ajv({
  // allErrors: true // 输出所有的错误（比较慢）
})

/**
 * json schema 校验
 * @param {Object} schema json schema 规则
 * @param {*} data 待校验的数据
 */
function validate(schema, data = {}) {
  const valid = ajv.validate(schema, data)
  // 不符合校验规则，valid 为 false，返回第一个错误
  if (!valid) {
    return ajv.errors[0]
  }
}

module.exports = validate
