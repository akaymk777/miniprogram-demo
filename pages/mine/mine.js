/**
 * ========================================
 * mine.js — "我的"页面逻辑
 * 演示：wx API 调用、用户授权、页面跳转
 * ========================================
 */

Page({

  data: {
    // 用户信息
    userInfo: {},
    hasUserInfo: false,

    // 统计面板数据
    stats: [
      { label: '总任务', value: 0 },
      { label: '已完成', value: 0 },
      { label: '未完成', value: 0 }
    ],

    // 功能菜单
    menus: [
      { icon: '📊', title: '任务统计', type: 'stats' },
      { icon: '⚙️', title: '功能说明', type: 'about' },
      { icon: '📖', title: '学习资源', type: 'resource' },
      { icon: '🔄', title: '清除所有任务', type: 'clear' }
    ]
  },

  /**
   * 页面显示时更新统计数据
   */
  onShow() {
    const tasks = wx.getStorageSync('tasks') || [];
    const total = tasks.length;
    const done = tasks.filter(t => t.done).length;

    this.setData({
      'stats[0].value': total,
      'stats[1].value': done,
      'stats[2].value': total - done
    });
  },

  /**
   * 获取用户信息（微信头像昵称）
   * wx.getUserProfile — 调用微信 API 获取用户信息
   *
   * 注意：
   * - 2.27.1 版本后需用头像昵称填写能力
   * - 此处使用新版头像选择组件
   */
  getUserProfile() {
    // 新版：使用 button open-type="chooseAvatar" + input type="nickname"
    // 这里演示旧版 API（如需新版，可参照微信官方文档）
    wx.getUserProfile({
      desc: '用于展示用户信息',
      success: (res) => {
        console.log('[Mine] 获取用户信息成功', res.userInfo);
        this.setData({
          userInfo: res.userInfo,
          hasUserInfo: true
        });
        wx.showToast({ title: '登录成功', icon: 'success' });
      },
      fail: (err) => {
        console.log('[Mine] 获取用户信息失败', err);
        wx.showToast({ title: '已取消', icon: 'none' });
      }
    });
  },

  /**
   * 菜单点击事件
   * e.currentTarget.dataset.type — 获取 data-type 属性值
   */
  onMenuTap(e) {
    const type = e.currentTarget.dataset.type;

    switch (type) {
      case 'stats':
        // 页面跳转方式1：wx.navigateTo（保留当前页，可返回）
        // 类似在浏览器的历史栈中 push 新页面
        wx.showToast({ title: '当前页面即展示统计', icon: 'none' });
        break;

      case 'about':
        wx.showModal({
          title: '功能说明',
          content: '这是一个微信小程序入门 Demo。\n\n'
                 + '涵盖知识点：\n'
                 + '• 数据绑定 {{ }}\n'
                 + '• 列表渲染 wx:for\n'
                 + '• 条件渲染 wx:if\n'
                 + '• 事件处理 bindtap\n'
                 + '• 本地存储 Storage\n'
                 + '• 页面跳转 navigateTo\n'
                 + '• TabBar 导航\n'
                 + '• 用户授权 API\n\n'
                 + '类比 C 语言：\n'
                 + 'WXML ≈ 数据结构展示\n'
                 + 'JS   ≈ 业务逻辑\n'
                 + 'WXSS ≈ 寄存器配置',
          showCancel: false,
          confirmText: '我理解了'
        });
        break;

      case 'resource':
        wx.showModal({
          title: '学习资源推荐',
          content: '1. 微信官方文档\n'
                 + 'developers.weixin.qq.com\n\n'
                 + '2. TDesign 组件库\n'
                 + 'tdesign.tencent.com/miniprogram\n\n'
                 + '3. 微信云开发\n'
                 + '快速搭建后端服务\n\n'
                 + '4. B站教学视频\n'
                 + '搜索"微信小程序入门"',
          showCancel: false,
          confirmText: '知道了'
        });
        break;

      case 'clear':
        this.clearAllTasks();
        break;

      default:
        break;
    }
  },

  /**
   * 清除所有任务
   */
  clearAllTasks() {
    wx.showModal({
      title: '警告',
      content: '确定要清除所有任务吗？此操作不可恢复。',
      confirmColor: '#FF0000',
      success: (res) => {
        if (res.confirm) {
          wx.setStorageSync('tasks', []);
          wx.showToast({ title: '已清除全部任务', icon: 'success' });
          // 通知统计更新
          this.setData({
            'stats[0].value': 0,
            'stats[1].value': 0,
            'stats[2].value': 0
          });
        }
      }
    });
  }
});
