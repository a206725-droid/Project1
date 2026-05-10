# 🎯 最简单方法：使用 Expo 在 Android Studio 运行

## 只需 5 个步骤！

### 步骤 1：创建项目（1分钟）

打开命令行，运行：

```bash

cd StudyTrackEDU
```

### 步骤 2：安装图标库（30秒）

```bash
npx expo install expo-vector-icons
```

### 步骤 3：复制代码（2分钟）

1. 从下载的代码中，复制 **`src-rn`** 文件夹
2. 粘贴到新创建的 **`StudyTrackEDU`** 项目中
3. 将 **`src-rn`** 重命名为 **`src`**

### 步骤 4：修改文件（3分钟）

#### 4.1 修改 App.js

打开 `App.js`，删除所有内容，替换为：

```javascript
import App from './src/App';
export default App;
```

#### 4.2 修改图标导入

在 `src/components/` 文件夹中的**所有 7 个文件**中：

找到这一行：
```typescript
import Icon from 'react-native-vector-icons/Feather';
```

替换为：
```typescript
import { Feather as Icon } from '@expo/vector-icons';
```

需要修改的7个文件：
- SplashScreen.tsx
- LoginScreen.tsx  
- HomeDashboard.tsx
- AddTaskScreen.tsx
- TaskDetailScreen.tsx
- ProgressScreen.tsx
- ProfileScreen.tsx

### 步骤 5：运行应用（1分钟）

```bash
npx expo start
```

然后按 **`a`** 键，应用会在 Android 模拟器中自动打开！

---

## 🎮 使用应用

登录信息：
- 账号：**A206725**
- 密码：**00000**

---

## 💻 在 Android Studio 查看

1. 确保 Android Studio 已安装
2. 打开 Android Studio 的 AVD Manager
3. 启动一个 Android 虚拟设备
4. 在命令行运行 `npx expo start`
5. 按 `a` 键

应用会自动安装到虚拟设备并运行！

---

## ✅ 完成！

现在您应该能看到 StudyTrack EDU 应用在 Android 模拟器中运行了！

整个过程不超过 10 分钟！🎉
