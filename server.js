const express = require('express')
const cors = require('cors')
const db = require('./data.js')

const app = express()
app.use(cors())
app.use(express.json())
app.use(express.static('public'))

/* ===== API ===== */

// 服务类型
app.get('/api/services', (_, res) => res.json(db.services))

// 服务人员列表 / 按技能筛选
app.get('/api/staffs', (req, res) => {
  const { skill } = req.query
  if (skill) return res.json(db.staffs.filter(s => s.skill === skill))
  res.json(db.staffs)
})

// 单个人员
app.get('/api/staffs/:id', (req, res) => {
  const s = db.staffs.find(i => i.id == req.params.id)
  if (!s) return res.status(404).json({ msg: 'not found' })
  res.json(s)
})

// 评价列表
app.get('/api/comments', (req, res) => {
  const { staffId } = req.query
  res.json(staffId ? db.comments.filter(c => c.staffId == staffId) : db.comments)
})

// 提交评价
app.post('/api/comments', (req, res) => {
  const { staffId, user, score, text } = req.body
  db.comments.push({ staffId: Number(staffId), user, score: Number(score), text })
  res.json({ msg: '评价成功' })
})

// 预约
app.post('/api/orders', (req, res) => {
  const o = { id: Date.now(), ...req.body, status: '待接单', time: new Date().toLocaleString() }
  db.orders.push(o)
  res.json({ msg: '预约成功', order: o })
})

// 用户反馈
app.post('/api/feedback', (req, res) => {
  db.feedbacks.push({ ...req.body, time: new Date().toLocaleString() })
  res.json({ msg: '感谢您的反馈！' })
})

/* ===== 启动 ===== */
const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log('✅ 家政系统运行：http://localhost:' + PORT))