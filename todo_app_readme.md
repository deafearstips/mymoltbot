# ToDoList 应用

一个支持日常办公和待办提醒的ToDoList应用。

## 功能特性

- ✅ 创建、编辑、删除待办事项
- ✅ 任务分类和优先级设置
- ✅ 任务状态跟踪
- ✅ 提醒功能
- ✅ 数据导出功能
- 🚧 团队协作功能
- 🚧 Web界面
- 🚧 移动应用

## 快速开始

### 运行原型

```bash
python todo_app_prototype.py
```

这将运行一个演示，展示应用的核心功能。

### 使用方法

1. **创建任务**：
   ```python
   app = ToDoListApp()
   task = app.create_task(
       title="任务标题",
       description="任务描述",
       priority="HIGH",  # HIGH, MEDIUM, LOW
       due_date_str="2026-12-31T23:59:59",
       category="WORK"   # WORK, PERSONAL, OFFICE等
   )
   ```

2. **查看任务**：
   ```python
   # 显示所有任务
   app.display_tasks()
   
   # 按状态筛选
   pending_tasks = app.list_tasks(status="TODO")
   ```

3. **更新任务**：
   ```python
   app.update_task(task_id, status="IN_PROGRESS")
   app.mark_task_done(task_id)
   ```

4. **设置提醒**：
   ```python
   app.create_reminder(task_id, "2026-12-31T09:00:00")
   ```

5. **查看提醒**：
   ```python
   upcoming = app.get_upcoming_reminders()
   ```

## 项目结构

```
todo_app/
├── todo_app_project_plan.md     # 项目规划
├── todo_app_tech_spec.md        # 技术规格
├── todo_app_prototype.py        # 应用原型
├── todo_app_readme.md           # 本文件
└── todo_export.json             # 数据导出示例
```

## 下一步开发计划

1. **Web界面开发**
   - 使用React或Vue.js构建前端
   - 实现响应式设计
   - 添加图表统计功能

2. **后端服务**
   - 实现REST API
   - 数据库存储
   - 用户认证系统

3. **高级功能**
   - 团队协作
   - 任务分配
   - 通知系统
   - 日历集成

## 技术栈建议

- **前端**: React.js + TypeScript + Tailwind CSS
- **后端**: Node.js + Express 或 Python + FastAPI
- **数据库**: PostgreSQL 或 MongoDB
- **部署**: Docker + Kubernetes
- **通知**: WebSocket + Push Notifications

## 贡献

如果您想参与开发，请：

1. Fork 仓库
2. 创建功能分支
3. 提交更改
4. 发起 Pull Request

## 许可证

MIT License