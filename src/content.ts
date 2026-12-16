import type { Guide } from './types';

export const GUIDES: Guide[] = [
  {
    slug: 'free-nodes-guide',
    title: '免费节点怎么用？免费节点订阅链接导入完整教程（2026）',
    description: '新手向完整教程：什么是免费节点订阅链接，Clash、V2rayN、v2rayNG、小火箭分别怎么导入订阅，以及使用免费节点前必须知道的注意事项。',
    h1: '免费节点怎么用？免费节点订阅链接导入完整教程',
    published: '2026-12-02',
    modified: '2026-12-16',
    readingMinutes: 6,
    tag: '新手入门',
    html: `
<p>刚接触代理工具的朋友，最常问的问题是：<strong>免费节点怎么用</strong>？其实整个流程只有三步——拿到订阅链接、在客户端里导入、开启代理。下面按平台把每一步讲清楚，照着做就能用上当天更新的免费节点。</p>
<h2>一、先搞清楚：什么是免费节点和订阅链接？</h2>
<p>「节点」指的是一台已经配置好代理协议的服务器，常见协议有 Shadowsocks（SS）、VMess、VLESS、Trojan、Hysteria2、TUIC 等。单个节点可以写成一条链接，而把很多节点打包在一起、经过 Base64 编码的一串文本，就是<strong>订阅链接</strong>。</p>
<p>订阅链接的好处是：客户端定期拉取就能自动更新节点，不需要手动一条条粘贴。免费节点站点一般每天更新一次订阅文件，常见格式有：</p>
<ul>
<li><code>.txt</code>：Base64 编码的通用订阅，适合 V2rayN、v2rayNG、Shadowrocket 等；</li>
<li><code>.yaml</code>：Clash / Mihomo 内核使用的配置文件，适合 Clash Verge Rev、Clash.Meta、OpenClash 等。</li>
</ul>
<h2>二、三步用上今天的免费节点</h2>
<ol>
<li><strong>选客户端</strong>：Windows 推荐 V2rayN 或 Clash Verge Rev；macOS 推荐 Clash Verge Rev、Mihomo Party；Android 推荐 v2rayNG 或 Clash Meta for Android；iOS 推荐 Shadowrocket（小火箭）、Stash 或 Egern。</li>
<li><strong>复制订阅链接</strong>：回到本站首页，按你用的客户端复制对应的订阅链接（Clash / Mihomo 用 YAML 订阅，V2ray / 小火箭用 TXT 订阅）。</li>
<li><strong>导入并更新</strong>：在客户端里选择「订阅」→「添加订阅」→ 粘贴链接 → 保存 → 点击更新。节点列表出现后选中一个延迟正常的节点，打开系统代理或 TUN 模式即可。</li>
</ol>
<h2>三、不同客户端导入方式一览</h2>
<table>
<thead><tr><th>平台</th><th>推荐客户端</th><th>订阅类型</th><th>详细教程</th></tr></thead>
<tbody>
<tr><td>Windows / macOS / Linux</td><td>Clash Verge Rev</td><td>YAML</td><td><a href="/guides/clash-subscription-guide/">Clash 导入教程</a></td></tr>
<tr><td>Windows</td><td>V2rayN</td><td>TXT</td><td><a href="/guides/v2ray-subscription-guide/">V2rayN 导入教程</a></td></tr>
<tr><td>Android</td><td>v2rayNG</td><td>TXT</td><td><a href="/guides/v2ray-subscription-guide/">v2rayNG 导入教程</a></td></tr>
<tr><td>iOS</td><td>Shadowrocket（小火箭）</td><td>TXT</td><td><a href="/guides/shadowrocket-guide/">小火箭导入教程</a></td></tr>
</tbody>
</table>
<h2>四、免费节点怎么选更快更稳？</h2>
<p>免费节点的特点是「每天更新、时好时坏」，所以使用习惯很重要：</p>
<ul>
<li><strong>优先选延迟低的节点</strong>：在客户端里点「测速」或「延迟测试」，绿色或低于 300ms 的节点优先；</li>
<li><strong>按地区选</strong>：看视频优先日本、新加坡、香港节点，访问欧美网站选美国或欧洲节点；</li>
<li><strong>不要只用一个节点</strong>：在自动选择 / URL 测试分组里让客户端自动挑延迟最低的可用节点；</li>
<li><strong>每天更新一次订阅</strong>：昨天的节点今天可能已经失效，打开本站复制最新订阅链接即可。</li>
</ul>
<h2>五、常见问题</h2>
<h3>导入订阅后没有节点怎么办？</h3>
<p>先确认复制的是完整链接（没有空格或换行），再检查客户端是否支持对应的订阅格式。Clash 系客户端要用 YAML 订阅，V2rayN / v2rayNG 用 TXT 订阅。仍不行可以换用另一条订阅链接试试。</p>
<h3>免费节点和付费机场有什么区别？</h3>
<p>免费节点由公益分享者维护，带宽有限、稳定性不如付费机场；如果只是偶尔查资料、看网页，免费节点完全够用，需要 4K 流媒体或长期稳定使用时再考虑正规付费服务。</p>
<h3>使用免费节点安全吗？</h3>
<p>请只从可信站点获取订阅，不要在代理连接状态下登录网银或输入敏感密码。更多说明见<a href="/guides/free-node-safety/">免费节点安全使用指南</a>。</p>
`,
    faq: [
      { q: '免费节点的订阅链接多久更新一次？', a: '本站每天更新一次免费节点订阅，订阅链接按日期生成，建议每天回到首页复制当天最新链接。' },
      { q: 'Clash 和 V2ray 的订阅链接通用吗？', a: '不通用。Clash / Mihomo 需要 YAML 格式订阅，V2rayN、v2rayNG、Shadowrocket 等使用 Base64 编码的 TXT 订阅。' },
      { q: '订阅导入成功但节点全部超时怎么办？', a: '先更新订阅再测速；如果仍全部超时，检查系统时间、DNS 和本地网络，也可以参考《Clash 节点全部超时排查》一文。' },
    ],
  },
  {
    slug: 'clash-subscription-guide',
    title: 'Clash / Mihomo 订阅链接导入教程：Clash Verge Rev 从安装到可用',
    description: 'Clash Verge Rev 怎么导入免费节点订阅？从下载安装、导入 YAML 订阅链接、选择节点到开启系统代理 / TUN 模式，一步步讲清楚。',
    h1: 'Clash / Mihomo 订阅链接导入教程：Clash Verge Rev 从安装到可用',
    published: '2026-12-04',
    modified: '2026-12-16',
    readingMinutes: 5,
    tag: 'Clash',
    html: `
<p>Clash Verge Rev 是目前 Windows、macOS、Linux 上最常用的 Clash / Mihomo 图形客户端之一，支持 Clash 订阅、规则分流和 TUN 模式。本文以它为例，说明如何导入本站提供的<strong>免费节点 Clash 订阅链接</strong>。</p>
<h2>一、下载并安装 Clash Verge Rev</h2>
<p>打开 <a href="https://github.com/clash-verge-rev/clash-verge-rev/releases" target="_blank" rel="noopener nofollow">Clash Verge Rev 官方 GitHub Releases</a>，按系统选择安装包：Windows 选 <code>.exe</code>（x64 或 arm64），macOS 选 <code>.dmg</code>（Intel 或 Apple Silicon），Linux 选 <code>.deb</code> 或 <code>.rpm</code>。安装完成后启动软件。</p>
<h2>二、导入 Clash 订阅链接</h2>
<ol>
<li>回到本站首页，在「订阅链接」区域复制 <strong>Clash / Mihomo 订阅（YAML）</strong> 的链接；</li>
<li>打开 Clash Verge Rev，进入左侧 <strong>订阅（Profiles）</strong> 页面；</li>
<li>把链接粘贴到顶部的输入框，点击 <strong>导入</strong>；</li>
<li>点击新出现的订阅卡片，将其设为当前配置；</li>
<li>等待或手动点击「更新」按钮拉取最新节点。</li>
</ol>
<h2>三、启用代理</h2>
<ul>
<li><strong>系统代理</strong>：在「设置」中打开「系统代理」，浏览器和大部分应用会走代理；</li>
<li><strong>TUN 模式</strong>：需要接管终端、游戏等不走系统代理的流量时，打开「TUN 模式」（首次使用需按提示授予权限）；</li>
<li><strong>节点选择</strong>：在「代理」页面确认规则组已选择「自动选择」或具体节点，点延迟测试后选一个绿色节点。</li>
</ul>
<h2>四、常见问题排查</h2>
<h3>导入订阅失败 / 提示 invalid yaml</h3>
<p>确认复制的是 YAML 订阅而不是 TXT 订阅；如果链接在浏览器里能下载到内容，但客户端导入失败，可以尝试在链接后加 <code>?t=</code> 时间戳强制刷新缓存，或先下载 yaml 文件后本地导入。</p>
<h3>节点全部超时</h3>
<p>免费节点可能在更新中或短时失效，先更新订阅并重新测速；也可以切换到「自动选择」分组。若所有节点持续超时，请检查系统时间是否准确、本机 DNS 是否被污染。</p>
<h3>开了代理但网页打不开</h3>
<p>确认「系统代理」已打开、浏览器未启用其他代理插件，且规则模式（Rule）下目标网站命中了代理规则；可临时切换到全局模式测试。</p>
<p>更多问题请查看<a href="/guides/nodes-timeout-fix/">节点超时排查指南</a>，或回到<a href="/">今日免费节点订阅</a>获取最新订阅。</p>
`,
    faq: [
      { q: 'Clash Verge Rev 支持哪些订阅格式？', a: '支持 Clash / Mihomo 的 YAML 订阅，也支持本地 yaml 文件导入。不支持 Base64 的 TXT 订阅。' },
      { q: 'Clash Verge Rev 和旧版 Clash for Windows 有什么区别？', a: 'Clash Verge Rev 基于 Mihomo 内核，持续维护并支持新协议（VLESS、Hysteria2、TUIC 等），界面和 TUN 模式也更完善，建议优先使用。' },
    ],
  },
  {
    slug: 'v2ray-subscription-guide',
    title: 'V2rayN / v2rayNG 订阅导入教程：Windows 与安卓怎么用免费节点',
    description: 'V2rayN 和 v2rayNG 如何导入免费节点订阅链接？从下载、导入 Base64 订阅到选择节点、开启系统代理，附常见问题处理。',
    h1: 'V2rayN / v2rayNG 订阅导入教程：Windows 与安卓怎么用免费节点',
    published: '2026-12-06',
    modified: '2026-12-16',
    readingMinutes: 5,
    tag: 'V2ray',
    html: `
<p>V2rayN（Windows）和 v2rayNG（Android）是 V2ray / Xray 内核最经典的两款客户端，都支持 Base64 编码的 TXT 订阅链接。下面教你把本站的<strong>免费节点 V2ray 订阅</strong>导入进去。</p>
<h2>一、下载客户端</h2>
<ul>
<li><strong>V2rayN</strong>：到 <a href="https://github.com/2dust/v2rayN/releases" target="_blank" rel="noopener nofollow">2dust/v2rayN 官方 Releases</a> 下载带桌面运行时或 self-contained 的压缩包，解压后运行 <code>v2rayN.exe</code>；</li>
<li><strong>v2rayNG</strong>：到 <a href="https://github.com/2dust/v2rayNG/releases" target="_blank" rel="noopener nofollow">2dust/v2rayNG 官方 Releases</a> 下载 <code>.apk</code> 安装，或通过应用商店安装。</li>
</ul>
<h2>二、导入 TXT 订阅链接</h2>
<h3>V2rayN（Windows）</h3>
<ol>
<li>在本站首页复制 <strong>V2ray / 通用订阅（TXT）</strong> 链接；</li>
<li>打开 V2rayN，点击顶部菜单「订阅」→「订阅设置」；</li>
<li>在「备注」里填一个名字（如 每日节点），「地址」里粘贴订阅链接，勾选启用并确定；</li>
<li>点击「订阅」→「更新订阅」，节点会出现在主列表。</li>
</ol>
<h3>v2rayNG（Android）</h3>
<ol>
<li>点击左上角菜单图标 →「订阅分组设置」→ 右上角「+」；</li>
<li>「备注」随意填写，「地址」粘贴订阅链接，保存；</li>
<li>返回主界面，点右上角菜单 →「更新订阅」；</li>
<li>在节点列表点选一个节点，点击右下角「V」按钮启动连接。</li>
</ol>
<h2>三、选择节点与路由模式</h2>
<p>点节点列表下方的「测速」按钮测试真实延迟，选延迟低、能打开目标网站的节点。路由模式建议使用「绕过大陆地址」，这样访问国内网站不会走代理。</p>
<h2>四、常见问题</h2>
<h3>更新订阅后提示解析失败</h3>
<p>先确认链接没有多余空格；若使用的是 Clash 的 yaml 链接，请换成本站的 TXT 订阅链接。也可以把订阅链接粘贴到浏览器测试能否下载。</p>
<h3>节点显示可用但打不开网页</h3>
<p>检查 Windows 是否开启了「系统代理」（V2rayN 底部状态栏），安卓则确认已授权 VPN 连接；再检查节点是否被目标网站风控。</p>
<h3>免费节点每天都要手动更新吗？</h3>
<p>订阅链接一般按日期生成，建议每天回首页复制最新链接并在客户端点「更新订阅」。更多见<a href="/">今日免费节点</a>。</p>
`,
    faq: [
      { q: 'V2rayN 和 v2rayNG 是什么关系？', a: '两者都来自 2dust 项目，V2rayN 面向 Windows 桌面，v2rayNG 面向 Android 手机，使用相同的订阅链接格式。' },
      { q: 'V2rayN 导入 Clash 订阅失败怎么办？', a: 'Clash 订阅是 YAML 格式，V2rayN 需要 Base64 的 TXT 订阅。请回到首页复制 V2ray 通用订阅链接。' },
    ],
  },
  {
    slug: 'shadowrocket-guide',
    title: '小火箭（Shadowrocket）订阅导入教程：iOS 免费节点怎么用',
    description: 'Shadowrocket（小火箭）如何导入免费节点订阅链接？包含添加订阅、更新节点、选择全局 / 规则路由模式以及常见问题。',
    h1: '小火箭（Shadowrocket）订阅导入教程：iOS 免费节点怎么用',
    published: '2026-12-08',
    modified: '2026-12-16',
    readingMinutes: 4,
    tag: '小火箭',
    html: `
<p>Shadowrocket（俗称「小火箭」）是 iOS 上最常用的网络代理客户端之一，支持 Shadowsocks、VMess、VLESS、Trojan、Hysteria2 等多种协议以及 Base64 订阅链接。下面介绍如何导入本站的<strong>免费节点订阅</strong>。</p>
<h2>一、获取 Shadowrocket</h2>
<p>在 App Store 搜索 Shadowrocket 购买下载（需要非中国大陆区 Apple ID）。iOS 上还有 Stash、Egern、Quantumult X 等客户端，操作类似。</p>
<h2>二、导入订阅链接</h2>
<ol>
<li>在本站首页复制 <strong>V2ray / 通用订阅（TXT）</strong> 链接（小火箭通用）；</li>
<li>打开 Shadowrocket，点击右上角「+」；</li>
<li>在弹出的页面中，类型确认是「订阅」，在「URL」一栏粘贴订阅链接，点击右上角「完成」；</li>
<li>回到首页，在订阅分组里点「更新」，节点列表就会出现当天节点。</li>
</ol>
<h2>三、连接与路由模式</h2>
<ul>
<li>点击顶部开关，首次会提示添加 VPN 配置，输入锁屏密码或面容 ID 允许即可；</li>
<li>「全局路由」建议选「配置」或「规则」，国内网站直连、国外走代理；需要全部流量走代理时选「代理」；</li>
<li>点节点右侧的「i」可以测试延迟，选延迟低且稳定的节点。</li>
</ul>
<h2>四、常见问题</h2>
<h3>更新订阅后没有节点</h3>
<p>检查链接是否被截断；确认粘贴的是 TXT 订阅链接。更新前也可以先关闭再打开 VPN 开关重试。</p>
<h3>小火箭节点全部超时</h3>
<p>免费节点可能已被下一个批次替换，回到首页复制最新订阅后重新更新；若仍全部超时，检查手机系统时间是否为自动设置。</p>
<h3>提示「无法连接服务器」</h3>
<p>可能是节点失效或本地网络对代理协议有限制，换一个地区/协议的节点再试。</p>
<p>相关阅读：<a href="/guides/free-nodes-guide/">免费节点使用完整教程</a>、<a href="/">今日免费节点订阅</a>。</p>
`,
    faq: [
      { q: '小火箭可以用 Clash 的订阅链接吗？', a: '小火箭原生支持 Base64 TXT 订阅和部分 Clash 配置，但为了兼容性，建议优先使用本站的 TXT 通用订阅链接。' },
      { q: 'Shadowrocket 的订阅链接多久更新？', a: '免费节点每天更新一次，订阅链接按日期变化，建议每天从本站首页复制当天链接后更新。' },
    ],
  },
  {
    slug: 'nodes-timeout-fix',
    title: 'Clash 节点全部超时怎么办？8 个常见原因与排查步骤',
    description: 'Clash / Mihomo 节点全部超时、部分超时或延迟测试失败？按优先级整理了 8 个常见原因和对应排查方法，快速恢复网络。',
    h1: 'Clash 节点全部超时怎么办？8 个常见原因与排查步骤',
    published: '2026-12-10',
    modified: '2026-12-16',
    readingMinutes: 6,
    tag: '故障排查',
    html: `
<p>「节点全部超时」是使用 Clash / Mihomo 或其它代理客户端时最常见的问题。原因可能来自免费节点本身失效，也可能来自本地网络、DNS、时间或客户端配置。建议按下面的顺序从简单到复杂逐项排查。</p>
<h2>1. 先确认免费节点是否已更新</h2>
<p>免费节点生命周期短，昨天的订阅今天可能大部分失效。回到本站首页复制最新的订阅链接，在客户端中更新订阅并重新测速。如果测速后只有部分节点可用，属于正常现象，选择可用节点即可。</p>
<h2>2. 检查系统时间是否准确</h2>
<p>VMess、VLESS、Trojan 等协议对时间误差敏感。如果电脑或手机时间与标准时间相差超过几分钟，可能导致全部节点连接失败。开启系统「自动设置时间」并同步一次。</p>
<h2>3. 检查本地网络与 DNS</h2>
<p>尝试切换网络（例如手机热点）判断是否为当前宽带问题；把本机 DNS 改为 <code>223.5.5.5</code> 或 <code>119.29.29.29</code> 后重试；在 Clash 配置里关闭 TUN 或关闭系统代理再重新打开。</p>
<h2>4. 换一个节点分组或模式</h2>
<p>如果你使用的是规则模式（Rule），临时切到全局模式（Global）测试：全局也不通则说明是节点或网络问题，不是分流规则问题。</p>
<h2>5. 检查端口冲突</h2>
<p>Clash 默认混合端口 <code>7890</code>，如果被其它程序占用，代理会启动失败。在设置里换一个端口（如 7897）后重启内核。</p>
<h2>6. 关闭冲突的代理软件或浏览器插件</h2>
<p>同时运行多个代理客户端、VPN 或 SwitchyOmega 等代理插件时，流量会互相打架。只保留一个客户端，关闭其它代理插件。</p>
<h2>7. 查看内核日志</h2>
<p>Clash Verge Rev 的「日志」页面会显示具体报错：如 <code>dial tcp: i/o timeout</code> 通常是节点不可达；<code>dns resolve failed</code> 是 DNS 问题；<code>context deadline exceeded</code> 多为节点失效或被限速。</p>
<h2>8. 更新客户端与内核版本</h2>
<p>老版本 Clash 内核可能不支持 Hysteria2、VLESS Reality 等新协议。升级到 Clash Verge Rev 最新版，或在设置里更新 Mihomo 内核后重新导入订阅。</p>
<h2>仍然无法解决？</h2>
<p>可以回到<a href="/">今日免费节点</a>换用另一种订阅格式（TXT / YAML），或阅读<a href="/guides/clash-subscription-guide/">Clash 订阅导入教程</a>核对导入步骤。免费节点不保证长期稳定，请合理安排使用。</p>
`,
    faq: [
      { q: '为什么昨天还能用的节点今天全部超时？', a: '免费节点可能已经失效，本站每天更新新的节点订阅，请回到首页复制最新链接并在客户端更新订阅。' },
      { q: '只有个别节点超时正常吗？', a: '正常。免费节点质量参差不齐，选择延迟测试正常的节点使用即可。' },
    ],
  },
  {
    slug: 'free-node-safety',
    title: '免费节点安全吗？使用免费节点订阅前需要知道的 6 件事',
    description: '免费节点安全吗？本文从流量可见性、日志、恶意节点、账号安全等角度说明使用免费节点订阅的风险与防护建议。',
    h1: '免费节点安全吗？使用免费节点订阅前需要知道的 6 件事',
    published: '2026-12-12',
    modified: '2026-12-16',
    readingMinutes: 5,
    tag: '安全',
    html: `
<p>「免费节点安全吗？」是很多新用户最关心的问题。免费节点由第三方维护，质量与安全水平不一，但了解风险并养成良好习惯，可以把风险降到很低。</p>
<h2>1. 免费节点能看到你的流量吗？</h2>
<p>通过代理节点的流量在传输过程中会经过节点服务器。使用 TLS（HTTPS）访问的网站内容本身是加密的，节点只能看到你访问的域名，通常看不到具体页面内容。但对于 HTTP 明文网站、部分非加密应用，节点运营者理论上可以看到内容。</p>
<h2>2. 不要用免费节点登录重要账号</h2>
<p>使用免费节点时，避免登录网上银行、支付平台、公司邮箱等敏感账户；确需登录时，优先切换到可信网络或暂时关闭代理。</p>
<h2>3. 警惕来路不明的订阅与客户端</h2>
<p>只从可信站点获取订阅链接；客户端请从官方 GitHub Releases 或官方应用商店下载，不要安装所谓「破解版」「绿色版」，以免被捆绑恶意程序。</p>
<h2>4. 开启 HTTPS 与安全 DNS</h2>
<p>浏览器开启「始终使用安全连接」，系统或浏览器启用 DoH（DNS over HTTPS），可以避免 DNS 查询被劫持或污染。</p>
<h2>5. 不要在代理环境下输入敏感密码</h2>
<p>除了账号登录，还要注意 Wi-Fi 密码、身份信息等；使用独立的密码管理器生成随机密码，重要账号开启两步验证。</p>
<h2>6. 合理预期，遵守当地法律法规</h2>
<p>免费节点带宽有限、稳定性不保证，适合临时查资料、学习测试；请遵守所在地区法律法规，不要用于任何违法用途。</p>
<p>如果你已经了解并接受以上注意事项，可以回到<a href="/">今日免费节点</a>获取当天订阅，或阅读<a href="/guides/free-nodes-guide/">免费节点使用教程</a>。</p>
`,
    faq: [
      { q: '免费节点会盗取我的账号密码吗？', a: 'HTTPS 加密的网站内容节点无法看到，但为避免风险，使用免费节点时不要登录网银等敏感账户，重要账号开启两步验证。' },
      { q: '免费节点和付费机场比安全吗？', a: '付费机场通常有更明确的隐私政策和稳定线路，但并不绝对更安全；无论免费还是付费，都建议不要在代理环境下处理敏感账户。' },
    ],
  },
];

export const GUIDE_BY_SLUG = new Map(GUIDES.map((g) => [g.slug, g]));

export const STATIC_PAGES: Record<string, { title: string; description: string; h1: string; html: string }> = {
  about: {
    title: '关于我们 - 每日节点',
    description: '了解每日节点（meirijiedian.com）是谁、我们如何采集和统计免费节点数据、内容更新机制与联系方式。',
    h1: '关于每日节点',
    html: `
<p><strong>每日节点（meirijiedian.com）</strong>是一个面向中文用户的免费节点订阅信息站。我们每天汇总与整理公开的免费代理节点，发布当天的 Clash / Mihomo（YAML）与 V2ray / 小火箭（TXT）订阅文件，并对节点数量、协议分布、地区分布进行统计，帮助用户快速判断当天节点的整体情况。</p>
<h2>我们做什么</h2>
<ul>
<li><strong>每日更新订阅</strong>：每天固定时间更新当天的免费节点订阅，提供 txt 与 yaml 两种格式；</li>
<li><strong>数据化展示</strong>：统计当天节点总数、协议构成与地区来源，并保留历史快照；</li>
<li><strong>教程与排错</strong>：持续编写 Clash Verge Rev、V2rayN、v2rayNG、小火箭等客户端的安装、导入与故障排查教程。</li>
</ul>
<h2>内容来源与编辑原则</h2>
<p>节点数据来自公开分享的免费节点源，经过程序自动解析与去重统计；教程内容由编辑团队结合实际使用经验编写并定期复核更新。我们不会在教程中推荐来源不明的软件，也不会要求用户提供任何账号密码。</p>
<h2>免责声明</h2>
<p>本站提供的免费节点仅用于学习、研究与网络连通性测试，不保证可用性、速度与稳定性。请勿将本站资源用于任何违反所在地区法律法规的行为，使用者需自行承担相应责任。</p>
<h2>联系我们</h2>
<p>如有内容纠错、合作或侵权投诉，欢迎发送邮件至 <a href="mailto:contact@meirijiedian.com">contact@meirijiedian.com</a>，我们会在 3 个工作日内处理。</p>
`,
  },
  privacy: {
    title: '隐私政策 - 每日节点',
    description: '每日节点的隐私政策：我们收集哪些数据、如何使用 Cookie 与统计、第三方服务说明以及你的权利。',
    h1: '隐私政策',
    html: `
<p>本隐私政策说明每日节点（meirijiedian.com，以下简称「本站」）在你访问时如何处理相关信息。我们尽量少收集数据，并保持透明。</p>
<h2>我们收集的信息</h2>
<ul>
<li><strong>访问日志</strong>：为保障站点安全与稳定，CDN 与服务器会记录常规请求信息（IP、User-Agent、访问时间、请求路径），仅用于安全防护与故障排查；</li>
<li><strong>匿名访问统计</strong>：我们使用不依赖 Cookie 的聚合访问统计，用于了解页面访问量，不会用于识别个人身份；</li>
<li><strong>你主动提供的信息</strong>：当你通过邮件联系我们时，我们会收到你的邮箱地址与邮件内容，仅用于回复你的问题。</li>
</ul>
<h2>Cookie 与本地存储</h2>
<p>本站页面不使用第三方广告 Cookie。为提升体验，页面可能在你的浏览器本地存储极少量偏好设置（如主题），不包含个人身份信息。</p>
<h2>第三方服务</h2>
<p>本站托管于 Cloudflare，访问过程中 Cloudflare 可能按其隐私政策处理必要的技术与安全数据；教程中链接到的第三方网站（如 GitHub、App Store）有其独立的隐私政策，本站不对其内容负责。</p>
<h2>数据共享与保留</h2>
<p>我们不会出售、出租或向无关第三方共享你的个人信息。访问日志按服务商默认周期保留，邮件往来在问题处理完成后合理期限内删除。</p>
<h2>你的权利</h2>
<p>你可以通过 <a href="mailto:contact@meirijiedian.com">contact@meirijiedian.com</a> 联系我们，查询、更正或删除你主动提供的个人信息。</p>
<p>本政策可能随服务调整而更新，更新后将在本页面发布。</p>
`,
  },
  contact: {
    title: '联系我们 - 每日节点',
    description: '联系每日节点团队：内容纠错、侵权投诉、合作与反馈渠道。',
    h1: '联系我们',
    html: `
<p>欢迎通过以下方式联系每日节点（meirijiedian.com）团队：</p>
<ul>
<li><strong>电子邮箱</strong>：<a href="mailto:contact@meirijiedian.com">contact@meirijiedian.com</a></li>
<li><strong>处理时效</strong>：一般问题 1–3 个工作日内回复</li>
</ul>
<h2>常见事项</h2>
<h3>节点失效 / 订阅更新</h3>
<p>免费节点时效较短，本站每天都会更新。如果当天节点质量不佳，请等待次日更新或尝试不同订阅格式，无需单独邮件反馈。</p>
<h3>内容纠错</h3>
<p>发现教程内容有误或客户端下载链接失效，欢迎邮件告知页面地址与问题描述，我们会尽快核实修正。</p>
<h3>侵权投诉</h3>
<p>如认为本站内容侵犯了你的合法权益，请邮件说明具体页面、权利证明与联系方式，我们会依法及时处理。</p>
`,
  },
};
