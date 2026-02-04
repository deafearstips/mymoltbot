"""
ToDoList 应用原型 - 展示核心功能实现
"""

import datetime
import json
from typing import Dict, List, Optional


class Task:
    def __init__(self, title: str, description: str = "", priority: str = "MEDIUM", 
                 due_date: Optional[datetime.datetime] = None, category: str = "GENERAL"):
        self.id = str(hash(title + str(datetime.datetime.now())))
        self.title = title
        self.description = description
        self.priority = priority.upper()  # LOW, MEDIUM, HIGH
        self.status = "TODO"  # TODO, IN_PROGRESS, DONE
        self.due_date = due_date
        self.category = category
        self.created_at = datetime.datetime.now()
        self.updated_at = datetime.datetime.now()

    def to_dict(self):
        return {
            "id": self.id,
            "title": self.title,
            "description": self.description,
            "priority": self.priority,
            "status": self.status,
            "due_date": self.due_date.isoformat() if self.due_date else None,
            "category": self.category,
            "created_at": self.created_at.isoformat(),
            "updated_at": self.updated_at.isoformat()
        }


class Reminder:
    def __init__(self, task_id: str, reminder_time: datetime.datetime, 
                 repeat_interval: str = "NONE"):
        self.id = str(hash(task_id + str(reminder_time)))
        self.task_id = task_id
        self.reminder_time = reminder_time
        self.repeat_interval = repeat_interval.upper()  # NONE, DAILY, WEEKLY, MONTHLY
        self.is_active = True

    def to_dict(self):
        return {
            "id": self.id,
            "task_id": self.task_id,
            "reminder_time": self.reminder_time.isoformat(),
            "repeat_interval": self.repeat_interval,
            "is_active": self.is_active
        }


class ToDoListApp:
    def __init__(self):
        self.tasks: Dict[str, Task] = {}
        self.reminders: Dict[str, Reminder] = {}
        self.current_user = "default_user"

    def create_task(self, title: str, description: str = "", priority: str = "MEDIUM",
                    due_date_str: str = None, category: str = "GENERAL") -> Task:
        """创建新任务"""
        due_date = None
        if due_date_str:
            try:
                due_date = datetime.datetime.fromisoformat(due_date_str.replace('Z', '+00:00'))
            except ValueError:
                print(f"无效的日期格式: {due_date_str}")
        
        task = Task(title, description, priority, due_date, category)
        self.tasks[task.id] = task
        print(f"已创建任务: {task.title}")
        return task

    def get_task(self, task_id: str) -> Optional[Task]:
        """获取特定任务"""
        return self.tasks.get(task_id)

    def update_task(self, task_id: str, **kwargs) -> Optional[Task]:
        """更新任务信息"""
        task = self.tasks.get(task_id)
        if not task:
            print(f"任务不存在: {task_id}")
            return None
        
        # 更新允许的字段
        for field in ['title', 'description', 'priority', 'status', 'category']:
            if field in kwargs:
                setattr(task, field, kwargs[field])
        
        task.updated_at = datetime.datetime.now()
        print(f"已更新任务: {task.title}")
        return task

    def delete_task(self, task_id: str) -> bool:
        """删除任务"""
        if task_id in self.tasks:
            del self.tasks[task_id]
            # 同时删除相关的提醒
            reminders_to_remove = []
            for rid, reminder in self.reminders.items():
                if reminder.task_id == task_id:
                    reminders_to_remove.append(rid)
            
            for rid in reminders_to_remove:
                del self.reminders[rid]
                
            print(f"已删除任务: {task_id}")
            return True
        return False

    def list_tasks(self, status: str = None, priority: str = None, 
                   category: str = None) -> List[Task]:
        """列出任务（可按条件筛选）"""
        tasks = list(self.tasks.values())
        
        if status:
            tasks = [t for t in tasks if t.status.lower() == status.lower()]
        if priority:
            tasks = [t for t in tasks if t.priority.lower() == priority.lower()]
        if category:
            tasks = [t for t in tasks if t.category.lower() == category.lower()]
        
        # 按优先级和截止日期排序
        tasks.sort(key=lambda x: (
            {'HIGH': 0, 'MEDIUM': 1, 'LOW': 2}.get(x.priority, 1),
            x.due_date if x.due_date else datetime.datetime.max
        ))
        
        return tasks

    def create_reminder(self, task_id: str, reminder_time_str: str, 
                       repeat_interval: str = "NONE") -> Optional[Reminder]:
        """为任务创建提醒"""
        if task_id not in self.tasks:
            print(f"任务不存在: {task_id}")
            return None
            
        try:
            reminder_time = datetime.datetime.fromisoformat(
                reminder_time_str.replace('Z', '+00:00')
            )
        except ValueError:
            print(f"无效的日期格式: {reminder_time_str}")
            return None
        
        reminder = Reminder(task_id, reminder_time, repeat_interval)
        self.reminders[reminder.id] = reminder
        print(f"已为任务 '{self.tasks[task_id].title}' 创建提醒: {reminder.reminder_time}")
        return reminder

    def get_upcoming_reminders(self) -> List[Dict]:
        """获取即将到来的提醒"""
        now = datetime.datetime.now()
        upcoming = []
        
        for reminder in self.reminders.values():
            if reminder.is_active and reminder.reminder_time >= now:
                task = self.tasks.get(reminder.task_id)
                if task:
                    upcoming.append({
                        "reminder": reminder.to_dict(),
                        "task": task.to_dict()
                    })
        
        # 按时间排序
        upcoming.sort(key=lambda x: x["reminder"]["reminder_time"])
        return upcoming

    def mark_task_done(self, task_id: str) -> bool:
        """标记任务完成"""
        task = self.update_task(task_id, status="DONE")
        return task is not None

    def export_data(self, filename: str):
        """导出数据到JSON文件"""
        data = {
            "tasks": {tid: task.to_dict() for tid, task in self.tasks.items()},
            "reminders": {rid: reminder.to_dict() for rid, reminder in self.reminders.items()}
        }
        
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        
        print(f"数据已导出到: {filename}")

    def display_tasks(self):
        """显示当前所有任务"""
        if not self.tasks:
            print("没有任务")
            return
        
        print("\n=== 当前任务 ===")
        for task in self.list_tasks():
            status_icon = {
                "TODO": "☐",
                "IN_PROGRESS": "⚡",
                "DONE": "✓"
            }.get(task.status, "?")
            
            priority_icon = {
                "HIGH": "🔴",
                "MEDIUM": "🟡",
                "LOW": "🟢"
            }.get(task.priority, "⚪")
            
            due_str = f" (截止: {task.due_date.strftime('%Y-%m-%d %H:%M')})" if task.due_date else ""
            print(f"{status_icon} {priority_icon} [{task.category}] {task.title}{due_str}")


def demo():
    """演示应用功能"""
    print("=== ToDoList 应用演示 ===\n")
    
    # 创建应用实例
    app = ToDoListApp()
    
    # 创建一些示例任务
    print("1. 创建任务:")
    task1 = app.create_task(
        "完成项目报告", 
        "编写并提交季度项目报告", 
        "HIGH", 
        "2026-02-05T17:00:00", 
        "WORK"
    )
    
    task2 = app.create_task(
        "购买办公用品", 
        "采购笔、纸、文件夹等办公用品", 
        "MEDIUM", 
        "2026-02-04T12:00:00", 
        "OFFICE"
    )
    
    task3 = app.create_task(
        "安排会议", 
        "与团队讨论下阶段工作计划", 
        "HIGH", 
        "2026-02-06T10:00:00", 
        "MEETING"
    )
    
    print("\n2. 显示所有任务:")
    app.display_tasks()
    
    print("\n3. 创建提醒:")
    app.create_reminder(task1.id, "2026-02-05T09:00:00")
    app.create_reminder(task2.id, "2026-02-04T08:00:00")
    
    print("\n4. 获取即将到来的提醒:")
    upcoming = app.get_upcoming_reminders()
    for item in upcoming:
        task_title = item['task']['title']
        reminder_time = item['reminder']['reminder_time']
        print(f"- {reminder_time}: 提醒处理任务 '{task_title}'")
    
    print("\n5. 更新任务状态:")
    app.update_task(task2.id, status="IN_PROGRESS")
    app.mark_task_done(task1.id)
    
    print("\n6. 更新后的任务列表:")
    app.display_tasks()
    
    print("\n7. 按状态筛选任务:")
    print("待处理任务:")
    for task in app.list_tasks(status="TODO"):
        print(f"- {task.title}")
    
    print("\n进行中的任务:")
    for task in app.list_tasks(status="IN_PROGRESS"):
        print(f"- {task.title}")
    
    print("\n8. 导出数据:")
    app.export_data("todo_export.json")


if __name__ == "__main__":
    demo()