const {
  Blog,
  User
} = require('./model')

  !(async function () {
    // 查询一条记录
    // const zhangsan = await User.findOne({
    //   where: {
    //     userName: 'zhangsan'
    //   }
    // })
    // console.log('zhangsan', zhangsan.dataValues)

    // 查询特定的列
    // const zhangsanName = await User.findOne({
    //   attributes: ['userName', 'nickName'],
    //   where: {
    //     userName: 'zhangsan'
    //   }
    // })
    // console.log('zhangsanName', zhangsanName.dataValues)

    // 查询一个列表
    // const zhangsanBlogList = await Blog.findAll({
    //   where: {
    //     userId: 1
    //   },
    //   order: [
    //     ['id', 'desc']
    //   ]
    // })
    // console.log('zhangsanBlogList', zhangsanBlogList.map(item => item.dataValues))

    // 分页
    // const blogPageList = await Blog.findAll({
    //   limit: 2, // 限制本次查询2条
    //   offset: 2, // 跳过多少条
    //   order: [
    //     ['id', 'desc']
    //   ]
    // })
    // console.log('blogPageList', blogPageList.map(item => item.dataValues))

    // 查询总数
    // const blogListAndCount = await Blog.findAndCountAll({
    //   limit: 2,
    //   offset: 2
    // })
    // console.log('blogListAndCount', blogListAndCount.count, blogListAndCount.rows.map(item => item.dataValues))
    // // count 返回总数； rows 返回查询的数据

    // 连表查询1
    // const blogListWithUser = await Blog.findAndCountAll({
    //   order: [
    //     ['id', 'desc']
    //   ],
    //   // include 是连表查询的内容
    //   include: [{
    //     model: User,
    //     attributes: ['userName', 'nickName'],
    //     where: {
    //       userName: 'zhangsan'
    //     }
    //   }]
    // })
    // console.log('blogListWithUser', blogListWithUser.count, blogListWithUser.rows.map(item => {
    //   const blogVal = item.dataValues
    //   blogVal.user = blogVal.user.dataValues // 连表查询返回的内容（只有1条数据）
    //   return blogVal
    // }))

    // 连表查询2
    const userListWithBlog = await User.findAndCountAll({
      attributes: ['userName', 'nickName'],
      include: [{
        model: Blog
      }]
    })
    console.log('userListWithBlog', userListWithBlog.count, userListWithBlog.rows.map(item => {
      const userVal = item.dataValues
      userVal.blogs = userVal.blogs.map(val => val.dataValues) // 连表查询返回的内容（有很多条）
      return userVal
    }))
  })()