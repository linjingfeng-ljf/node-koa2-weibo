/**
 * @description res 的数据模型
 * @author ljf
 */

/**
 * 基础模块
 */
class BaseModel {
  // class 类 ， constructor 构造函数
  constructor({
    errno,
    data,
    message
  }) {
    this.errno = errno
    if (data) {
      this.data = data
    }
    if (message) {
      this.message = message
    }
  }
}

// {
//   errno: 0,
//   data: {
//     userName: 'xxx'
//   }
// } 
// {
//   errno: -1,
//   message: 'xxx'
// }

/**
 * 成功的数据模型
 */
class SuccessModel extends BaseModel {
  // extends 继承父类
  constructor(data = {}) {
    super({
      errno: 0,
      data
    })
  }
}

/**
 * 失败的数据类型
 */
class ErrorModel extends BaseModel {
  constructor({
    errno,
    message
  }) {
    super({
      errno,
      message
    })
  }
}

module.exports = {
  SuccessModel,
  ErrorModel
}