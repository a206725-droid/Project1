# 在 Android Studio 中运行 StudyTrack EDU

## 方法一：使用 React Native CLI（推荐）

### 前提条件
1. 安装 Node.js (v18+)
2. 安装 Android Studio
3. 配置 Android SDK (API Level 33 或更高)
4. 配置环境变量 ANDROID_HOME

### 步骤

#### 1. 初始化 React Native 项目
```bash
# 安装 React Native CLI
npm install -g react-native-cli

# 创建新项目
npx react-native init StudyTrackEDU --version 0.73.4

# 进入项目目录
cd StudyTrackEDU
```

#### 2. 复制代码文件
将以下文件从当前项目复制到新创建的项目中：
- `src-rn/` 文件夹 → 复制到项目根目录并重命名为 `src/`
- `index-rn.js` → 替换项目中的 `index.js`

#### 3. 安装依赖
```bash
npm install react-native-vector-icons
npm install @react-navigation/native @react-navigation/stack
npm install react-native-gesture-handler react-native-reanimated react-native-safe-area-context react-native-screens
```

#### 4. 配置图标库
编辑 `android/app/build.gradle`，在文件末尾添加：
```gradle
apply from: "../../node_modules/react-native-vector-icons/fonts.gradle"
```

#### 5. 在 Android Studio 中打开项目
```bash
# 打开 Android Studio
# File → Open → 选择项目的 android 文件夹
```

#### 6. 运行应用
在 Android Studio 中：
1. 等待 Gradle 同步完成
2. 启动 Android 模拟器或连接真实设备
3. 点击 Run 按钮（绿色三角形）

或者在命令行中：
```bash
# 启动 Metro bundler
npm start

# 在另一个终端运行
npm run android
```

## 方法二：使用 Expo（更简单）

### 步骤

#### 1. 创建 Expo 项目
```bash
# 安装 Expo CLI
npm install -g expo-cli

# 创建新项目
npx create-expo-app StudyTrackEDU
cd StudyTrackEDU
```

#### 2. 安装依赖
```bash
npx expo install expo-vector-icons
```

#### 3. 复制代码
将 `src-rn/` 文件夹复制到项目中，并重命名为 `src/`

修改 `App.js`：
```javascript
import App from './src/App';
export default App;
```

#### 4. 运行
```bash
npx expo start
```

然后：
- 按 `a` 在 Android 模拟器中运行
- 扫描二维码在真实设备上运行（需安装 Expo Go app）

## 登录信息
- 账号：A206725
- 密码：00000

## 故障排除

### 常见错误

1. **Could not connect to development server**
   - 确保电脑和手机在同一WiFi网络
   - 运行 `adb reverse tcp:8081 tcp:8081`

2. **Unable to load script**
   - 清理缓存：`npm start -- --reset-cache`
   - 重新构建：`cd android && ./gradlew clean`

3. **图标不显示**
   - 确保已正确配置 react-native-vector-icons
   - 重新构建应用

4. **Gradle 构建失败**
   - 确保 ANDROID_HOME 环境变量已设置
   - 在 Android Studio 中：File → Invalidate Caches → Restart

## 项目结构
```
StudyTrackEDU/
├── android/              # Android 原生代码
├── src/                  # React Native 源代码
│   ├── components/       # 所有屏幕组件
│   ├── types/           # TypeScript 类型
│   └── App.tsx          # 主应用
├── index.js             # 应用入口
└── package.json         # 依赖配置
```
