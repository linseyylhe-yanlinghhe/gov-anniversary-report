# CloudStudio 部署指南

## GOV 二周年庆报告 · 交互式 Web 应用

---

## 第一步：注册 CloudStudio 账号

1. 打开 **https://cloudstudio.net**
2. 点击右上角「注册/登录」
3. 支持以下方式快速注册：
   - 微信扫码
   - GitHub 账号
   - Gitee 账号
4. 完成注册后进入控制台主页

> 💡 新用户有免费工作空间额度，足够部署本项目。

---

## 第二步：创建工作空间

### 方式一：通过 Git 仓库导入（推荐）

1. 先将 `gov-anniversary-report` 文件夹推送到你的 GitHub 或 Gitee 仓库
2. 在 CloudStudio 控制台点击「新建工作空间」
3. 选择「从 Git 导入」
4. 粘贴你的仓库地址（如 `https://github.com/你的用户名/gov-anniversary-report.git`）
5. 运行环境选择 **Node.js 18+**
6. 点击「创建」

### 方式二：手动上传文件

1. 在 CloudStudio 控制台点击「新建工作空间」
2. 选择 **Node.js** 模板
3. 工作空间名称填写 `gov-anniversary-report`
4. 点击「创建」进入 IDE
5. 在左侧文件树区域，将以下文件拖拽上传到项目根目录：
   - `index.html`
   - `css/style.css`
   - `js/app.js`
   - `server.js`
   - `package.json`

---

## 第三步：安装依赖并启动

在 CloudStudio 的终端（Terminal）中执行：

```bash
npm install
npm start
```

看到以下输出表示启动成功：

```
GOV 二周年庆报告已启动: http://localhost:3000
```

---

## 第四步：预览应用

CloudStudio 会自动检测到端口 3000 的服务：

1. 点击编辑器底部的「预览」按钮
2. 或点击顶部菜单「运行 → 预览运行应用」
3. 浏览器将打开预览页面，即可查看交互式报告

---

## 第五步（可选）：持久化部署

如果你希望报告可以被外部长期访问：

### 选项 A：CloudStudio 内置预览域名

CloudStudio 会为每个运行中的应用分配一个预览域名，只要工作空间保持运行，该域名即可访问。

### 选项 B：部署到腾讯云开发 CloudBase

1. 在 CloudStudio 终端中安装 CloudBase CLI：
   ```bash
   npm install -g @cloudbase/cli
   ```
2. 登录并初始化：
   ```bash
   tcb login
   tcb hosting deploy ./ --envId 你的环境ID
   ```
3. 部署完成后获得 CDN 加速的访问域名

### 选项 C：推送到 GitHub Pages

1. 将项目推送到 GitHub 仓库
2. 在仓库 Settings → Pages 中选择 `main` 分支
3. 等待部署完成，获得 `https://用户名.github.io/gov-anniversary-report/` 访问地址

---

## 项目文件清单

```
gov-anniversary-report/
├── index.html       # 主页面（含5个章节）
├── css/style.css    # 样式（响应式 + 动画）
├── js/app.js        # 交互逻辑（5个Chart.js图表 + Tab切换 + 滚动动画）
├── server.js        # Express 静态服务器
├── package.json     # 项目依赖配置
└── README.md        # 项目说明
```

## 应用功能

| 章节 | 内容 | 交互 |
|------|------|------|
| 封面 | 活动标题、时间、成本概览 | 入场动画 |
| 活动概览 | 信息卡片、背景介绍、礼品时间线 | 卡片悬停效果 |
| 成本分析 | 成本饼图、物流费用柱状图、运费明细表 | 图表悬停tooltip |
| 徽章详情 | 采购柱状图、消耗趋势折线图、报价表 | 双轴图表 |
| 物流报价 | 艾姆勒/云途 Tab切换、运费曲线、价格表 | Tab切换 |
| 方案总结 | 对比表、总成本汇总 | — |
