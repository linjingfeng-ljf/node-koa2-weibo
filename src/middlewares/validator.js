/**
 * @description json schema 验证中间件
 * @author ljf
 */

const { ErrorModel } = require('../model/ResModel')
const { jsonSchemaFileInfo } = require('../model/ErrorInfo')

/**
 * 生成 json schema 验证中间件
 * @param {function} validateFn 验证函数
 */
function genValidator(validateFn) {
  // 定义中间件函数
  async function validator(ctx, next) {
    // 校验
    const data = ctx.request.body

    // 如果不符合校验规则，函数会返回一个错误对象；如果符合校验规则，函数会返回 undefined
    const error = validateFn(data)
    if (error) {
      // 验证失败
      ctx.body = new ErrorModel(jsonSchemaFileInfo)
      return
    }

    // 验证成功，next 继续
    await next()
  }

  // 返回中间件
  return validator
}

module.exports = {
  genValidator,
}
