# GOV 2026 二周年庆社区活动 · 实物礼品邮费申请报告

交互式 Web 应用，基于三个 Excel 数据文件生成，包含可交互图表、数据表格和动画效果。

## 项目结构

```
gov-anniversary-report/
├── index.html       # 主页面
├── css/style.css    # 样式文件
├── js/app.js        # 交互逻辑与 Chart.js 图表
├── server.js        # Express 静态服务器
├── package.json     # 项目配置
└── README.md        # 本文件
```

## 本地运行

```bash
npm install
npm start
```

访问 http://localhost:3000 即可查看报告。

## CloudStudio 部署步骤

### 第一步：注册 CloudStudio 账号

1. 打开 https://cloudstudio.net
2. 点击右上角"注册/登录"，支持微信、GitHub、Gitee 等方式登录
3. 完成注册后进入控制台

### 第二步：创建工作空间

1. 点击"新建工作空间"
2. 选择"从 Git 导入"或"从模板创建"
   - **方式一（推荐）**：将本项目代码推送到 GitHub/Gitee 仓库，然后在 CloudStudio 中导入该仓库
   - **方式二**：选择"Node.js"模板创建空白项目，然后手动上传文件
3. 运行环境选择：**Node.js 18+**
4. 点击"创建"

### 第三步：上传项目文件（方式二适用）

如果选择了空白模板：
1. 将本目录下所有文件上传到工作空间根目录
2. 在终端执行：
   ```bash
   npm install
   npm start
   ```

### 第四步：预览应用

1. 启动后 CloudStudio 会自动检测到端口 3000
2. 点击编辑器底部的"预览"按钮，或访问 CloudStudio 提供的预览域名
3. 即可在浏览器中查看交互式报告

### 第五步（可选）：绑定自定义域名

在 CloudStudio 的"应用管理"中可绑定自定义域名，实现永久访问。

## 技术栈

- **Chart.js 4.4** — 交互式图表（饼图、柱状图、折线图）
- **CSS3** — 响应式布局、动画、渐变
- **Express.js** — 静态文件服务
- **Noto Sans SC** — 中文字体

## 数据来源

1. GOV 2周年庆活动实物礼品邮费申请.xlsx
2. 4）物流-艾姆勒最新报价.xlsx
3. 5）物流-云途物流最新报价.xlsx
