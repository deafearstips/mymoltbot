# ToDoList 应用技术规格文档

## 数据库设计

### Users 表
- id (UUID, 主键)
- username (VARCHAR, 唯一)
- email (VARCHAR, 唯一)
- password_hash (VARCHAR)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### Tasks 表
- id (UUID, 主键)
- title (VARCHAR, 非空)
- description (TEXT)
- priority (ENUM: LOW, MEDIUM, HIGH)
- status (ENUM: TODO, IN_PROGRESS, DONE)
- due_date (TIMESTAMP, 可为空)
- category (VARCHAR)
- user_id (UUID, 外键关联Users表)
- assigned_to (UUID, 外键关联Users表, 可为空)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### Reminders 表
- id (UUID, 主键)
- task_id (UUID, 外键关联Tasks表)
- reminder_time (TIMESTAMP)
- repeat_interval (ENUM: NONE, DAILY, WEEKLY, MONTHLY)
- notification_method (ENUM: PUSH, EMAIL, SMS)
- created_at (TIMESTAMP)

### Teams 表
- id (UUID, 主键)
- name (VARCHAR, 非空)
- description (TEXT)
- owner_id (UUID, 外键关联Users表)
- created_at (TIMESTAMP)

### TeamMembers 表
- id (UUID, 主键)
- team_id (UUID, 外键关联Teams表)
- user_id (UUID, 外键关联Users表)
- role (ENUM: ADMIN, MEMBER)
- joined_at (TIMESTAMP)

## API 接口设计

### 认证相关
POST /api/auth/login
POST /api/auth/register
POST /api/auth/logout
GET /api/auth/me

### 任务相关
GET /api/tasks - 获取任务列表
POST /api/tasks - 创建新任务
GET /api/tasks/{id} - 获取特定任务
PUT /api/tasks/{id} - 更新任务
DELETE /api/tasks/{id} - 删除任务
PATCH /api/tasks/{id}/status - 更新任务状态

### 提醒相关
GET /api/reminders - 获取提醒列表
POST /api/reminders - 创建提醒
PUT /api/reminders/{id} - 更新提醒
DELETE /api/reminders/{id} - 删除提醒

### 团队相关
GET /api/teams - 获取团队列表
POST /api/teams - 创建团队
GET /api/teams/{id} - 获取特定团队
PUT /api/teams/{id} - 更新团队
DELETE /api/teams/{id} - 解散团队

### 团队成员相关
POST /api/teams/{teamId}/members - 添加成员
DELETE /api/teams/{teamId}/members/{userId} - 移除成员
GET /api/teams/{teamId}/members - 获取团队成员列表

## 前端页面结构

### 主要页面
1. 登录/注册页面
2. 仪表盘 - 显示待办事项概览
3. 任务列表页面 - 查看和管理所有任务
4. 任务详情页面 - 详细查看和编辑单个任务
5. 日历视图 - 按日期查看任务
6. 团队协作页面 - 团队任务和进度
7. 设置页面 - 个人偏好和提醒设置

## 安全考虑
- 使用JWT进行身份验证
- 密码加密存储
- 输入验证和防止SQL注入
- CORS策略配置
- 敏感数据传输加密

## 性能优化
- 数据库索引优化
- 缓存机制实现
- 分页加载大量数据
- 图片懒加载
- CDN加速静态资源