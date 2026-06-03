// ========================================
// app.js — 小程序入口文件
// 类似 C 语言的 main() 函数，全局生命周期
// ========================================

App({

  /**
   * 小程序启动时触发（全局只触发一次）
   * 类似嵌入式系统的上电初始化
   */
  onLaunch() {
    console.log('[App] 小程序启动');

    // 从本地存储读取任务数据（类似 EEPROM 读写）
    const tasks = wx.getStorageSync('tasks');
    if (!tasks) {
      // 首次启动，写入初始数据
      wx.setStorageSync('tasks', []);
    }

    // 获取系统信息（类似获取芯片型号、平台信息）
    const systemInfo = wx.getSystemInfoSync();
    this.globalData.systemInfo = systemInfo;
  },

  /**
   * 小程序显示时触发（从后台切换到前台）
   * 类似中断唤醒
   */
  onShow() {
    console.log('[App] 小程序显示');
  },

  /**
   * 小程序隐藏时触发（切换到后台）
   * 类似进入低功耗休眠模式
   */
  onHide() {
    console.log('[App] 小程序隐藏');
  },

  /**
   * 全局共享数据（类似 C 的全局变量）
   * 所有页面都可通过 getApp() 访问
   */
  globalData: {
    systemInfo: null,
    userInfo: null
  }
});
