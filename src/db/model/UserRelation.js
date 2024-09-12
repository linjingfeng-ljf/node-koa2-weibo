/**
 * @description 用户关注关系
 * @author ljf
 */

const seq = require('../seq')
const { INTEGER } = require('../types')

const UserRelation = seq.define('userRelation', {
  userId: {
    // 粉丝的 id
    type: INTEGER,
    allowNull: false,
    comment: '用户 id',
  },
  followerId: {
    // 被关注者的 id
    type: INTEGER,
    allowNull: false,
    comment: '被关注用户的 id',
  },
})

module.exports = UserRelation
