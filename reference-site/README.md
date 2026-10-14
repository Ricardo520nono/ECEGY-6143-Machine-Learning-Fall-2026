# Python Reference · Exam Practice Edition

Q1 参考资料浏览器的本地复刻版。保留英文界面、左侧库目录、函数搜索、参数/返回值/示例和可选练习计时器。可以与 JupyterLab 并排使用，练习“想操作 → 搜函数 → 读参数 → 自己写代码”的流程。

## 打开

在 Mac 上双击 **Start-Reference.command**，会启动本机服务并用 Google Chrome 打开参考站。保持启动器窗口开启，结束时按 Ctrl+C。只使用 Python 标准库，无需安装第三方依赖、登录或联网；整个文件夹需要保留在一起。服务只监听 127.0.0.1，不向局域网或公网开放。

如果偏好 localhost 地址，在本目录运行：

```sh
python3 serve.py --no-open
```

然后访问终端显示的地址（通常是 <http://127.0.0.1:8765>，端口被占用时会自动选择空闲端口）。关闭这个命令后地址会失效。

静态文件也设计为可直接打开 `index.html`，但本次浏览器工具不允许导航 `file://`，因此仅 localhost 方式经过浏览器验证。

## 使用

- `/` 聚焦搜索框；支持 `pd.read_csv`、`groupby`、`map`、`Ridge` 等函数名/别名。
- ↑ / ↓ 选择结果，Enter 打开，Esc 关闭搜索。
- Home 返回首页，库目录列出当前收录页；浏览器前进/后退可以正常使用。
- 可选 30 / 60 / 120 分钟计时，支持暂停和重置，刷新后保留时间。到时只显示提示，不提交、不锁定页面。
- Course reference sheet 是独立编写的数据操作速查表，保留通用示例，不包含模拟考试答案。

## 当前覆盖

**58 个精选 API 页面，非原站全部 13,312 页。** 收录页面包括完整主体参数、返回值及内嵌代码示例；图片、外部教程和交互演示不包含。

| 库 | 页数 | 当前下载文档版本 |
|---|---:|---|
| NumPy | 14 | 2.4 |
| pandas | 20 | 2.3.3 |
| SciPy | 3 | 1.18.0 |
| Matplotlib | 4 | 3.11.2 |
| scikit-learn | 13 | 1.9.1（来源路径 `/1.9/`） |
| PyTorch | 4 | 2.9 |

重点包含 `train_test_split`、`TimeSeriesSplit`、`LinearRegression`、`Ridge`、`r2_score`、`get_dummies`、`Series.map`、`iloc`、`mean`、`std`、`argmax` 等。所有首页快捷入口都有本地内容。

每页末尾给出官方来源；`provenance.json` 记录下载日期、URL、文档标题及原始响应 SHA-256。普通查阅不访问外网；只有主动打开官方来源链接会联网。未收录的文档链接在文章中显示为纯文本。

此版本复刻的是 **Q1 参考资料界面**。不包含 Jupyter 代码执行区、Q2/Q15 个人数据、试题答案或 PrairieLearn 的私有评分器，也不代表正式考试允许使用它。

## 文件与维护

- `index.html` / `style.css` / `app.js`：独立界面、搜索、导航、倒计时。
- `sheet.js`：独立撰写的通用数据操作速查表。
- `docs.js`：离线 API 内容。使用普通脚本加载，避免依赖远程内容或 API。
- `vendor/`：官方库许可证与本地 KaTeX 0.16.22（MIT）渲染器。
- `scripts/build_docs.py`：从公开官方版本文档重新生成精选内容。

只在更新文档时需要 Python 依赖：

```sh
python3 -m venv .venv
.venv/bin/pip install -r requirements-build.txt
.venv/bin/python scripts/build_docs.py
```

下载内容保留各项目许可证。页面主体经过删去活动内容和重写内部链接；有缺页或下载失败时构建会报错，不会把失败当成完整镜像。公式使用本地 KaTeX；不支持的公式会保留可读错误标记/原式。

## 验证记录

2026-10-14：验证 58 个 API 主体、149 条内部链接的目标页面存在；检查不包含远程图片、脚本或事件属性。Chrome 验证首页、别名搜索、键盘选择、空结果、API 阅读及倒计时。详见本次提交的交付说明。
