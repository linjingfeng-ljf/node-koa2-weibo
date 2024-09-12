/**
 * @description 常量集合
 * @author ljf
 */

module.exports = {
  DEFAULT_PICTURE:
    'https://himg.bdimg.com/sys/portraitn/item/public.1.9f881815.23ngyp22z5iXaUmw0KWPEg',
  PAGE_SIZE: 5,

  // 正则表达式，匹配 '@昵称 - userName'
  // @(.+?) 是 @昵称（遇到后面是空格就结束，第一个括号是昵称的， .+? 是多个任意字符）
  // \s-\s 是 横杠前后都是空格
  // (\w+?)\b 是 用户名（\b 是字母结尾，第二个括号是用户名， w+? 是多个英文或下划线）
  REG_FOR_AT_WHO: /@(.+?)\s-\s(\w+?)\b/g,
}
