# Git 自动上传配置指南

## 方法一：使用 Personal Access Token (推荐)

### 1. 创建 GitHub Personal Access Token
1. 登录 GitHub
2. 访问 Settings > Developer settings > Personal access tokens > Tokens (classic)
3. 点击 "Generate new token"
4. 选择适当权限 (至少需要 repo 权限)
5. 复制生成的 token

### 2. 配置 Git 凭据助手
```bash
# 存储凭据 (临时)
git config --global credential.helper store

# 或使用缓存 (2小时)
git config --global credential.helper cache
```

### 3. 使用 HTTPS + Token 进行推送
```bash
# 在克隆仓库时使用 token
git clone https://username:token@github.com/username/repository.git

# 或修改现有仓库的远程地址
git remote set-url origin https://username:token@github.com/username/repository.git
```

## 方法二：使用 SSH 密钥 (安全)

### 1. 生成 SSH 密钥对
```bash
ssh-keygen -t rsa -b 4096 -C "your_email@example.com"
```

### 2. 添加 SSH 密钥到 SSH 代理
```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_rsa
```

### 3. 将公钥添加到 GitHub
```bash
cat ~/.ssh/id_rsa.pub
# 复制输出内容，粘贴到 GitHub 的 SSH keys 设置中
```

### 4. 使用 SSH 地址克隆仓库
```bash
git clone git@github.com:deafearstips/mymoltbot.git
```

## 方法三：自动化脚本示例

创建一个自动化上传脚本：

```bash
#!/bin/bash
# upload_to_git.sh

REPO_URL="https://github.com/deafearstips/mymoltbot.git"
REPO_DIR="mymoltbot_temp"

# 检查是否已存在本地仓库
if [ ! -d "$REPO_DIR/.git" ]; then
    git clone $REPO_URL $REPO_DIR
fi

cd $REPO_DIR

# 复制项目文件
rsync -av --exclude='*.git*' /path/to/todo_app/ ./todo_app/

# 添加所有更改
git add .

# 检查是否有更改
if [ -n "$(git status --porcelain)" ]; then
    git commit -m "Auto-upload: Update ToDoList application $(date)"
    git push origin main
    echo "Files uploaded successfully!"
else
    echo "No changes to commit."
fi
```

## 方法四：使用 Git Hooks

在本地仓库中创建 `.git/hooks/post-commit` 文件：

```bash
#!/bin/sh
# 自动推送提交到远程仓库
git push origin main
```

## 方法五：使用 GitHub Actions (CI/CD)

创建 `.github/workflows/auto-upload.yml`:

```yaml
name: Auto Upload

on:
  push:
    branches: [ main ]

jobs:
  upload:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
      with:
        token: ${{ secrets.GITHUB_TOKEN }}
        
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '16'
        
    - name: Copy project files
      run: |
        # 在这里添加复制和处理项目文件的命令
        
    - name: Commit and push
      run: |
        git config --global user.name 'github-actions[bot]'
        git config --global user.email 'github-actions[bot]@users.noreply.github.com'
        git add .
        git diff --staged --quiet || git commit -m "Auto-update from workflow"
        git push
```

## 注意事项

1. **安全性**：不要在公开代码中暴露您的 Personal Access Token
2. **权限**：确保您对目标仓库具有写入权限
3. **冲突处理**：自动上传前最好检查远程是否有更新
4. **备份**：在自动化操作前备份重要数据

## 安全的自动化流程示例

```bash
#!/bin/bash
# 安全的自动上传脚本

PROJECT_PATH="/path/to/todo_app"  # 替换为实际路径
REPO_PATH="./mymoltbot"
REMOTE_URL="https://github.com/deafearstips/mymoltbot.git"

# 检查本地仓库是否存在
if [ ! -d "$REPO_PATH/.git" ]; then
    echo "Cloning repository..."
    git clone $REMOTE_URL $REPO_PATH
fi

cd $REPO_PATH

# 拉取最新更改
git pull origin main

# 复制项目文件
cp -r $PROJECT_PATH ./

# 检查是否有更改
if [ -n "$(git status --porcelain)" ]; then
    echo "Changes detected. Committing and pushing..."
    git add .
    git commit -m "Auto-update ToDoList app $(date +'%Y-%m-%d %H:%M:%S')"
    git push origin main
    echo "Upload completed successfully!"
else
    echo "No changes detected."
fi
```

根据您的具体环境和安全要求选择合适的方法。通常建议使用SSH密钥或Personal Access Token配合凭据助手的方式。