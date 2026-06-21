// data.js
module.exports = {
  services: [
    { id: 1, name: '家庭保洁', icon: '🧹' },
    { id: 2, name: '月嫂/育儿', icon: '👶' },
    { id: 3, name: '家电维修', icon: '🔧' },
    { id: 4, name: '搬家服务', icon: '📦' }
  ],

  staffs: [
    { id: 1, name: '王阿姨', age: 42, skill: '家庭保洁', price: 80, desc: '5年经验，细心负责', rating: 4.8 },
    { id: 2, name: '刘阿姨', age: 38, skill: '家庭保洁', price: 75, desc: '擅长深度清洁', rating: 4.6 },
    { id: 3, name: '张师傅', age: 45, skill: '家电维修', price: 100, desc: '水电/电器全修', rating: 4.9 },
    { id: 4, name: '陈姐', age: 36, skill: '月嫂/育儿', price: 150, desc: '持月嫂证，育婴师', rating: 4.7 }
  ],

  orders: [],
  comments: [
    { staffId: 1, user: '小李', score: 5, text: '非常干净，准时！' },
    { staffId: 1, user: '王女士', score: 4, text: '还不错～' }
  ],
  feedbacks: []
}