# 安装、升级与退出使用

> 本仓库的 npm 包名为 `@haozisa/dsh-body`。裸包名 `dsh-body` 属于其他作者。旧版用户先备份原配置与角色存档，停止原配置，确认已安装的是 Haozisa 版本后移除旧插件注册，再安装新版及对应联动包。不要同时加载新旧主包。


## 已验证的环境

本版已在 Windows 上隔离验证 **DSH 0.2.1-rc.2、0.2.2-rc.5、0.3.0-rc.2 / rc.3 / rc.4 / rc.5 及最新 0.4.0-rc.1**（`web` 配置）。建议先使用上述已验证环境；其他系统的自动检查配置已提供，但尚未取得远端 CI 结果。

最低 Node.js 版本为 22.18.0。虽然身体代码测试在 22.13.0 上也通过，这个版本运行受测 DSH CLI 时会直接退出，没有启动服务，因此不列为可用安装环境。DSH 老版本不能仅凭版本号假定兼容，详见[支持范围](SUPPORT_MATRIX.md)。

## 从 alpha.32 升级

若遇到 `ctx.tools.schemas is not a function`，或在 DSH `0.3.0+` / `0.4.0-rc.1` 下性格页与人设预览提示登录校验不可用，请在原来的 DSH 配置中更新至 `alpha.36` 主包并重启同一配置。不要删除小窝和存档。0.3.0 / 0.4.0 请尽量使用符合宿主要求的 Node（官方 `engines` 要求 `^24.22.3 || >=26.13.1`）。

## 首次安装

1. 先安装并启动 DSH，确认它自己的网页、插件管理器和模型目录正常。若使用下面的命令行安装，先运行 `pnpm --version`：DSH 的 `plugin` 命令会转交给 pnpm，须确保它已安装并位于 PATH；仅安装 Node 和 npm 不一定包含 pnpm。pnpm 的安装方式使用其[官方说明](https://pnpm.io/installation)。
2. 选择要使用的网页配置。示例用 DSH 自带的 `web`。已有配置先导出存档并备份；使用插件管理器时，确认打开的是目标配置的网页。
3. 从同一条 Release 下载主包和 `SHA256SUMS`，核对对应文件的校验值。Windows 可用 `Get-FileHash -Algorithm SHA256 <文件>`，Linux 可用 `sha256sum <文件>`。请勿把 GitHub 自动生成的源码压缩包当作插件。
4. 通过 DSH 插件管理器安装本地 TGZ，或在下载目录运行（将 `web` 换成实际的网页配置名）：

```text
dsh plugin --profile web add @haozisa/dsh-body --ignore-scripts
```

5. 按 DSH 提示重新启动该 profile。打开「设置 → Body设置」，填写名字、称呼，保存。身体页面在左侧「Body」。
6. 在「基础设置 → 日常预设」填写角色和相处方式。已有角色先明确由哪个插件负责人设；Body 接管默认关闭。
7. 小窝模型使用宿主已有账号。先手动安排一次日常，确认活动、日记、记忆来源与请求用量，再考虑开启后台活动。

QQ 与外部记忆默认不接入，外部写回的三项开关默认关闭。Body 不发行 QQ 桥，也不提供完整记忆循环。模型侧成人互动所需的模型与提示词配置由使用者准备。

### 从零创建独立测试环境

DSH 0.2.1-rc.2 中，直接向一个不存在的自定义配置安装 Body，可能只得到基础组件。请用**从未使用过的新配置名**从网页模板初始化。例如：

```text
dsh body-try --from-default-profile web
```

**此命令会重建指定配置，不要用于已有配置。** 确认网页能打开后停止该测试实例，在下载目录安装，再正常启动：

```text
dsh plugin --profile body-try add ./haozisa-dsh-body-0.2.0-alpha.37.tgz --ignore-scripts
dsh body-try
```

再次启动只用 `dsh body-try`。配置名只区分宿主配置；要隔离角色数据，还需使用独立 DSH 数据目录或不同的 `character`。不要让两个实例同时写同一份存档。

### 可选联动

只安装需要的包，配置名与主包一致。先备份，确认对应第三方插件能独立运行。以下两条命令任选所需：

```text
dsh plugin --profile web add ./dsh-body-world-compat-0.1.0-alpha.3.tgz --ignore-scripts
dsh plugin --profile web add ./dsh-body-qq-bridge-compat-0.2.0-alpha.3.tgz --ignore-scripts
```

适配插件初始停用。重启后在插件管理器启用，再按 [世界绑定](../optional/dsh-world-compat/README.md) 或 [QQ 私聊绑定](../optional/qq-bridge-compat/README.md) 配置。使用世界原生 QQ 时，不要为同一角色再配置第二条转发链路。

## 升级前后

升级前，在「Body设置 → 数据与诊断 → 存档与迁移」导出完整迁移包，并另外备份 DSH profile 配置。记录当前 `character`、版本、人设负责人和联动方式。迁移包含私人资料，请存放在自己掌控的位置。

在原 profile 中安装新版包，保留稳定 `character`。停止旧插件实例后启动新实例，不要让同一个数据目录同时运行两套 Body。升级后核对名称、立绘、人设、来源查询和小窝绑定，再手动试一轮日常。反复启用应复用原有工作区和会话。

恢复旧包前先停止插件、导出当前完整迁移包。若数据格式发生变化，优先恢复与旧版本配套的备份；不要用旧 settings.json 覆盖整套正在活动的存档。

## 迁移与恢复

完整包包含身体、设置、基础人设、立绘、经历、成长、生活与模型预算。目标使用相同稳定 `character`；展示名可修改。导入先验证文件和校验值，再建立恢复前备份。

恢复后进入休眠，停止设备，暂停自动活动和外部联动。模型账号、QQ 登录与外部插件不会迁移，须在目标环境重新配置。每日模型预算会合并保留；不重发旧消息，不补演离线活动。详细边界见 [MIGRATION.md](../MIGRATION.md)。

## 停用与卸载

先关闭自动活动和外部联动，停止设备，并导出迁移包。再在 DSH 插件管理器停用或卸载 Body；可选适配包需分别停用或卸载。

卸载保留 `body-public/<character>/`，重装可以继续使用。清除角色数据是另一个操作，请在确认备份后自行处理指定角色目录，避免清理整个 DSH 配置目录。源码中的 install.mjs 只复制归档代码，不负责注册 DSH 加载项，普通用户使用 TGZ 安装。
