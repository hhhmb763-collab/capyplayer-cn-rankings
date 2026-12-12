# 国内平台影视排行榜（CapyPlayer 组件）

文件：`cn-streaming-rankings.js`

## 模块

每个平台的每个类型是独立模块，标题形如「豆瓣热门榜-热门电影」「腾讯视频热播榜-电视剧」，在首页添加时直接按标题选分类。

| 模块 | 类型 | 排序 |
| --- | --- | --- |
| 全平台热播聚合榜 | 电视剧 / 电影 / 综艺 / 动漫 / 纪录片 | 五大平台同类型榜交错合并、去重标注同上平台 |
| 腾讯视频热播榜 | 电视剧 / 电影 / 综艺 / 动漫 / 纪录片 / 少儿 / 短剧 | 频道「最热」 |
| 爱奇艺热播榜 | 电视剧 / 电影 / 综艺 / 动漫 / 纪录片 / 少儿 / 短剧·漫剧 | 热门 / 最新更新 |
| 优酷热度榜 | 电视剧 / 电影 / 综艺 / 动漫 / 纪录片 / 少儿 / 人文 | 热度最高 / 最多播放 / 最新上线 / 最好评 |
| 芒果TV热播榜 | 电视剧 / 综艺 / 电影 / 动漫 / 纪录片 / 少儿 | 最热 / 最新 / 知乎高分 |
| 哔哩哔哩排行榜 | 番剧 / 国创 / 电影 / 电视剧 / 综艺 / 纪录片 | 官方三日榜 / 周榜 |
| 豆瓣热门榜 | 电影热门·高分·华语 / 电视剧热门·国产·美·韩·日 / 综艺 / 动漫 / 纪录片 | 热门推荐 / 最新 / 评分最高 |

## 行为说明

- 数据来自各平台公开接口，免登录；榜单缓存 3 小时。
- 条目默认匹配 TMDB（组件全局参数里可关）：匹配成功用 TMDB 海报、点击进 TMDB 详情，可配合资源聚合组件找播放源；匹配结果本地缓存。TMDB 搜索与海报默认走自建反代加速（全局参数 `tmdbBaseUrl` / `tmdbImgBase` 可改、留空走 App 内置），反代失败自动回退。
- 豆瓣条目未匹配 TMDB 时以 `type: "douban"` + 豆瓣 ID 返回。
- 本组件只做榜单展示，不提供各平台播放直链。
- 优酷电影 / 纪录片 / 少儿官方热度榜返回条目较少，已合并「最多播放」补齐；优酷与全平台聚合只有第 1 页。

## 安装

在 CapyPlayer「组件」页点 `+`，粘贴下面任意一条链接，预览后安装：

- 加速源（推荐，实时同步）：https://gh-proxy.com/https://raw.githubusercontent.com/hhhmb763-collab/capyplayer-cn-rankings/main/cn-streaming-rankings.js
- 加速源（jsDelivr，更新有缓存延迟）：https://cdn.jsdelivr.net/gh/hhhmb763-collab/capyplayer-cn-rankings@main/cn-streaming-rankings.js
- GitHub 原始链接：https://raw.githubusercontent.com/hhhmb763-collab/capyplayer-cn-rankings/main/cn-streaming-rankings.js
