/**
 * @description 单元测试的用户信息
 * @author ljf
 */

/**
 * 【提别提醒】cookie 是用户的敏感信息，此处只能是**测试**用户的 cookie
 * 这个 cookie 是直接在浏览器登录一下，拿到临时的，不过时间久了，每次都要更换下面的 COOKIE
 */
module.exports = {
  // 张三
  ID: 1, // 临时的
  COOKIE:
    'weibo.sid=CBVqGibJdluqdwb0LiPETK48GyQJJ1mN; weibo.sid.sig=JKOxDdUq0G8tlurQ2Kz4kYLeJqo', // 临时的
  USER_NAME: 'zhangsan', // 跟着上面的 COOKIE 变化，也是临时的

  // 李四
  ID_1: 2, // 临时的
  COOKIE_1:
    'weibo.sid=dbiLwCLRTH3sOjNkw-AsDwrUuh80awl3; weibo.sid.sig=FfmUxPkpdad9lhVhageJ_EOMP6s', // 临时的
  USER_NAME_1: 'lisi', // 跟着上面的 COOKIE 变化，也是临时的
}
