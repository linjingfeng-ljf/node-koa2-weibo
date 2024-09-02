/**
 * @description 微博数据相关的工具方法
 * @author ljf
 */

const fs = require('fs')
const path = require('path')
const ejs = require('ejs')

// fs.readFileSync() 读取文件
// path.join() 拼接文件路径
// .toString() 将读取到的文件，转换为字符串格式
const BLOG_LIST_TPL = fs
  .readFileSync(path.join(__dirname, '..', 'views', 'widgets', 'blog-list.ejs'))
  .toString()

/**
 * 根据 blogList 渲染出 html 字符串
 * @param {Array} blogList 微博列表
 * @param {boolean} canReply 是否可以回复
 */
function getBlogListStr(blogList = [], canReply = false) {
  // ejs.render() 第一个参数，html 模板；第二个参数，模板需要的数据
  return ejs.render(BLOG_LIST_TPL, {
    blogList,
    canReply,
  })
}

module.exports = {
  getBlogListStr,
}
