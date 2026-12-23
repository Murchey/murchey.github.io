---
title: DeepSeek Harness 配置教程：从安装到 API、工作区与必装插件
description: 面向新手的 DeepSeek Harness 上手指南：从官网下载安装、接入官方或私有 API，到配置工作区与必装插件，一步步完成上手准备。
date: 2026-12-22
tags: DeepSeek Harness, AI Agent, API, 配置教程
readTime: 约 15 分钟
---

> **写在前面：** 除了软件不同，其余的 API Key 配置环节、工作区环节是所有智能体软件通用的。

## 进入 DeepSeek Harness 官网下载软件

https://deepseek.com/

依次选择 Harness 桌面端和系统版本，下载对应的软件。

![DeepSeek 官网首页，红框标出 Harness 桌面端入口](https://img.murchey.top/articles/deepseek-harness-setup/01-harness-entry.png)

![DeepSeek Harness 官网页面，红框标出 Windows 版下载按钮](https://img.murchey.top/articles/deepseek-harness-setup/02-download-page.jpg)

## 安装软件和配置 API、必装插件

选择安装位置，点击 **立即安装**。

![DeepSeek Harness 安装界面，显示安装路径和立即安装按钮](https://img.murchey.top/articles/deepseek-harness-setup/03-install-location.png)

安装完成后直接打开软件，选择 **添加 API Key**。

![DeepSeek Harness 欢迎界面，提供登录和添加 API Key 选项](https://img.murchey.top/articles/deepseek-harness-setup/04-welcome.png)

为了先进入软件，我们点击 **稍后配置**。

![添加 API Key 界面，提供稍后配置选项](https://img.murchey.top/articles/deepseek-harness-setup/05-add-api-key.png)

如图就是进入了软件主界面。

![DeepSeek Harness 软件主界面，左下角为更多菜单入口](https://img.murchey.top/articles/deepseek-harness-setup/06-main-interface.png)

几个关键概念说明：API 是用来调用模型的接口（相当于门），而 API Key 是用来访问接口的密钥（钥匙）。模型供应商相当于公寓楼，同一个模型可能由不同的供应商提供。

> **注意：** 如果你有其他的 API 供应方渠道（例如其他厂商、中转、自建），请跳过官方配置流程。

### 官方渠道使用 DeepSeek

点击左下角的 **更多**，选择 **登录** 即可。

![更多菜单中红框标出登录选项](https://img.murchey.top/articles/deepseek-harness-setup/07-login-entry.png)

调用官方 API Key 按照政策需要进行身份证验证。验证完成之后，向官方平台充值即可使用。从 Harness 内部调用时，无须额外复制 API Base URL 和 Key，Harness 会主动管理。

以下为在其他工具中调用官方 API 的方式。

![DeepSeek 开放平台 API keys 页面，红框标出创建 API key 按钮](https://img.murchey.top/articles/deepseek-harness-setup/08-official-api-keys.png)

### 配置私有 API 供应方

一般的 API 供应方都会有 API Key 管理功能，我们需要先进入 Harness 内部的设置界面。

![更多菜单中红框标出设置选项](https://img.murchey.top/articles/deepseek-harness-setup/09-settings-entry.png)

选择 **添加模型提供商**，然后切换到 **自定义模型 API**。

![模型设置页面，红框标出添加模型提供商按钮](https://img.murchey.top/articles/deepseek-harness-setup/10-add-provider.png)

![自定义模型 API 配置表单，展示 Provider ID、显示名称、API 协议、API 地址和 API 密钥等字段](https://img.murchey.top/articles/deepseek-harness-setup/11-custom-model-api.png)

按照你的供应商文档进行模型设置（下面以一个典型的 New API 平台作为演示）。

![New API 平台的控制台，红框标出 API 密钥菜单和创建 API 密钥按钮](https://img.murchey.top/articles/deepseek-harness-setup/12-new-api-keys.png)

按照步骤创建 API Key，输入名称并选择分组。

![创建 API 密钥弹窗，红框标出名称和分组选项](https://img.murchey.top/articles/deepseek-harness-setup/13-create-api-key.png)

创建完成之后，点击复制 API 密钥，回到 Harness 里面。

![API 密钥列表中红框标出复制密钥按钮](https://img.murchey.top/articles/deepseek-harness-setup/14-copy-api-key.png)

复制典型的 API URL 到 Harness 软件里。

![API 地址下拉菜单中红框标出 OpenAI 兼容接口地址](https://img.murchey.top/articles/deepseek-harness-setup/15-copy-api-url.png)

点击 **获取可用模型**。

![自定义模型 API 页面，红框标出获取可用模型按钮，各行配置已填写](https://img.murchey.top/articles/deepseek-harness-setup/16-get-models.png)

选择可用模型即可使用。如果第一次没有选择对，还可以反复进入该页面获取模型进行选择。

![选择模型弹窗，列出供应商的可用模型供勾选](https://img.murchey.top/articles/deepseek-harness-setup/17-select-models.png)

以 DeepSeek V4.1 Flash 为例，这里只选择 Flash 模型，为其配置思考强度和多模态。

![已添加的 deepseek-v4.1-flash 模型，红框标出进入模型详情的箭头](https://img.murchey.top/articles/deepseek-harness-setup/18-edit-model.png)

按照下图填写配置：

- 勾选 **图片** 输入。不配置图片输入，模型将无法读取视觉内容。
- 开启 **推理等级**，配置思考强度档位。不配置思考强度，模型无法根据个性化要求进行任务思考。
- 注意：思考强度不是越高越好，思考强度越高，Token 消耗越高。DeepSeek Flash 模型一般使用 `high` 思考强度，以达到最佳任务效果。

![模型详细配置，红框标出图片输入、推理等级开关和 low、high、max 三档配置](https://img.murchey.top/articles/deepseek-harness-setup/19-model-config.png)

创建供应商之后，在对话窗口右下角选择模型即可使用了。

![对话输入框右下角的模型选择器，红框标出 DeepSeek V4.1 Flash High](https://img.murchey.top/articles/deepseek-harness-setup/20-select-model.png)

## DeepSeek Harness 的工作区配置

DeepSeek Harness 需要配置工作区才能完成要求的任务。对于一般情况，建议在非 C 盘的其他磁盘根目录中新建一个 `projects` 文件夹作为新工作区（使用英文可以尽量避免工作出错）。每次新的主题任务，可以在 `projects` 内部新建文件夹交给 DSH。

直接使用默认工作区，有可能在将来 DeepSeek Harness 升级的时候丢失工作区数据。

在此处选择刚刚创建的工作区。

![左侧工作区区域右下角的添加工作区按钮](https://img.murchey.top/articles/deepseek-harness-setup/21-add-workspace.png)

点击工作区的加号可以创建对话。选择模型之后，正常写提示词即可。

![工作区右侧的新建对话加号按钮](https://img.murchey.top/articles/deepseek-harness-setup/22-new-conversation.png)

## 插件配置（必看）

DeepSeek Harness 是一个较为简单的软件，有些功能处于缺失状态，必须通过插件补全（例如原生不带对话删除功能）。

我们点击左上角的 **插件** 入口，进入插件页面。

![左侧栏红框标出插件入口](https://img.murchey.top/articles/deepseek-harness-setup/23-plugins-entry.png)

在插件页面右上角点击 **添加插件**。

![插件页面右上角红框标出添加插件按钮](https://img.murchey.top/articles/deepseek-harness-setup/24-add-plugin-button.png)

在添加插件弹窗中，安装源可以按需选择 **中国大陆镜像源**。然后输入下面的插件包名并安装（包名可直接复制）。

![添加插件弹窗，红框标出中国大陆镜像源选项](https://img.murchey.top/articles/deepseek-harness-setup/25-plugin-mirror.png)

必装插件列表如下：

- `dsh-auth-cookie-guard`：用于维护 DSH 的 Cookie 安全，确保启动顺利。
- `@murchey/dsh-session-manager`：用于删除不需要的对话内容。DSH 原生只能归档（也就是标注为不使用），无法删除数据。
- `dsh-token-total`：用于统计 DSH 对话的 Token 使用量。
- `@xmanrui/dsh-im`：可扩展微信、QQ 机器人，作为自动化办公助手。

## 恭喜你完成了 DSH 的全部必要配置，可以开始使用了！

**额外补充：** 目前市面上所有的智能体软件都需要依赖编程环境执行任务。如果电脑上有环境，操作会更顺利；也可以额外安装 Python 和 Node.js，供 DSH 调用。
