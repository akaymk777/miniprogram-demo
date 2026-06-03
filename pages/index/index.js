/**
 * ========================================
 * index.js — 任务列表页面逻辑
 * 类比：C 中的 .c 文件，处理数据和逻辑
 * ========================================
 */

// Page() 构造函数 — 类似定义一个类 / 结构体
Page({

  /**
   * data — 页面数据（类似 C struct 的成员变量）
   * 修改 data 需要用 setData()，小程序会自动更新 UI
   */
  data: {
    inputValue: '',      // 输入框内容
    tasks: [],           // 任务数组
    completedCount: 0,   // 已完成数量
    progress: 0          // 进度百分比
  },

  /**
   * onLoad — 页面加载时触发（类似 C 的 init 函数）
   * 从本地存储读取数据
   */
  onLoad() {
    this.loadTasks();
  },

  /**
   * onShow — 页面显示时触发
   * 每次切换到这个 Tab 都会执行
   */
  onShow() {
    this.loadTasks();
  },

  // ========== 数据操作（类似 CRUD）==========

  /**
   * 从本地存储加载任务列表
   * wx.getStorageSync 类似从 Flash/EERPOM 读数据
   */
  loadTasks() {
    const tasks = wx.getStorageSync('tasks') || [];
    this.setData({ tasks });
    this.updateStats();
  },

  /**
   * 更新统计信息（已完成数量、进度）
   */
  updateStats() {
    const tasks = this.data.tasks;
    const completedCount = tasks.filter(t => t.done).length;
    const progress = tasks.length > 0
      ? Math.round((completedCount / tasks.length) * 100)
      : 0;
    this.setData({ completedCount, progress });
  },

  // ========== 事件处理（类似中断处理函数）==========

  /**
   * 输入框内容变化事件
   * e.detail.value — 类似读取寄存器值
   */
  onInputChange(e) {
    this.setData({
      inputValue: e.detail.value
    });
  },

  /**
   * 添加任务
   * 1. 校验输入
   * 2. 构建任务对象
   * 3. 更新数组 + 保存到本地
   */
  addTask() {
    const text = this.data.inputValue.trim();
    if (!text) {
      // wx.showToast 类似弹出一个提示框
      wx.showToast({ title: '任务不能为空', icon: 'none' });
      return;
    }

    // 构建新任务对象（类似 malloc 一个 struct）
    const newTask = {
      id: Date.now(),                              // 唯一ID
      text: text,                                  // 任务内容
      done: false,                                 // 是否完成
      createTime: this.formatTime(new Date())      // 创建时间
    };

    // this.data.tasks 是只读的，不能直接 push
    // 必须通过 setData() 修改（类似通过 API 操作硬件寄存器）
    const tasks = [newTask, ...this.data.tasks];
    this.setData({
      tasks,
      inputValue: ''  // 清空输入框
    });

    // 持久化存储
    wx.setStorageSync('tasks', tasks);
    this.updateStats();

    wx.showToast({ title: '任务已添加', icon: 'success' });
  },

  /**
   * 切换任务完成状态
   * e.currentTarget.dataset.id — 类似通过指针获取结构体成员
   */
  toggleTask(e) {
    const id = e.currentTarget.dataset.id;
    const tasks = this.data.tasks.map(task => {
      if (task.id === id) {
        return { ...task, done: !task.done };  // 展开运算符，创建新对象
      }
      return task;
    });

    this.setData({ tasks });
    wx.setStorageSync('tasks', tasks);
    this.updateStats();
  },

  /**
   * 删除任务 — 带确认弹窗
   * wx.showModal 类似系统对话框
   */
  deleteTask(e) {
    const id = e.currentTarget.dataset.id;

    wx.showModal({
      title: '提示',
      content: '确定要删除这个任务吗？',
      success: (res) => {  // 箭头函数，保持 this 指向
        if (res.confirm) {
          const tasks = this.data.tasks.filter(t => t.id !== id);
          this.setData({ tasks });
          wx.setStorageSync('tasks', tasks);
          this.updateStats();
          wx.showToast({ title: '已删除', icon: 'success' });
        }
      }
    });
  },

  // ========== 工具函数 ==========

  /**
   * 格式化时间
   * 类似 C 中的 strftime()
   */
  formatTime(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    const h = String(date.getHours()).padStart(2, '0');
    const min = String(date.getMinutes()).padStart(2, '0');
    return `${y}-${m}-${d} ${h}:${min}`;
  }
});
