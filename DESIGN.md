# 秋水有信 · 设计说明

个人双语博客。保留二次元动漫风格：粉蓝色调、磨砂玻璃卡片、Hero 与标题渐变、Baloo 2 / ZCOOL KuaiLe / 霞鹜文楷字体。

- 全站固定背景壁纸：`/images/scenery-1920.jpg`，由 `src/app/globals.css` 的 `body::before` 渲染。
- 落樱效果：`src/components/BlogFrame.tsx` 中的 `.petals`，共 24 片。
- 浅色与暗色主题都使用同一张壁纸，暗色模式只调整遮罩和亮度。
- 修改页面或样式时不要删除或简化这些装饰；改完后确认中英文首页和文章页的落樱与壁纸仍正常显示。
- 尊重 `prefers-reduced-motion`：减少动态效果时隐藏落樱，壁纸仍然显示。
- 功能：归档页保留标题/标签筛选，长文章保留目录（≥ 5 个 h2），样式沿用原有的磨砂玻璃卡片。

## 双语

中文路由在 `src/app/(zh)`，英文路由在 `src/app/(en)/en`。两套根布局各自输出 `html lang`，避免互相嵌套。
