/**
 * @description utils controller
 * @author ljf
 */

const path = require('path')
const { ErrorModel, SuccessModel } = require('../model/ResModel')
const { uploadFileSizeFailInfo } = require('../model/ErrorInfo')
const fse = require('fs-extra')

// 存储目录
const DIST_FOLDER_PATH = path.join(__dirname, '..', '..', 'uploadFiles')
// __dirname 是当前文件，两个 .. 是上层的上层，就是 src 的同级目录，找到 uploadFiles 文件夹

// 判断文件夹是否存在，不存在的话，就新建一个（下面这段代码只会在服务器启动时，运行一次）
// app.js 文件 调用 utilsAPIRouter 的时候，会先执行这里（app.js -> router/api/utils.js -> controller/utils.js）
fse.pathExists(DIST_FOLDER_PATH).then((exist) => {
  if (!exist) {
    fse.ensureDir(DIST_FOLDER_PATH) // 新建文件夹
  }
})

// 文件最大体积 1M
const MIX_SIZE = 1024 * 1024 * 1024

// 文件操作都是IO操作，异步的，所以要用 async 和 await
/**
 * 保存文件
 * @param {string} name 文件名
 * @param {string} type 文件类型
 * @param {number} size 文件体积大小
 * @param {string} filePath 文件路径
 */
async function saveFile({ name, type, size, filePath }) {
  if (size > MIX_SIZE) {
    await fse.remove(filePath) // 文件过大时，先删了它，不要占用内存空间
    return new ErrorModel(uploadFileSizeFailInfo)
  }

  // 移动文件
  const fileName = Date.now() + '.' + name // 新的文件名，防止重名
  const distFilePath = path.join(DIST_FOLDER_PATH, fileName) // 新的存储目录和新的文件名
  await fse.move(filePath, distFilePath) // 将文件的旧路径移动到新路径去

  // 返回信息
  // '/2.png'
  // 参考 app.js 文件的静态文件处理 app.use(koaStatic(path.join(__dirname, '..', 'uploadFiles')))
  return new SuccessModel({
    url: '/' + fileName,
  })

  // 备注：
  // 上面的“移动文件” 和 “返回信息”，这里是单台机器存储的
  // 如果多台机器都运行了这个后台项目，那么存储的图片就不会共享了
  // 一般生产环境，都会有统一文件服务，就是把上传的图片或者文件，放到同一个地方，统一管理，可以买云服务之类的
  // 所以生产环境，是不用上面的代码的，直接调用统一文件服务的接口
}

module.exports = {
  saveFile,
}
