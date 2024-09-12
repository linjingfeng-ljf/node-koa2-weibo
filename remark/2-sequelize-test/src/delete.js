const {
  User,
  Blog
} = require('./model')

  !(async function () {
    // 删除一条博客
    // const delBlogRes = await Blog.destroy({
    //   where: {
    //     id: 4
    //   }
    // })
    // console.log('delBlogRes', delBlogRes)

    // 删除用户
    // 如果删除时，有外键关联，可能会删除不成功
    // 解决方法：在 mysql 软件，修改外键的属性 On Update 和 On Delete 都为 CASCADE
    const delUserRes = await User.destroy({
      where: {
        id: 1
      }
    })
    console.log('delUserRes', delUserRes)
  })()