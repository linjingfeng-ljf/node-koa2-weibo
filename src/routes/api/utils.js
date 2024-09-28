/**
 * @description utils api 路由
 * @author ljf
 */

const router = require('koa-router')()
const { loginCheck } = require('../../middlewares/loginChecks')
const koaForm = require('formidable-upload-koa')
const { saveFile } = require('../../controller/utils')

router.prefix('/api/utils')

router.post('/upload', loginCheck, koaForm(), async (ctx, next) => {
  // koaForm() 中间件会将上传的文件存放在 ctx.req.files 中
  const file = ctx.req.files['file'] // 对应 public/javascript/my-ajax.js 中上传文件的 file
  if (!file) {
    // 如果没有上传文件，就直接返回，没有调用 ctx.body ，前端接收到的状态码为 404
    return
  }
  const { size, path, name, type } = file

  // 调用 controller 层逻辑
  ctx.body = await saveFile({
    name,
    type,
    size,
    filePath: path,
  })
})

module.exports = router
