# StudyTrack EDU - React Native 移动应用

这是 StudyTrack EDU 的 React Native 版本，可以在 Android Studio 中运行真正的移动应用。

## 📱 应用功能

- ✅ 启动画面（SDG 4: Quality Education）
- ✅ 用户登录（账号：A206725，密码：00000）
- ✅ 主页仪表板（显示学习统计）
- ✅ 添加学习任务
- ✅ 任务详情查看
- ✅ 学习进度总结
- ✅ 个人资料页面

## 🚀 快速开始

### 方法一：使用 React Native CLI（完整原生体验）

#### 1. 安装前提条件

- Node.js (v18+)
- Android Studio
- Java JDK 17
- Android SDK (API Level 33+)

#### 2. 创建新的 React Native 项目

```bash
npx react-native init StudyTrackEDU --version 0.73.4
cd StudyTrackEDU
```

#### 3. 复制代码文件

从当前项目复制以下内容到新创建的项目：

```bash
# 复制源代码文件夹
cp -r src-rn/ StudyTrackEDU/src/

# 复制入口文件
cp index-rn.tsx StudyTrackEDU/index.js
```

#### 4. 安装依赖

```bash
cd StudyTrackEDU
npm install react-native-vector-icons
```

#### 5. 配置图标（Android）

编辑 `android/app/build.gradle`，在文件最后添加：

```gradle
apply from: "../../node_modules/react-native-vector-icons/fonts.gradle"
```

#### 6. 运行应用

```bash
# 启动 Metro
npm start

# 在另一个终端运行 Android
npm run android
```

### 方法二：使用 Expo（最简单）

#### 1. 创建 Expo 项目

```bash
npx create-expo-app StudyTrackEDU
cd StudyTrackEDU
```

#### 2. 安装依赖

```bash
npx expo install expo-vector-icons
```

#### 3. 复制代码

将 `src-rn/` 文件夹复制到项目中，重命名为 `src/`

#### 4. 修改 App.js

```javascript
import App from './src/App';
export default App;
```

#### 5. 在所有组件中修改图标导入

将所有的：
```typescript
import Icon from 'react-native-vector-icons/Feather';
```

改为：
```typescript
import { Feather as Icon } from '@expo/vector-icons';
```

#### 6. 运行

```bash
npx expo start
# 按 'a' 在 Android 上运行
```

## 📁 项目结构

```
src-rn/
├── components/
│   ├── SplashScreen.tsx       # 启动页面
│   ├── LoginScreen.tsx        # 登录界面
│   ├── HomeDashboard.tsx      # 主页仪表板
│   ├── AddTaskScreen.tsx      # 添加任务页面
│   ├── TaskDetailScreen.tsx   # 任务详情页面
│   ├── ProgressScreen.tsx     # 进度总结页面
│   └── ProfileScreen.tsx      # 个人资料页面
├── types/
│   └── index.ts               # TypeScript 类型定义
└── App.tsx                    # 主应用组件
```

## 🔑 登录信息

- **账号**：A206725
- **密码**：00000

## 🎨 设计特点

- Material 3 Design 风格
- 蓝白教育主题配色
- 圆角卡片和柔和阴影
- 响应式布局，适配所有手机尺寸
- 无滚动条设计

## 🔧 在 Android Studio 中运行

1. 打开 Android Studio
2. File → Open → 选择项目的 `android` 文件夹
3. 等待 Gradle 同步完成
4. 连接 Android 设备或启动模拟器
5. 点击运行按钮（绿色三角形）

## 🐛 故障排除

### Metro bundler 无法连接

```bash
# 重置缓存
npm start -- --reset-cache
```

### 无法加载脚本

```bash
# 清理构建
cd android
./gradlew clean
cd ..
npm run android
```

### 图标不显示

```bash
# 重新链接并构建
cd android
./gradlew clean
cd ..
npm run android
```

### Gradle 构建失败

检查环境变量：
```bash
echo $ANDROID_HOME
# 应该指向 Android SDK 位置，例如：
# /Users/username/Library/Android/sdk
```

## 📝 文件说明

| 文件 | 说明 |
|------|------|
| `src-rn/` | React Native 源代码文件夹 |
| `index-rn.tsx` | React Native 应用入口文件 |
| `package-rn.json` | React Native 项目依赖配置 |
| `REACT_NATIVE_SETUP.md` | 详细安装说明 |
| `ANDROID_STUDIO_GUIDE.md` | Android Studio 运行指南 |

## 📱 测试

在 Android 模拟器或真实设备上测试所有功能：

1. ✅ 启动应用显示欢迎屏幕
2. ✅ 点击"Get Started"进入登录页面
3. ✅ 使用账号密码登录（A206725 / 00000）
4. ✅ 查看主页统计数据
5. ✅ 点击 + 按钮添加新任务
6. ✅ 填写任务信息并保存
7. ✅ 在主页查看新添加的任务
8. ✅ 点击任务查看详情
9. ✅ 导航到进度页面查看学习进度
10. ✅ 导航到个人资料页面

## 🌟 特性

- ⚡ 快速流畅的原生性能
- 🎯 Material Design 3 风格
- 📊 实时任务管理
- 📈 学习进度跟踪
- 🏆 成就系统
- 📱 完全响应式设计

## 💡 提示

- 使用 Expo 方法更简单，适合快速预览
- 使用 React Native CLI 方法可以获得更好的性能和原生功能
- 所有屏幕都支持任意 Android 设备尺寸
- 没有滚动条，提供更流畅的用户体验

---

**SDG 4: Quality Education** 🎓
