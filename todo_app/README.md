# ToDoList 应用

一个支持日常办公和待办提醒的ToDoList应用。

## 项目概述

这个应用旨在帮助用户高效管理任务和时间，特别针对日常办公场景设计。它提供了一个完整的任务管理系统，包括任务创建、编辑、状态跟踪、优先级设置、提醒功能等功能。

## 技术栈

### 后端
- **Node.js** - JavaScript运行环境
- **Express** - Web应用框架
- **MongoDB** - 数据库存储
- **Mongoose** - MongoDB对象建模
- **JWT** - 用户认证
- **Bcrypt** - 密码加密

### 前端
- **React** - UI库
- **React Router** - 路由管理
- **Axios** - HTTP客户端
- **Material UI** - UI组件库
- **React Icons** - 图标库

## 功能特性

### 已实现的功能
- 用户注册和登录系统
- 任务创建、编辑、删除
- 任务状态管理（待办、进行中、完成）
- 任务优先级设置（高、中、低）
- 任务分类管理
- 截止日期设置
- 仪表板概览
- 任务列表展示
- 响应式设计

### 计划中的功能
- 提醒功能
- 日历视图
- 团队协作
- 工作日志记录
- 统计图表
- 移动应用

## 项目结构

```
todo_app/
├── backend/              # 后端代码
│   ├── models/           # 数据模型
│   ├── routes/           # API路由
│   ├── middleware/       # 中间件
│   ├── config/           # 配置文件
│   ├── server.js         # 主服务器文件
│   └── package.json      # 依赖配置
└── frontend/             # 前端代码
    ├── src/
    │   ├── components/   # React组件
    │   ├── contexts/     # React上下文
    │   ├── containers/   # 容器组件
    │   ├── utils/        # 工具函数
    │   ├── assets/       # 静态资源
    │   ├── App.js        # 主应用组件
    │   └── index.js      # 应用入口
    └── package.json      # 依赖配置
```

## 开发进展

目前我们已经完成了：

1. **后端架构**
   - 用户模型和认证系统
   - 任务模型和CRUD操作
   - 提醒模型设计
   - API路由定义
   - 数据验证和错误处理

2. **前端架构**
   - React应用结构
   - 身份验证上下文
   - 任务管理上下文
   - 导航栏组件
   - 登录/注册组件
   - 任务列表和表单组件
   - 仪表板组件
   - 响应式UI设计

## 下一步开发计划

1. 完善提醒功能的后端逻辑
2. 实现日历视图组件
3. 添加团队协作功能
4. 实现推送通知系统
5. 添加更多统计和过滤功能
6. 优化用户体验和界面设计
7. 添加测试用例
8. 准备生产部署配置

## 安装和运行

### 后端设置
```bash
cd todo_app/backend
npm install
cp .env.example .env  # 然后编辑环境变量
npm start
```

### 前端设置
```bash
cd todo_app/frontend
npm install
npm start
```

## API 文档

### 认证
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录

### 任务管理
- `GET /api/tasks` - 获取用户的所有任务
- `POST /api/tasks` - 创建新任务
- `PUT /api/tasks/:id` - 更新任务
- `DELETE /api/tasks/:id` - 删除任务
- `PUT /api/tasks/:id/status` - 更新任务状态

### 提醒管理
- `GET /api/reminders` - 获取用户的提醒
- `POST /api/reminders` - 创建提醒
- `PUT /api/reminders/:id` - 更新提醒
- `DELETE /api/reminders/:id` - 删除提醒