# 🏸 羽毛球场馆管理系统

一个完整的羽毛球场馆管理系统，包含三个子系统：系统管理后台（平台端）、商家后台（门店端）和用户小程序（消费端）。

## ✨ 功能特性

### 🖥️ 系统管理后台（平台端）
- 📊 数据仪表盘 - 实时统计和图表分析
- 👥 用户管理 - 用户信息、权限管理
- 🏢 场馆管理 - 场馆审核、状态管理
- 📋 订单管理 - 订单监控、处理
- 💰 财务管理 - 收入统计、结算
- ⚙️ 系统设置 - 参数配置、维护

### 🏪 商家后台（门店端）
- 🏢 场馆信息管理 - 基本信息、图片上传
- 🏓 场地管理 - 场地排布、拖拽编辑
- 📅 预订管理 - 预订查看、处理
- ⭐ 评价管理 - 用户评价、回复
- 💰 财务管理 - 收入报表、统计
- ⚙️ 设置 - 个人信息、密码修改

### 📱 用户小程序（消费端）
- 🔍 场馆搜索 - 地理位置、条件筛选
- 🏓 场地预订 - 时间选择、在线支付
- 📋 订单管理 - 订单查看、取消
- ⭐ 评价系统 - 场馆评价、分享
- 👤 个人中心 - 个人信息、历史记录

## 🛠️ 技术栈

- **前端**: HTML5, CSS3, JavaScript (ES6+)
- **UI框架**: Bootstrap 5.3.2
- **图表库**: Chart.js 4.4.0
- **图标库**: Font Awesome 6.0
- **服务器**: http-server (Node.js)
- **部署**: GitHub Pages

## 🚀 快速开始

### 本地运行

1. **克隆项目**
```bash
git clone https://github.com/your-username/badminton-venue-management-system.git
cd badminton-venue-management-system
```

2. **安装依赖**
```bash
npm install
```

3. **启动开发服务器**
```bash
npm start
```

4. **访问系统**
- 主页: `http://localhost:8080`
- 管理后台: `http://localhost:8080/admin/`
- 商家后台: `http://localhost:8080/merchant/`
- 用户端: `http://localhost:8080/user/`

### 在线访问

🌐 **在线演示**: [https://your-username.github.io/badminton-venue-management-system/](https://your-username.github.io/badminton-venue-management-system/)

- 📊 **系统管理后台**: [管理后台](https://your-username.github.io/badminton-venue-management-system/admin/)
- 🏪 **商家后台**: [商家后台](https://your-username.github.io/badminton-venue-management-system/merchant/)
- 📱 **用户小程序**: [用户端](https://your-username.github.io/badminton-venue-management-system/user/)

## 📁 项目结构

```
badminton-venue-management-system/
├── 📁 admin/                    # 系统管理后台
│   ├── 📄 index.html           # 主页面
│   ├── 📁 css/                 # 样式文件
│   └── 📁 js/                  # JavaScript文件
├── 📁 merchant/                # 商家后台
│   ├── 📄 index.html           # 主页面
│   ├── 📁 css/                 # 样式文件
│   └── 📁 js/                  # JavaScript文件
├── 📁 user/                    # 用户小程序
│   ├── 📄 index.html           # 主页面
│   ├── 📁 css/                 # 样式文件
│   └── 📁 js/                  # JavaScript文件
├── 📁 css/                     # 共享样式文件
│   ├── 📄 bootstrap.min.css    # Bootstrap框架
│   ├── 📄 all.min.css         # Font Awesome图标
│   ├── 📄 main.css            # 主样式
│   ├── 📄 admin.css           # 管理后台样式
│   ├── 📄 merchant.css        # 商家后台样式
│   ├── 📄 user.css            # 用户端样式
│   └── 📁 webfonts/           # 字体文件
├── 📁 js/                      # 共享JavaScript文件
│   ├── 📄 bootstrap.bundle.min.js  # Bootstrap脚本
│   ├── 📄 chart.umd.js        # Chart.js图表库
│   └── 📄 main.js             # 主脚本
├── 📁 images/                  # 图片资源
│   ├── 📄 venue-placeholder.svg
│   ├── 📄 venue-card.svg
│   ├── 📄 activity-placeholder.svg
│   └── 📄 avatar-placeholder.svg
├── 📄 package.json             # 项目配置
├── 📄 README.md               # 项目说明
├── 📄 robots.txt              # 搜索引擎配置
├── 📄 sitemap.xml             # 网站地图
└── 📄 favicon.ico             # 网站图标
```

## 🎯 核心功能

### 🏓 场地排布编辑器
- **拖拽编辑**: 支持拖拽方式排布场地
- **实时预览**: 实时查看场地布局效果
- **多种场地类型**: 标准场地、VIP场地、训练场、比赛场
- **状态管理**: 可用、维护中、已占用等状态

### 📊 数据可视化
- **实时图表**: 订单趋势、收入统计
- **交互式仪表盘**: 可切换时间周期
- **响应式设计**: 适配各种设备尺寸

### 🔐 权限管理
- **角色分离**: 管理员、商家、用户三种角色
- **功能隔离**: 不同角色访问不同功能模块
- **安全验证**: 模拟登录验证机制

## 🎨 界面特色

- **现代化设计**: 采用Bootstrap 5最新设计规范
- **响应式布局**: 完美适配桌面端和移动端
- **交互体验**: 流畅的页面切换和动画效果
- **色彩搭配**: 专业的蓝紫色渐变主题

## 📱 浏览器支持

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🤝 贡献指南

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 👨‍💻 作者

**毕业设计项目** - 羽毛球场馆管理系统

## 🙏 致谢

感谢以下开源项目的支持：
- [Bootstrap](https://getbootstrap.com/)
- [Chart.js](https://www.chartjs.org/)
- [Font Awesome](https://fontawesome.com/)
- [GitHub Pages](https://pages.github.com/)