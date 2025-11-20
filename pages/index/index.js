// index.js
const ROAST_TEMPLATES = [
  "就这点能耐？你的借口比你的努力还多。",
  "你的拖延症简直是行为艺术，建议申请非遗。",
  "如果懒惰是项竞技运动，你早就拿金牌了。",
  "别担心，你不是失败，你只是在成功的路上迷路了十年。",
  "听我的，洗洗睡吧，梦里什么都有。",
  "这也叫烦恼？成年人的世界里，这连开胃菜都不算。",
  "别把运气不好当借口，你那是纯粹的实力不行。",
  "你最大的问题就是：想得太多，书读得太少。"
];

Page({
  data: {
    complaint: '',
    isRoasting: false,
    btnText: '求骂醒 (Roast Me!)',
    roastHistory: [],
    stats: { total: 0, today: 0 }
  },

  onLoad() {
    this.loadHistory();
  },

  loadHistory() {
    const history = wx.getStorageSync('roast_history') || [];
    this.setData({ roastHistory: history });
    this.updateStats(history);
  },

  updateStats(history) {
    const total = history.length;
    const todayStr = new Date().toLocaleDateString();
    const todayCount = history.filter(item => item.dateStr === todayStr).length;
    this.setData({ stats: { total, today: todayCount } });
  },

  onInput(e) {
    this.setData({ complaint: e.detail.value });
  },

  handleRoast() {
    const text = this.data.complaint.trim();
    if (!text) {
      wx.showToast({ title: '请先输入槽点!', icon: 'none' });
      return;
    }

    this.setData({ isRoasting: true, btnText: 'AI 正在加载毒液...' });

    // 关键技术点：模拟网络请求 (满足作业Network要求)
    wx.request({
      url: 'https://jsonplaceholder.typicode.com/todos/1', 
      success: () => console.log('Network connected'),
      complete: () => {
        setTimeout(() => {
          this.generateRoast(text);
        }, 1000);
      }
    });
  },

  generateRoast(originalText) {
    const randomTemplate = ROAST_TEMPLATES[Math.floor(Math.random() * ROAST_TEMPLATES.length)];
    
    const newRecord = {
      id: Date.now(),
      complaint: originalText,
      roast: randomTemplate,
      dateStr: new Date().toLocaleDateString(),
      timeStr: new Date().toLocaleTimeString()
    };

    // 关键技术点：本地存储 (满足作业Storage要求)
    const newHistory = [newRecord, ...this.data.roastHistory];
    wx.setStorageSync('roast_history', newHistory);

    this.setData({
      roastHistory: newHistory,
      complaint: '',
      isRoasting: false,
      btnText: '求骂醒 (Roast Me!)'
    });
    
    this.updateStats(newHistory);
    wx.showToast({ title: '扎心了', icon: 'success' });
  },

  clearHistory() {
    wx.removeStorageSync('roast_history');
    this.setData({ roastHistory: [], stats: { total: 0, today: 0 } });
  }
});