# 专属 3D 星尘圣诞树 · 修改与免费上线指南

这是一个**零外部 CDN 依赖、免打包编译**的纯静态 3D 圣诞树网页作品，专为**国内手机微信直连打开**与**电脑横屏观赏**双端优化。

---

## 1. 本地预览方法

将本仓库克隆（或下载 ZIP 解压）到本地后，在终端进入项目目录并启动本地预览服务：

```bash
git clone https://github.com/luss-lcl/christmas-tree.git
cd christmas-tree
python3 -m http.server 8765 --bind 127.0.0.1
```

*(注：如果是直接下载 ZIP 压缩包解压，在终端 `cd` 进入解压后的文件夹运行最后一行即可；Windows 系统若提示找不到 `python3`，将其换成 `python -m http.server 8765 --bind 127.0.0.1`。)*

然后在浏览器访问：`http://127.0.0.1:8765`

---

## 2. 如何替换成你自己的专属文字、照片与音乐？

你**只需要编辑 `content.js` 一个文件**（用任意文本编辑器打开即可）：

1. **访客输入名字与落款设置**
   - 默认所有打开网页的人都会在第一屏看到优雅的名字输入框，输入名字点亮后，**冬日信笺的抬头与正文（所有写有 `{name}` 的地方）、花体祝福下方副标题、以及左侧 `noel.js` 代码第 02 行变量**都会自动显示 TA 输入的名字！
   - 你只需在 `content.js` 中把 `senderName` 和信笺末尾 `signature` 改成你自己的落款即可。
2. **修改树上发光挂件的悄悄话与照片**
   - 把你想放的照片（建议单张压缩到 `500KB` 以内，微信打开更快，支持 `.jpg` / `.png` / `.webp`）放进 `media/` 文件夹。
   - 在 `content.js` 的 `ornaments` 数组里：
     - 想展示**「配图 + 文字」**：填写 `image: "media/你的照片.jpg"`
     - 想展示**「纯文字精致卡片」**：把 `image` 留空为 `""` 即可自动隐藏图片框！
3. **修改树顶五角星的终极长信与星尘变幻图案**
   - 在 `topStarEasterEgg.letter` 中修改标题、正文段落数组 `paragraphs` 与落款。
   - `morphShape` 默认设为 `"orbit-and-trees"`（璀璨星环星轨 + 迷你圣诞树阵，克制高级）；若想换成 3D 发光星尘爱心，改为 `"heart"` 即可。
4. **更换你喜欢的背景音乐（可选）**
   - 默认内置零延迟《Silent Night（平安夜）》柔音钢琴八音盒旋律。
   - 如果想换成特定歌曲，将 `.mp3` 放入 `media/` 文件夹（如 `media/song.mp3`），并在 `content.js` 中设置：
     ```js
     customMp3Url: "media/song.mp3"
     ```
5. **开启开场专属暗语锁（可选，保护私密照片与长信）**
   - 在 `content.js` 中把 `passcodeLock.enabled` 改为 `true`，设置好 `question`（提示问题）和 `passcode`（如 `"1225"`），对方打开链接时输入正确暗语才能点亮圣诞树。

---

## 3. 怎么免费发布成链接，发给对方在微信里打开？

因为本项目无需任何编译打包，改好 `content.js` 和 `media/` 后，直接把整个 `christmas-tree` 文件夹拖拽上传即可生成 `https://` 在线链接：

### 方案 A：Cloudflare Pages（推荐 · 免费且国内微信直连稳定）
1. 注册/登录 [Cloudflare Dashboard](https://dash.cloudflare.com/)。
2. 左侧菜单点击 **Workers & Pages** → 点击 **Create** → 选择 **Pages** 标签页 → 点击 **Upload assets（直接上传静态资源）**。
3. 给项目起个英文名（比如 `winter-pine-2026`，这会成为你的专属链接前缀 `https://winter-pine-2026.pages.dev`）。
4. 把电脑上的 `christmas-tree` **整个文件夹拖进去**，点击 **Deploy site**。
5. 等待约 10 秒即可拿到 `https://xxxx.pages.dev` 链接！直接把链接发给对方微信，或生成二维码印在实体贺卡上即可。

### 方案 B：Netlify Drop（拖拽即上线）
1. 登录 [app.netlify.com/drop](https://app.netlify.com/drop)。
2. 直接将 `christmas-tree` 文件夹拖入网页虚线框中，几秒钟即生成 `https://xxxx.netlify.app` 链接（可在 Site configuration 中自定义子域名前缀）。
### 方案 C：可自行查找其他方式
