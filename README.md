# 中华优秀传统文化网站

一个展示中华优秀传统文化的现代化网站，包含知识普及、问答答题、签到积分等功能。

## 功能特色

### 🎨 美观的UI设计
- 采用中国传统色彩搭配（金色、棕色、红色）
- 响应式设计，完美适配移动端
- 现代化的卡片式布局
- 优雅的动画效果

### 📚 知识普及
- 历史文化：古代建筑、青铜器文化等
- 文学艺术：古典诗词、书法艺术等
- 哲学思想：儒家思想、道家思想等
- 传统节日：春节、中秋节等

### 🎯 问答答题
- 10道精心设计的传统文化题目
- 实时计分系统
- 答题进度显示
- 详细的答案解析

### 🏆 签到积分
- 每日签到获得积分
- 连续签到额外奖励
- 积分商城兑换礼品
- 用户等级系统

### ✨ 高级动画效果
- 页面加载动画
- 滚动视差效果
- 悬停交互动画
- 粒子系统
- 打字机效果
- 水波纹点击效果

## 文件结构

```
ctwh/
├── html/
│   └── index.html          # 主页面
├── css/
│   ├── style.css           # 主要样式
│   └── animations.css      # 动画效果
├── js/
│   ├── main.js            # 主要功能
│   ├── quiz.js            # 问答系统
│   ├── checkin.js         # 签到系统
│   └── animations.js      # 动画控制
├── images/                # 图片资源（需要自行添加）
└── README.md             # 说明文档
```

## 使用方法

1. 将所有文件放在Web服务器上
2. 在`images`文件夹中添加以下图片：
   - `hero1.jpg` - 主页轮播图1
   - `hero2.jpg` - 主页轮播图2
   - `hero3.jpg` - 主页轮播图3
   - `history1.jpg` - 古代建筑图片
   - `history2.jpg` - 青铜器图片
   - `literature1.jpg` - 诗词图片
   - `literature2.jpg` - 书法图片
   - `philosophy1.jpg` - 孔子图片
   - `philosophy2.jpg` - 老子图片
   - `festival1.jpg` - 春节图片
   - `festival2.jpg` - 中秋节图片

3. 打开`html/index.html`即可访问网站

## 技术特点

- **纯HTML/CSS/JavaScript**：无需任何框架，轻量级实现
- **响应式设计**：完美适配桌面端和移动端
- **现代CSS**：使用CSS Grid、Flexbox、CSS变量等现代特性
- **ES6+ JavaScript**：使用现代JavaScript语法和特性
- **本地存储**：使用localStorage保存用户数据
- **动画系统**：自定义动画控制器，支持多种动画效果

## 浏览器兼容性

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 注意事项

- 图片资源需要自行添加，建议使用高质量的中国传统文化相关图片
- 网站使用本地存储保存用户数据，清除浏览器数据会丢失进度
- 建议在HTTPS环境下使用以获得最佳体验

## 自定义说明

### 修改颜色主题
在`css/style.css`的`:root`选择器中修改CSS变量：
```css
:root {
    --primary-color: #d4af37;    /* 主色调 */
    --secondary-color: #8b4513;  /* 辅助色 */
    --accent-color: #dc143c;     /* 强调色 */
}
```

### 添加新题目
在`js/quiz.js`的`quizData`数组中添加新的题目对象：
```javascript
{
    id: 11,
    question: "新题目",
    options: ["选项1", "选项2", "选项3", "选项4"],
    correct: 0,
    explanation: "答案解析"
}
```

### 修改积分规则
在`js/checkin.js`的`calculatePoints`函数中修改积分计算逻辑。

## 许可证

本项目仅供学习和参考使用。
