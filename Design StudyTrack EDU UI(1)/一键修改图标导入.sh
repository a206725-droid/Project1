#!/bin/bash

# 一键修改所有组件文件的图标导入
# 将 react-native-vector-icons 改为 @expo/vector-icons

echo "开始修改图标导入..."

# 定义要修改的文件列表
files=(
  "src/components/SplashScreen.tsx"
  "src/components/LoginScreen.tsx"
  "src/components/HomeDashboard.tsx"
  "src/components/AddTaskScreen.tsx"
  "src/components/TaskDetailScreen.tsx"
  "src/components/ProgressScreen.tsx"
  "src/components/ProfileScreen.tsx"
)

# 遍历所有文件并替换
for file in "${files[@]}"; do
  if [ -f "$file" ]; then
    echo "修改 $file ..."
    sed -i.bak "s/import Icon from 'react-native-vector-icons\/Feather';/import { Feather as Icon } from '@expo\/vector-icons';/g" "$file"
    rm "${file}.bak"
    echo "✅ $file 修改完成"
  else
    echo "⚠️  文件不存在: $file"
  fi
done

echo ""
echo "🎉 所有文件修改完成！"
echo "现在可以运行: npx expo start"
