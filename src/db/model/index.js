/**
 * @description 数据模型入口文件
 * @author ljf
 */

const User = require('./User')
const Blog = require('./Blog')
const UserRelation = require('./UserRelation')
const AtRelation = require('./AtRelation')

// 外键设置：Blog 的 userId 对上 User 的 id（博客与用户的关系）
Blog.belongsTo(User, {
  foreignKey: 'userId',
})

// 另一种外键设置，暂时没用到，先不写
// User.hasMany(Blog)

// UserRelation 表的 followerId 和 userId 都要对应上 User 表的 id
// 两个表之间存在两个外键，所以两种外键的方法都要用上（两个外键不能用同一种方法）（一般设计的话，一张表最好不要有3个及以上的外键）
UserRelation.belongsTo(User, {
  // UserRelation 表的 followerId 去对应 User 表的 id（多对一）（关注人与粉丝的关系）
  // 查询的时候 await UserRelation.findAndCountAll() 与 include:[{model: User}]
  // UserRelation 放在前面，所以 UserRelation 为主体，await UserRelation.findAndCountAll()
  foreignKey: 'followerId',
})
User.hasMany(UserRelation, {
  // User 表的 id 去对应 UserRelation 表的 userId（一对多）（关注人与粉丝的关系）
  // 查询的时候 await User.findAndCountAll() 与 include:[{model: UserRelation}]
  // User 放在前面，所以 User 为主体，await User.findAndCountAll()
  foreignKey: 'userId',
})

// 外键设置：Blog 的 userId 对上 UserRelation 的 followerId（博客与关注人的关系，在首页用到）
// Blog 的 userId 已经关联了两张表了（这里涉及到三张表，所以可以同时使用 Blog.belongsTo() ）
// 在数据库查询 Blog 表的外键时，是没有关联到 UserRelation 的 followerId 的，因为上面已经关联了 User 的 id（这里的关联是 sequelize 处理，并没有在数据库层做）
Blog.belongsTo(UserRelation, {
  foreignKey: 'userId',
  targetKey: 'followerId', // 默认关联都是另一张表的 id ，如果关联的不是 id ，那么就用这种方法
})

// 外键设置：Blog 的 id 对上 AtRelation 的 blogId（博客与@列表的关系，在首页用到，即某条博客@了哪些人）
// 业务的查询主体是博客，所以用 Blog.hasMany(AtRelation, {})
Blog.hasMany(AtRelation, {
  foreignKey: 'blogId',
})

module.exports = {
  User,
  Blog,
  UserRelation,
  AtRelation,
}
