/**
 * @description utils api 路由
 * @author ljf
 */

const router = require('koa-router')()
const {
  loginCheck
} = require('../../middlewares/loginChecks')
const koaForm = require('formidable-upload-koa')
const {
  saveFile
} = require('../../controller/utils')

router.prefix('/api/utils')

router.post('/upload', loginCheck, koaForm(), async (ctx, next) => {
  const file = ctx.req.files['file']
  if (!file) {
    // 如果没有上传文件，就直接返回，那么路由就走 404
    return
  }
  const {
    size,
    path,
    name,
    type
  } = file

  // 调用 controller 层逻辑
  ctx.body = await saveFile({
    name,
    type,
    size,
    filePath: path
  })
})

module.exports = router