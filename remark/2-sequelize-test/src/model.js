const Sequileze = require('sequelize')
const seq = require('./seq')

// 创建 User 模型，这里写的是 user ，但是数据表的名字是 users
const User = seq.define('user', {
  // id 会自动创建，并设为主键、自增
  userName: {
    type: Sequileze.STRING, // varchar(255)
    allowNull: false, // 是否允许为空
  },
  password: {
    type: Sequileze.STRING,
    allowNull: false,
  },
  nickName: {
    type: Sequileze.STRING,
    comment: '昵称' // 描述
  }
});

// 创建 Blog 模型
const Blog = seq.define('blog', {
  title: {
    type: Sequileze.STRING,
    allowNull: false
  },
  content: {
    type: Sequileze.TEXT,
    allowNull: false
  },
  userId: {
    type: Sequileze.INTEGER,
    allowNull: false
  }
})

// 关联外键（推荐两种方式都写上）
// 方式一（多对一）
// 查询主体是 Blog ，并且附带出 User  （await Blog.findAndCountAll() 与 include[{model: User}] ）
Blog.belongsTo(User, {
  // 创建外键 Blog.userId -> User.id
  foreignKey: 'userId'
})

// 如果把 Blog 的 userId 属性去掉，那么直接用下面的一行代码，系统会自动生成 Blog.userId -> User.id 的外键
// Blog.belongsTo(User)

// 方式二（一对多）
// 查询主体是 User ，并且附带出 Blog  （await User.findAndCountAll() 与 include[{model: Blog}] ）
User.hasMany(Blog, {
  // 创建外键 Blog.userId -> User.id
  foreignKey: 'userId'
})

module.exports = {
  User,
  Blog
}