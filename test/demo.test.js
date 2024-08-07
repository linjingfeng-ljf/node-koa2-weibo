/**
 * @description test demo
 * @author ljf
 */

function sum(a, b) {
  return a + b
}

// test 是单元测试
// expect 是期待什么值
// toBe 是等于什么值（值类型）
test('10 + 20 应该等于 30', () => {
  const res = sum(10, 20)
  expect(res).toBe(30)
})

// test('10 + 20 应该不等于 40', () => {
//   const res = sum(10, 20)
//   expect(res).not.toBe(40)
// })