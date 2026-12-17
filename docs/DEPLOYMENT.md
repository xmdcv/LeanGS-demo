# 正式项目网页审核与发布

当前阶段按作者要求先保存为私密仓库，仅通过本机服务审核页面。仓库设为私密并不保证已经发布的网页也私密，因此审核结束前不启用网页托管。发布流程不会在推送时自动运行；只有仓库公开且手动勾选发布确认时才会部署。

目标仓库：`xmdcv/LeanGS-demo`（个人账号下的独立演示仓库）。启用网页托管后，预期地址为 https://xmdcv.github.io/LeanGS-demo/ 。地址只有成功部署后才可访问。

原投稿仓库继续保留：https://github.com/impressive62250/impressive62250_demo ，无需师弟转移所有权，也不改动旧演示网址。

## 1. 创建空仓库

登录 `xmdcv` 后，在 https://github.com/new 创建名称为 `LeanGS-demo` 的私密仓库。不要勾选初始化说明文件、忽略规则或许可文件，因为本地副本已带有完整历史。

不要直接把压缩包作为单个文件上传；网页不会自动解压仓库中的压缩包，且场景模型超过网页上传的单文件限制。应使用 Git（版本管理工具）推送整个仓库，或通过 GitHub Desktop（图形化仓库管理工具）发布本地仓库。

## 2. 推送正式版本

在本地项目仓库执行以下命令；需要本机已登录具有目标仓库写入权限的账号：

```bash
git remote -v
git push -u origin HEAD:main
```

正式副本的 `origin`（默认推送目标）应为 `https://github.com/xmdcv/LeanGS-demo.git`，原仓库仅保留为 `anonymous-source`（匿名源仓库），避免误推送。

## 3. 作者审核后开启网页托管

确认可以公开后，再将仓库改为公开。进入目标仓库的 Settings（设置）→ Pages（网页托管），将 Source（发布来源）设为 GitHub Actions（自动执行发布流程）。在 Actions（自动流程）中手动运行 Deploy GitHub Pages（部署项目网页），勾选 confirm_publication（确认公开发布网页）后部署。

配置文件位于 `.github/workflows/pages.yml`（网页发布流程）。本项目使用相对路径，可以部署在 `LeanGS-demo` 子路径下。

## 4. 发布后核验

- 首页显示作者、会议、论文及代码入口。
- 三个数据集筛选分别显示 9、2、2 个场景。
- 点击场景可以加载并旋转，重置视角和颜色开关有效。
- 本地模型选择功能可用，引用可复制。
- 将正式演示链接加入 https://github.com/xmdcv/LeanGS 的中英文说明。

## 依赖与图片来源

查看器依赖固定为 Three.js 0.171.0（三维引擎）与 GaussianSplats3D 0.4.7（三维高斯查看器），保存在 `js/vendor/`（随站依赖目录），附带原始许可和校验清单。场景缩略图来自本项目真实渲染，方法与对比图来自论文定稿。
