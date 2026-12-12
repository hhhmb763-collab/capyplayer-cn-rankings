// CapyPlayer 组件：国内流媒体平台影视排行榜
// 平台：腾讯视频 / 爱奇艺 / 优酷 / 芒果TV / 哔哩哔哩 / 豆瓣，另有全平台聚合榜。
// 数据来自各平台公开的热播/热度排序接口（免登录），条目会尝试匹配 TMDB，
// 匹配成功后点击进入 TMDB 详情（可配合资源聚合组件找播放源），
// 未匹配的条目保留平台海报与简介，点击由 loadDetail 还原列表信息展示详情。
// 说明：本组件只做榜单展示，不提供任何平台的播放直链。

var WidgetMetadata = {
  id: "cn.streaming.rankings",
  title: "国内平台影视排行榜",
  description: "腾讯视频、爱奇艺、优酷、芒果TV、哔哩哔哩、豆瓣各类型热播榜，含全平台聚合榜",
  author: "奶龙",
  version: "1.2.0",
  globalParams: [
    {
      name: "tmdbMatch",
      label: "匹配 TMDB 海报与详情",
      description: "关闭后只显示平台原始海报，加载更快",
      type: "boolean",
      defaultValue: true
    },
    {
      name: "tmdbBaseUrl",
      label: "TMDB 加速地址",
      description: "留空走 App 内置 TMDB；填反代地址可加速匹配，失败自动回退",
      type: "string",
      defaultValue: "https://tmdb.700370.xyz/3"
    },
    {
      name: "tmdbImgBase",
      label: "TMDB 图片加速地址",
      description: "留空走 image.tmdb.org 原图域名",
      type: "string",
      defaultValue: "https://tmdb-img.700370.xyz/t/p"
    }
  ],
  modules: [
    {
      "id": "all_platform_tv",
      "title": "全平台热播聚合榜-电视剧",
      "description": "五大平台同类型榜单交错合并，去重后按名次排列（电视剧）",
      "type": "media_list",
      "functionName": "getAllPlatformRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "tv"
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "all_platform_movie",
      "title": "全平台热播聚合榜-电影",
      "description": "五大平台同类型榜单交错合并，去重后按名次排列（电影）",
      "type": "media_list",
      "functionName": "getAllPlatformRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "movie"
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "all_platform_variety",
      "title": "全平台热播聚合榜-综艺",
      "description": "五大平台同类型榜单交错合并，去重后按名次排列（综艺）",
      "type": "media_list",
      "functionName": "getAllPlatformRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "variety"
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "all_platform_anime",
      "title": "全平台热播聚合榜-动漫",
      "description": "五大平台同类型榜单交错合并，去重后按名次排列（动漫）",
      "type": "media_list",
      "functionName": "getAllPlatformRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "anime"
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "all_platform_documentary",
      "title": "全平台热播聚合榜-纪录片",
      "description": "五大平台同类型榜单交错合并，去重后按名次排列（纪录片）",
      "type": "media_list",
      "functionName": "getAllPlatformRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "documentary"
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "tencent_tv",
      "title": "腾讯视频热播榜-电视剧",
      "description": "腾讯视频各频道「最热」排序（电视剧）",
      "type": "media_list",
      "functionName": "getTencentRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "tv"
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "tencent_movie",
      "title": "腾讯视频热播榜-电影",
      "description": "腾讯视频各频道「最热」排序（电影）",
      "type": "media_list",
      "functionName": "getTencentRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "movie"
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "tencent_variety",
      "title": "腾讯视频热播榜-综艺",
      "description": "腾讯视频各频道「最热」排序（综艺）",
      "type": "media_list",
      "functionName": "getTencentRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "variety"
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "tencent_anime",
      "title": "腾讯视频热播榜-动漫",
      "description": "腾讯视频各频道「最热」排序（动漫）",
      "type": "media_list",
      "functionName": "getTencentRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "anime"
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "tencent_documentary",
      "title": "腾讯视频热播榜-纪录片",
      "description": "腾讯视频各频道「最热」排序（纪录片）",
      "type": "media_list",
      "functionName": "getTencentRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "documentary"
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "tencent_kids",
      "title": "腾讯视频热播榜-少儿",
      "description": "腾讯视频各频道「最热」排序（少儿）",
      "type": "media_list",
      "functionName": "getTencentRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "kids"
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "tencent_short",
      "title": "腾讯视频热播榜-短剧",
      "description": "腾讯视频各频道「最热」排序（短剧）",
      "type": "media_list",
      "functionName": "getTencentRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "short"
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "iqiyi_tv",
      "title": "爱奇艺热播榜-电视剧",
      "description": "爱奇艺各频道热门排序（电视剧）",
      "type": "media_list",
      "functionName": "getIqiyiRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "tv"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "热门",
              "value": "hot"
            },
            {
              "title": "最新更新",
              "value": "new"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "iqiyi_movie",
      "title": "爱奇艺热播榜-电影",
      "description": "爱奇艺各频道热门排序（电影）",
      "type": "media_list",
      "functionName": "getIqiyiRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "movie"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "热门",
              "value": "hot"
            },
            {
              "title": "最新更新",
              "value": "new"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "iqiyi_variety",
      "title": "爱奇艺热播榜-综艺",
      "description": "爱奇艺各频道热门排序（综艺）",
      "type": "media_list",
      "functionName": "getIqiyiRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "variety"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "热门",
              "value": "hot"
            },
            {
              "title": "最新更新",
              "value": "new"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "iqiyi_anime",
      "title": "爱奇艺热播榜-动漫",
      "description": "爱奇艺各频道热门排序（动漫）",
      "type": "media_list",
      "functionName": "getIqiyiRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "anime"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "热门",
              "value": "hot"
            },
            {
              "title": "最新更新",
              "value": "new"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "iqiyi_documentary",
      "title": "爱奇艺热播榜-纪录片",
      "description": "爱奇艺各频道热门排序（纪录片）",
      "type": "media_list",
      "functionName": "getIqiyiRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "documentary"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "热门",
              "value": "hot"
            },
            {
              "title": "最新更新",
              "value": "new"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "iqiyi_kids",
      "title": "爱奇艺热播榜-少儿",
      "description": "爱奇艺各频道热门排序（少儿）",
      "type": "media_list",
      "functionName": "getIqiyiRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "kids"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "热门",
              "value": "hot"
            },
            {
              "title": "最新更新",
              "value": "new"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "iqiyi_short",
      "title": "爱奇艺热播榜-短剧·漫剧",
      "description": "爱奇艺各频道热门排序（短剧·漫剧）",
      "type": "media_list",
      "functionName": "getIqiyiRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "short"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "热门",
              "value": "hot"
            },
            {
              "title": "最新更新",
              "value": "new"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "youku_tv",
      "title": "优酷热度榜-电视剧",
      "description": "优酷片库热度排序（带官方 TOP 名次标记）（电视剧）",
      "type": "media_list",
      "functionName": "getYoukuRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "tv"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多播放",
              "value": "play"
            },
            {
              "title": "最新上线",
              "value": "new"
            },
            {
              "title": "最好评",
              "value": "score"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "youku_movie",
      "title": "优酷热度榜-电影",
      "description": "优酷片库热度排序（带官方 TOP 名次标记）（电影）",
      "type": "media_list",
      "functionName": "getYoukuRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "movie"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多播放",
              "value": "play"
            },
            {
              "title": "最新上线",
              "value": "new"
            },
            {
              "title": "最好评",
              "value": "score"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "youku_variety",
      "title": "优酷热度榜-综艺",
      "description": "优酷片库热度排序（带官方 TOP 名次标记）（综艺）",
      "type": "media_list",
      "functionName": "getYoukuRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "variety"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多播放",
              "value": "play"
            },
            {
              "title": "最新上线",
              "value": "new"
            },
            {
              "title": "最好评",
              "value": "score"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "youku_anime",
      "title": "优酷热度榜-动漫",
      "description": "优酷片库热度排序（带官方 TOP 名次标记）（动漫）",
      "type": "media_list",
      "functionName": "getYoukuRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "anime"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多播放",
              "value": "play"
            },
            {
              "title": "最新上线",
              "value": "new"
            },
            {
              "title": "最好评",
              "value": "score"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "youku_documentary",
      "title": "优酷热度榜-纪录片",
      "description": "优酷片库热度排序（带官方 TOP 名次标记）（纪录片）",
      "type": "media_list",
      "functionName": "getYoukuRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "documentary"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多播放",
              "value": "play"
            },
            {
              "title": "最新上线",
              "value": "new"
            },
            {
              "title": "最好评",
              "value": "score"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "youku_kids",
      "title": "优酷热度榜-少儿",
      "description": "优酷片库热度排序（带官方 TOP 名次标记）（少儿）",
      "type": "media_list",
      "functionName": "getYoukuRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "kids"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多播放",
              "value": "play"
            },
            {
              "title": "最新上线",
              "value": "new"
            },
            {
              "title": "最好评",
              "value": "score"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "youku_culture",
      "title": "优酷热度榜-人文",
      "description": "优酷片库热度排序（带官方 TOP 名次标记）（人文）",
      "type": "media_list",
      "functionName": "getYoukuRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 60,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "culture"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "热度最高",
              "value": "hot"
            },
            {
              "title": "最多播放",
              "value": "play"
            },
            {
              "title": "最新上线",
              "value": "new"
            },
            {
              "title": "最好评",
              "value": "score"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "mango_tv",
      "title": "芒果TV热播榜-电视剧",
      "description": "芒果TV片库「最热」排序（电视剧）",
      "type": "media_list",
      "functionName": "getMangoRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "tv"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "最热",
              "value": "hot"
            },
            {
              "title": "最新",
              "value": "new"
            },
            {
              "title": "知乎高分",
              "value": "score"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "mango_variety",
      "title": "芒果TV热播榜-综艺",
      "description": "芒果TV片库「最热」排序（综艺）",
      "type": "media_list",
      "functionName": "getMangoRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "variety"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "最热",
              "value": "hot"
            },
            {
              "title": "最新",
              "value": "new"
            },
            {
              "title": "知乎高分",
              "value": "score"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "mango_movie",
      "title": "芒果TV热播榜-电影",
      "description": "芒果TV片库「最热」排序（电影）",
      "type": "media_list",
      "functionName": "getMangoRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "movie"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "最热",
              "value": "hot"
            },
            {
              "title": "最新",
              "value": "new"
            },
            {
              "title": "知乎高分",
              "value": "score"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "mango_anime",
      "title": "芒果TV热播榜-动漫",
      "description": "芒果TV片库「最热」排序（动漫）",
      "type": "media_list",
      "functionName": "getMangoRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "anime"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "最热",
              "value": "hot"
            },
            {
              "title": "最新",
              "value": "new"
            },
            {
              "title": "知乎高分",
              "value": "score"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "mango_documentary",
      "title": "芒果TV热播榜-纪录片",
      "description": "芒果TV片库「最热」排序（纪录片）",
      "type": "media_list",
      "functionName": "getMangoRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "documentary"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "最热",
              "value": "hot"
            },
            {
              "title": "最新",
              "value": "new"
            },
            {
              "title": "知乎高分",
              "value": "score"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "mango_kids",
      "title": "芒果TV热播榜-少儿",
      "description": "芒果TV片库「最热」排序（少儿）",
      "type": "media_list",
      "functionName": "getMangoRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "kids"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "hot",
          "enumOptions": [
            {
              "title": "最热",
              "value": "hot"
            },
            {
              "title": "最新",
              "value": "new"
            },
            {
              "title": "知乎高分",
              "value": "score"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "bilibili_bangumi",
      "title": "哔哩哔哩排行榜-番剧",
      "description": "B站官方 PGC 排行榜（三日榜 / 周榜）（番剧）",
      "type": "media_list",
      "functionName": "getBilibiliRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "bangumi"
        },
        {
          "name": "period",
          "label": "周期",
          "type": "enum",
          "defaultValue": "3",
          "enumOptions": [
            {
              "title": "三日榜",
              "value": "3"
            },
            {
              "title": "周榜",
              "value": "7"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "bilibili_guochuang",
      "title": "哔哩哔哩排行榜-国创",
      "description": "B站官方 PGC 排行榜（三日榜 / 周榜）（国创）",
      "type": "media_list",
      "functionName": "getBilibiliRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "guochuang"
        },
        {
          "name": "period",
          "label": "周期",
          "type": "enum",
          "defaultValue": "3",
          "enumOptions": [
            {
              "title": "三日榜",
              "value": "3"
            },
            {
              "title": "周榜",
              "value": "7"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "bilibili_movie",
      "title": "哔哩哔哩排行榜-电影",
      "description": "B站官方 PGC 排行榜（三日榜 / 周榜）（电影）",
      "type": "media_list",
      "functionName": "getBilibiliRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "movie"
        },
        {
          "name": "period",
          "label": "周期",
          "type": "enum",
          "defaultValue": "3",
          "enumOptions": [
            {
              "title": "三日榜",
              "value": "3"
            },
            {
              "title": "周榜",
              "value": "7"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "bilibili_tv",
      "title": "哔哩哔哩排行榜-电视剧",
      "description": "B站官方 PGC 排行榜（三日榜 / 周榜）（电视剧）",
      "type": "media_list",
      "functionName": "getBilibiliRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "tv"
        },
        {
          "name": "period",
          "label": "周期",
          "type": "enum",
          "defaultValue": "3",
          "enumOptions": [
            {
              "title": "三日榜",
              "value": "3"
            },
            {
              "title": "周榜",
              "value": "7"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "bilibili_variety",
      "title": "哔哩哔哩排行榜-综艺",
      "description": "B站官方 PGC 排行榜（三日榜 / 周榜）（综艺）",
      "type": "media_list",
      "functionName": "getBilibiliRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "variety"
        },
        {
          "name": "period",
          "label": "周期",
          "type": "enum",
          "defaultValue": "3",
          "enumOptions": [
            {
              "title": "三日榜",
              "value": "3"
            },
            {
              "title": "周榜",
              "value": "7"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "bilibili_documentary",
      "title": "哔哩哔哩排行榜-纪录片",
      "description": "B站官方 PGC 排行榜（三日榜 / 周榜）（纪录片）",
      "type": "media_list",
      "functionName": "getBilibiliRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "documentary"
        },
        {
          "name": "period",
          "label": "周期",
          "type": "enum",
          "defaultValue": "3",
          "enumOptions": [
            {
              "title": "三日榜",
              "value": "3"
            },
            {
              "title": "周榜",
              "value": "7"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "douban_movie_hot",
      "title": "豆瓣热门榜-热门电影",
      "description": "豆瓣电影/电视剧热门、综艺、动漫、纪录片等榜单（带豆瓣评分）（热门电影）",
      "type": "media_list",
      "functionName": "getDoubanRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "movie_hot"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "recommend",
          "enumOptions": [
            {
              "title": "热门推荐",
              "value": "recommend"
            },
            {
              "title": "最新",
              "value": "time"
            },
            {
              "title": "评分最高",
              "value": "rank"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "douban_movie_top",
      "title": "豆瓣热门榜-豆瓣高分",
      "description": "豆瓣电影/电视剧热门、综艺、动漫、纪录片等榜单（带豆瓣评分）（豆瓣高分）",
      "type": "media_list",
      "functionName": "getDoubanRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "movie_top"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "recommend",
          "enumOptions": [
            {
              "title": "热门推荐",
              "value": "recommend"
            },
            {
              "title": "最新",
              "value": "time"
            },
            {
              "title": "评分最高",
              "value": "rank"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "douban_movie_cn",
      "title": "豆瓣热门榜-华语电影",
      "description": "豆瓣电影/电视剧热门、综艺、动漫、纪录片等榜单（带豆瓣评分）（华语电影）",
      "type": "media_list",
      "functionName": "getDoubanRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "movie_cn"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "recommend",
          "enumOptions": [
            {
              "title": "热门推荐",
              "value": "recommend"
            },
            {
              "title": "最新",
              "value": "time"
            },
            {
              "title": "评分最高",
              "value": "rank"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "douban_tv_hot",
      "title": "豆瓣热门榜-热门电视剧",
      "description": "豆瓣电影/电视剧热门、综艺、动漫、纪录片等榜单（带豆瓣评分）（热门电视剧）",
      "type": "media_list",
      "functionName": "getDoubanRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "tv_hot"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "recommend",
          "enumOptions": [
            {
              "title": "热门推荐",
              "value": "recommend"
            },
            {
              "title": "最新",
              "value": "time"
            },
            {
              "title": "评分最高",
              "value": "rank"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "douban_tv_cn",
      "title": "豆瓣热门榜-国产剧",
      "description": "豆瓣电影/电视剧热门、综艺、动漫、纪录片等榜单（带豆瓣评分）（国产剧）",
      "type": "media_list",
      "functionName": "getDoubanRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "tv_cn"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "recommend",
          "enumOptions": [
            {
              "title": "热门推荐",
              "value": "recommend"
            },
            {
              "title": "最新",
              "value": "time"
            },
            {
              "title": "评分最高",
              "value": "rank"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "douban_tv_us",
      "title": "豆瓣热门榜-美剧",
      "description": "豆瓣电影/电视剧热门、综艺、动漫、纪录片等榜单（带豆瓣评分）（美剧）",
      "type": "media_list",
      "functionName": "getDoubanRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "tv_us"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "recommend",
          "enumOptions": [
            {
              "title": "热门推荐",
              "value": "recommend"
            },
            {
              "title": "最新",
              "value": "time"
            },
            {
              "title": "评分最高",
              "value": "rank"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "douban_tv_kr",
      "title": "豆瓣热门榜-韩剧",
      "description": "豆瓣电影/电视剧热门、综艺、动漫、纪录片等榜单（带豆瓣评分）（韩剧）",
      "type": "media_list",
      "functionName": "getDoubanRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "tv_kr"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "recommend",
          "enumOptions": [
            {
              "title": "热门推荐",
              "value": "recommend"
            },
            {
              "title": "最新",
              "value": "time"
            },
            {
              "title": "评分最高",
              "value": "rank"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "douban_tv_jp",
      "title": "豆瓣热门榜-日剧",
      "description": "豆瓣电影/电视剧热门、综艺、动漫、纪录片等榜单（带豆瓣评分）（日剧）",
      "type": "media_list",
      "functionName": "getDoubanRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "tv_jp"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "recommend",
          "enumOptions": [
            {
              "title": "热门推荐",
              "value": "recommend"
            },
            {
              "title": "最新",
              "value": "time"
            },
            {
              "title": "评分最高",
              "value": "rank"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "douban_variety",
      "title": "豆瓣热门榜-综艺",
      "description": "豆瓣电影/电视剧热门、综艺、动漫、纪录片等榜单（带豆瓣评分）（综艺）",
      "type": "media_list",
      "functionName": "getDoubanRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "variety"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "recommend",
          "enumOptions": [
            {
              "title": "热门推荐",
              "value": "recommend"
            },
            {
              "title": "最新",
              "value": "time"
            },
            {
              "title": "评分最高",
              "value": "rank"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "douban_anime",
      "title": "豆瓣热门榜-日本动画",
      "description": "豆瓣电影/电视剧热门、综艺、动漫、纪录片等榜单（带豆瓣评分）（日本动画）",
      "type": "media_list",
      "functionName": "getDoubanRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "anime"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "recommend",
          "enumOptions": [
            {
              "title": "热门推荐",
              "value": "recommend"
            },
            {
              "title": "最新",
              "value": "time"
            },
            {
              "title": "评分最高",
              "value": "rank"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    },
    {
      "id": "douban_documentary",
      "title": "豆瓣热门榜-纪录片",
      "description": "豆瓣电影/电视剧热门、综艺、动漫、纪录片等榜单（带豆瓣评分）（纪录片）",
      "type": "media_list",
      "functionName": "getDoubanRank",
      "cacheDuration": 10800,
      "timeoutSeconds": 45,
      "retryCount": 1,
      "params": [
        {
          "name": "category",
          "label": "类型",
          "type": "constant",
          "defaultValue": "documentary"
        },
        {
          "name": "sort",
          "label": "排序",
          "type": "enum",
          "defaultValue": "recommend",
          "enumOptions": [
            {
              "title": "热门推荐",
              "value": "recommend"
            },
            {
              "title": "最新",
              "value": "time"
            },
            {
              "title": "评分最高",
              "value": "rank"
            }
          ]
        },
        {
          "name": "page",
          "label": "页码",
          "type": "page"
        }
      ]
    }
  ]
};

// ---------------------------------------------------------------- 工具

var UA_PC =
"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";
var UA_MOBILE =
"Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1";

var CATEGORY_LABEL = {
  tv: "电视剧",
  movie: "电影",
  variety: "综艺",
  anime: "动漫",
  documentary: "纪录片",
  kids: "少儿",
  short: "短剧",
  culture: "人文",
  bangumi: "番剧",
  guochuang: "国创"
};

function ensureArray(v) {
  return Array.isArray(v)? v: [];
}

function safeJson(data) {
  if (typeof data === "string") {
    try {
      return JSON.parse(data);
    } catch (e) {
      return {};
    }
  }
  return data || {};
}

function str(v) {
  return v === null || v === undefined? "": String(v).trim();
}

function fixUrl(u) {
  var s = str(u);
  if (!s) return "";
  if (s.indexOf("//") === 0) return "https:" + s;
  if (s.indexOf("http://") === 0) return "https://" + s.slice(7);
  return s;
}

function cleanTitle(t) {
  return str(t)
  .replace(/·更新$/, "")
  .replace(/\s*第\d+集$/, "")
  .replace(/\s+/g, " ")
  .trim();
}

// 去掉季/期/版本后缀，得到更适合 TMDB 搜索的标题
function searchTitleOf(t) {
  var s = cleanTitle(t);
  s = s.replace(/\[[^\]]*\]/g, " ").replace(/\([^)]*\)/g, " ");
  s = s.replace(
    /\s*第[一二三四五六七八九十百\d]+[季期部章].*$/,
    ""
  );
  s = s.replace(/\s*(特别篇|特别版|TV版|普通话版|年番|全集|速看版)$/, "");
  s = s.replace(/\s+/g, " ").trim();
  return s || cleanTitle(t);
}

function normTitle(t) {
  return str(t)
  .toLowerCase()
  .replace(/[\s·・:：,，.。!！?？'"“”‘’\-—_~～/\\|()（）\[\]]/g, "");
}

function mediaTypeOf(category) {
  return category === "movie"? "movie": "tv";
}

function pageOf(params) {
  var p = parseInt(params && params.page, 10);
  return isNaN(p) || p < 1? 1: p;
}

async function httpGetJson(url, headers, params) {
  var resp = await Widget.http.get(url, {
      headers: headers || {},
      params: params || {},
      timeout: 25
    });
  if (!resp.ok) throw new Error("HTTP " + resp.status + " " + url);
  return safeJson(resp.data);
}

// 内部统一条目 -> 最终 MediaItem（含 TMDB 匹配）
// 把条目信息编码进 link，loadDetail 时还原为详情对象
// （部分版本 App 不接受 loadDetail 返回空数组）
function detailLinkOf(item, platformLink) {
  var payload = {
    id: item.id,
    title: item.title,
    mediaType: item.mediaType,
    posterUrl: item.posterUrl || "",
    backdropUrl: item.backdropUrl || "",
    description: item.description || "",
    rating: item.rating,
    year: item.year,
    releaseDate: item.releaseDate,
    link: platformLink || ""
  };
  var base = platformLink || "https://example.invalid/detail";
  var sep = base.indexOf("#") >= 0 ? "&" : "#";
  return base + sep + "capy=" + encodeURIComponent(JSON.stringify(payload));
}

async function finalize(items, params) {
  var seen = {};
  var list = [];
  items.forEach(function (it) {
      if (!it ||!it.title) return;
      var key = it.platform + ":" + (it.rawId || normTitle(it.title));
      if (seen[key]) return;
      seen[key] = true;
      list.push(it);
    });

  var doMatch =
  !params || params.tmdbMatch === undefined
  ? true
  : params.tmdbMatch!== false && params.tmdbMatch!== "false";
  if (doMatch && typeof Widget!== "undefined" && Widget.tmdb) {
    await matchTmdbBatch(list, params);
  }

  return list.map(function (it) {
      var head =
      "[" + it.platformLabel + "·" + (CATEGORY_LABEL[it.category] || it.category) + (it.rank ? " 第" + it.rank + "名" : "") + "] ";
      var descParts = [];
      if (it.extra) descParts.push(it.extra);
      if (it.description) descParts.push(it.description);
      var item = {
        id: it.platform + ":" + (it.rawId || normTitle(it.title)),
        title: it.title,
        mediaType: it.mediaType,
        posterUrl: (it.tmdb && it.tmdb.poster) || it.poster || "",
        backdropUrl: (it.tmdb && it.tmdb.backdrop) || it.backdrop || "",
        description: head + descParts.join("\n"),
        rating:
        it.tmdb && it.tmdb.rating
        ? it.tmdb.rating
        : typeof it.rating === "number" && it.rating > 0
        ? it.rating
        : null,
        year: it.year? String(it.year): null,
        releaseDate: it.releaseDate || null
      };
      if (it.tmdb && it.tmdb.id) {
        item.type = "tmdb";
        item.tmdbId = it.tmdb.id;
        if (!item.year && it.tmdb.year) item.year = String(it.tmdb.year);
        if (!item.releaseDate && it.tmdb.date) item.releaseDate = it.tmdb.date;
      } else if (it.doubanId) {
        item.type = "douban";
        item.id = String(it.doubanId);
        item.doubanId = String(it.doubanId);
        item.link = detailLinkOf(item, it.link || "");
      } else {
        item.type = "link";
        item.link = detailLinkOf(item, it.link || "");
      }
      return item;
    });
}

// ---------------------------------------------------------------- TMDB 匹配

function storageGet(key) {
  try {
    if (Widget.storage && Widget.storage.get) return Widget.storage.get(key, null);
  } catch (e) {}
  return null;
}

function storageSet(key, value) {
  try {
    if (Widget.storage && Widget.storage.set) Widget.storage.set(key, value);
  } catch (e) {}
}

async function matchTmdbBatch(list, params) {
  var batchSize = 5;
  for (var i = 0; i < list.length; i += batchSize) {
    var batch = list.slice(i, i + batchSize);
    await Promise.all(
      batch.map(function (it) {
          return matchTmdbOne(it, params).catch(function (e) {
              console.warn("tmdb match failed", it.title, e && e.message);
            });
        })
    );
  }
}

async function matchTmdbOne(it, params) {
  var query = searchTitleOf(it.title);
  if (!query) return;
  var cacheKey = "tmdb:v2:" + it.mediaType + ":" + normTitle(query);
  var cached = storageGet(cacheKey);
  if (cached) {
    try {
      var c = JSON.parse(cached);
      var age = Date.now() - (c.t || 0);
      var ttl = c.id? 30 * 86400000: 7 * 86400000;
      if (age < ttl) {
        if (c.id) it.tmdb = c;
        return;
      }
    } catch (e) {}
  }

  var found = await searchTmdb(it, query, true, params);
  if (!found && it.year) found = await searchTmdb(it, query, false, params);
  if (found) {
    found.t = Date.now();
    it.tmdb = found;
    storageSet(cacheKey, JSON.stringify(found));
  } else {
    storageSet(cacheKey, JSON.stringify({ t: Date.now()}));
  }
}

function imgBaseOf(params) {
  var base = params && params.tmdbImgBase ? str(params.tmdbImgBase) : "";
  if (!base) return "https://image.tmdb.org/t/p";
  return base.replace(/\/+$/, "");
}

async function searchTmdb(it, query, withYear, params) {
  var queryParams = { query: query, language: "zh-CN", page: 1};
  if (withYear && it.year) {
    if (it.mediaType === "movie") queryParams.year = it.year;
    else queryParams.first_air_date_year = it.year;
  }
  var path = it.mediaType === "movie" ? "/search/movie" : "/search/tv";
  var data = null;
  var baseUrl = params && params.tmdbBaseUrl ? str(params.tmdbBaseUrl) : "";
  if (baseUrl) {
    try {
      data = await Widget.tmdb.get(path, { params: queryParams, baseUrl: baseUrl });
      if (data && data.success === false) data = null;
    } catch (e) {
      console.warn("tmdb proxy failed, fallback", e && e.message);
      data = null;
    }
  }
  if (!data) {
    data = await Widget.tmdb.get(path, { params: queryParams });
  }
  var results = ensureArray(data && data.results);
  if (!results.length) return null;

  var target = normTitle(query);
  var targetFull = normTitle(it.title);
  var best = null;
  var bestScore = 0;
  results.slice(0, 10).forEach(function (r) {
      var names = [r.title, r.name, r.original_title, r.original_name]
      .filter(Boolean)
      .map(normTitle);
      var score = 0;
      names.forEach(function (n) {
          if (!n) return;
          if (n === target || n === targetFull) score = Math.max(score, 100);
          else if (n.indexOf(target) === 0 || target.indexOf(n) === 0)
          score = Math.max(score, 85);
          else if (n.indexOf(target) >= 0 || target.indexOf(n) >= 0)
          score = Math.max(score, 75);
        });
      if (!score) return;
      var date = r.release_date || r.first_air_date || "";
      var year = date? parseInt(date.slice(0, 4), 10): 0;
      if (it.year && year) {
        if (Math.abs(year - it.year) <= 1) score += 10;
        else score -= 30;
      }
      if (r.poster_path) score += 2;
      if (score > bestScore) {
        bestScore = score;
        best = {
          id: r.id,
          poster: r.poster_path
          ? imgBaseOf(params) + "/w500" + r.poster_path
          : "",
          backdrop: r.backdrop_path
          ? imgBaseOf(params) + "/w780" + r.backdrop_path
          : "",
          rating: typeof r.vote_average === "number"? r.vote_average: null,
          year: year || null,
          date: date || null
        };
      }
    });
  return bestScore >= 75? best: null;
}

// ---------------------------------------------------------------- 腾讯视频

var TENCENT_CHANNELS = {
  tv: "100113",
  movie: "100173",
  variety: "100109",
  anime: "100119",
  documentary: "100105",
  kids: "100150",
  short: "110755"
};

async function fetchTencent(category, page) {
  var channelId = TENCENT_CHANNELS[category] || TENCENT_CHANNELS.tv;
  var url =
  "https://pbaccess.video.qq.com/trpc.universal_backend_service.page_server_rpc.PageServer/GetPageData?video_appid=1000005&vplatform=2&vversion_name=8.9.10&new_mark_label_enabled=1";
  var context = null;
  var items = [];
  var targetPage = Math.min(page, 10);
  for (var p = 1; p <= targetPage; p++) {
    var body = {
      page_params: {
        channel_id: channelId,
        filter_params: "sort=75&attr=-1&itype=-1&ipay=-1&iarea=-1&iyear=-1",
        page_type: "channel_operation",
        page_id: "channel_list_second_page"
      }
    };
    if (context) body.page_context = context;
    var resp = await Widget.http.post(url, JSON.stringify(body), {
        headers: {
          "Content-Type": "application/json",
          Origin: "https://v.qq.com",
          Referer: "https://v.qq.com/",
          "User-Agent": UA_PC
        },
        timeout: 25
      });
    if (!resp.ok) throw new Error("腾讯视频 HTTP " + resp.status);
    var data = safeJson(resp.data);
    var nd = data.data || {};
    items = [];
    ensureArray(nd.module_list_datas).forEach(function (mod) {
        ensureArray(mod.module_datas).forEach(function (md) {
            var list =
            (md.item_data_lists && md.item_data_lists.item_datas) || [];
            ensureArray(list).forEach(function (entry) {
                var prm = entry.item_params || {};
                if (prm.cid && (prm.title || prm.mz_title)) items.push(prm);
              });
          });
      });
    if (!nd.has_next_page || p === targetPage) break;
    context = nd.next_page_context;
  }
  var rankBase = (targetPage - 1) * 21;
  return items.map(function (prm, idx) {
      var rating = null;
      try {
        var tag = JSON.parse(prm.uni_imgtag || "{}");
        var t4 = tag.tag_4 && tag.tag_4.text;
        if (t4 && /^\d+(\.\d+)?$/.test(t4)) rating = parseFloat(t4);
      } catch (e) {}
      var extraParts = [];
      if (prm.timelong) extraParts.push(prm.timelong);
      if (prm.main_genre) extraParts.push(prm.main_genre);
      if (prm.area_name) extraParts.push(prm.area_name);
      return {
        platform: "tencent",
        platformLabel: "腾讯视频",
        category: category,
        rank: rankBase + idx + 1,
        rawId: str(prm.cid),
        title: cleanTitle(prm.title || prm.mz_title),
        mediaType: mediaTypeOf(category),
        poster: fixUrl(prm.new_pic_vt),
        backdrop: fixUrl(prm.new_pic_hz),
        description: str(prm.second_title),
        extra: extraParts.join(" · "),
        rating: rating,
        year: /^\d{4}$/.test(str(prm.year))? parseInt(prm.year, 10): null,
        releaseDate: /^\d{4}-\d{2}-\d{2}$/.test(str(prm.publish_date))
        ? prm.publish_date
        : null,
        link: "https://v.qq.com/x/cover/" + prm.cid + ".html"
      };
    });
}

async function getTencentRank(params) {
  params = params || {};
  var category = params.category || "tv";
  var items = await fetchTencent(category, pageOf(params));
  return finalize(items, params);
}

// ---------------------------------------------------------------- 爱奇艺

var IQIYI_CHANNELS = {
  movie: 1,
  tv: 2,
  documentary: 3,
  anime: 4,
  variety: 6,
  kids: 15,
  short: 37
};

async function fetchIqiyi(category, page, sort) {
  var channelId = IQIYI_CHANNELS[category] || IQIYI_CHANNELS.tv;
  var data = await httpGetJson(
    "https://pub.m.iqiyi.com/h5/main/recVideos/lib/",
    { Referer: "https://m.iqiyi.com/", "User-Agent": UA_MOBILE},
    {
      page_id: page,
      mode: sort === "new"? 4: 11,
      channel_id: channelId,
      ret_num: 30,
      pos: 1,
      type: "list",
      post: "list",
      from: "mobile_videolib",
      is_unified_interface: 1,
      version: "1.0.1",
      play_platform: "H5_QIYI"
    }
  );
  var videos = ensureArray(data.data && data.data.videos);
  var rankBase = (page - 1) * 30;
  return videos.map(function (v, idx) {
      var title = cleanTitle(v.albumName || v.shortTitle);
      var corner = str(v.lowerRightCorner);
      var rating = /^\d+(\.\d+)?$/.test(corner)? parseFloat(corner): null;
      var extraParts = [];
      if (corner &&!rating) extraParts.push(corner);
      if (v.exclusive) extraParts.push("爱奇艺独播");
      if (v.payMark) extraParts.push("VIP");
      var period = str(v.period);
      return {
        platform: "iqiyi",
        platformLabel: "爱奇艺",
        category: category,
        rank: rankBase + idx + 1,
        rawId: str(v.albumId || v.qipuId || v.id),
        title: title,
        mediaType: mediaTypeOf(category),
        poster: fixUrl(v.albumImageUrl || v.qualityImageUrl || v.imageUrl),
        backdrop: fixUrl(v.qualityImageUrl || v.imageUrl),
        description: str(v.desc || (v.kvs && v.kvs.featureSubTitle)),
        extra: extraParts.join(" · "),
        rating: rating,
        year:
        category === "movie" && /^\d{4}/.test(period)
        ? parseInt(period.slice(0, 4), 10)
        : null,
        link: fixUrl((v.kvs && v.kvs.featurePageUrl) || v.pageUrl)
      };
    });
}

async function getIqiyiRank(params) {
  params = params || {};
  var items = await fetchIqiyi(
    params.category || "tv",
    pageOf(params),
    params.sort || "hot"
  );
  return finalize(items, params);
}

// ---------------------------------------------------------------- 优酷

var YOUKU_CATEGORIES = {
  tv: "电视剧",
  movie: "电影",
  variety: "综艺",
  anime: "动漫",
  documentary: "纪录片",
  kids: "少儿",
  culture: "文化"
};
var YOUKU_SORTS = { hot: "7", play: "2", new: "1", score: "3"};
var YOUKU_APP = "24679788";
var YOUKU_API = "mtop.youku.columbus.home.query";
var youkuToken = { tk: "", ck: ""};

function md5(input) {
  // 标准 MD5 实现（优酷 mtop 签名需要）
  var S = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23,
    4, 11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15,
    21, 6, 10, 15, 21
  ];
  var K = [];
  for (var i = 0; i < 64; i++) {
    K.push(Math.floor(Math.abs(Math.sin(i + 1)) * 4294967296));
  }
  var bytes = unescape(encodeURIComponent(input));
  var len = bytes.length;
  var words = [];
  for (i = 0; i < len; i++) {
    words[i >> 2] = (words[i >> 2] || 0) | (bytes.charCodeAt(i) << ((i % 4) * 8));
  }
  words[len >> 2] = (words[len >> 2] || 0) | (0x80 << ((len % 4) * 8));
  var totalWords = (((len + 8) >> 6) + 1) * 16;
  words[totalWords - 2] = len * 8;
  var a0 = 0x67452301,
  b0 = 0xefcdab89,
  c0 = 0x98badcfe,
  d0 = 0x10325476;
  function rotl(x, c) {
    return (x << c) | (x >>> (32 - c));
  }
  for (var block = 0; block < totalWords; block += 16) {
    var a = a0,
    b = b0,
    c = c0,
    d = d0;
    for (i = 0; i < 64; i++) {
      var f, g;
      if (i < 16) {
        f = (b & c) | (~b & d);
        g = i;
      } else if (i < 32) {
        f = (d & b) | (~d & c);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        f = b ^ c ^ d;
        g = (3 * i + 5) % 16;
      } else {
        f = c ^ (b | ~d);
        g = (7 * i) % 16;
      }
      var tmp = d;
      d = c;
      c = b;
      var sum =
      (a + f + K[i] + (words[block + g] || 0)) % 4294967296;
      b = (b + rotl(sum, S[i])) % 4294967296;
      a = tmp;
    }
    a0 = (a0 + a) % 4294967296;
    b0 = (b0 + b) % 4294967296;
    c0 = (c0 + c) % 4294967296;
    d0 = (d0 + d) % 4294967296;
  }
  function hex(n) {
    var out = "";
    for (var j = 0; j < 4; j++) {
      var byte = (n >>> (j * 8)) & 0xff;
      out += (byte < 16? "0": "") + byte.toString(16);
    }
    return out;
  }
  return hex(a0) + hex(b0) + hex(c0) + hex(d0);
}

async function youkuRaw(dataStr) {
  var ts = String(Date.now());
  var sign = md5(youkuToken.tk + "&" + ts + "&" + YOUKU_APP + "&" + dataStr);
  var url =
  "https://acs.youku.com/h5/" +
  YOUKU_API +
  "/1.0/?jsv=2.6.1&appKey=" +
  YOUKU_APP +
  "&t=" +
  ts +
  "&sign=" +
  sign +
  "&api=" +
  YOUKU_API +
  "&v=1.0&dataType=json&type=originaljson&data=" +
  encodeURIComponent(dataStr);
  var resp = await Widget.http.get(url, {
      headers: {
        "User-Agent": UA_PC,
        Referer: "https://www.youku.com/ku/webtv",
        Cookie: youkuToken.ck
      },
      timeout: 25
    });
  var headers = resp.headers || {};
  var setCookie = headers["set-cookie"] || headers["Set-Cookie"] || "";
  var m = /_m_h5_tk=([^;,]+)/.exec(setCookie);
  if (m) {
    var enc = /_m_h5_tk_enc=([^;,]+)/.exec(setCookie);
    youkuToken.tk = m[1].split("_")[0];
    youkuToken.ck =
    "_m_h5_tk=" + m[1] + "; _m_h5_tk_enc=" + (enc? enc[1]: "");
    storageSet(
      "youku_token_v1",
      JSON.stringify({ tk: youkuToken.tk, ck: youkuToken.ck, t: Date.now()})
    );
  }
  if (!resp.ok) throw new Error("优酷 HTTP " + resp.status);
  return safeJson(resp.data);
}

async function youkuCall(categoryLabel, sortValue) {
  if (!youkuToken.tk) {
    var cached = storageGet("youku_token_v1");
    if (cached) {
      try {
        var c = JSON.parse(cached);
        if (c.tk && Date.now() - c.t < 12 * 3600000) {
          youkuToken.tk = c.tk;
          youkuToken.ck = c.ck;
        }
      } catch (e) {}
    }
  }
  var sysInfo = JSON.stringify({
      device: "pcweb",
      os: "pcweb",
      ver: "1.0.0.0",
      userAgent: UA_PC,
      guid: "1590141704165YXe",
      appPackageKey: "com.youku.pcweb",
      young: 0,
      brand: "",
      network: "",
      ouid: "",
      idfa: "",
      scale: "",
      operator: "",
      resolution: "",
      pid: "36370125020498",
      appkey: YOUKU_APP,
      childGender: 0,
      disableUserRec: "0"
    });
  var inner = {
    utdid: "FE1oI9Z/92QCAWeOjJcxfUHN",
    gray: "0",
    pageNo: 1,
    debug: 0,
    bizKey: "kuflix_pc_home",
    appPackageKey: "com.youku.pcweb",
    showNodeList: 1,
    reqSubNode: 1,
    nodeKey: "ALL",
    ip: "127.0.0.1",
    bizContext: JSON.stringify({
        filterParam: "type:" + categoryLabel + "|sort:" + sortValue,
        category: categoryLabel,
        optionRefresh: 1
      })
  };
  var payload = JSON.stringify({
      ms_codes: "2019061000",
      params: JSON.stringify(inner),
      system_info: sysInfo
    });
  if (!youkuToken.tk) {
    try {
      await youkuRaw(payload);
    } catch (e) {}
  }
  var body = await youkuRaw(payload);
  var ret = ensureArray(body.ret);
  if (ret.length && String(ret[0]).indexOf("TOKEN") >= 0) {
    body = await youkuRaw(payload);
  }
  return body;
}

function youkuCollect(node, out) {
  if (Array.isArray(node)) {
    node.forEach(function (n) {
        youkuCollect(n, out);
      });
    return;
  }
  if (!node || typeof node!== "object") return;
  var d = node.data;
  if (d && typeof d === "object" && d.title && (d.img || d.hImg)) {
    out.push(d);
  }
  Object.keys(node).forEach(function (k) {
      if (k === "action" || k === "trackShow" || k === "report") return;
      youkuCollect(node[k], out);
    });
}

async function fetchYouku(category, sort) {
  var label = YOUKU_CATEGORIES[category] || YOUKU_CATEGORIES.tv;
  // 热度榜部分类型（电影/纪录片/少儿）官方只返回少数条目，
  // 合并「最多播放」补齐，热度名次优先。
  var sortValues =
  sort === "hot" ||!sort
  ? [YOUKU_SORTS.hot, YOUKU_SORTS.play]
  : [YOUKU_SORTS[sort] || YOUKU_SORTS.hot];
  var seen = {};
  var items = [];
  for (var s = 0; s < sortValues.length; s++) {
    var body = await youkuCall(label, sortValues[s]);
    var nodes = [];
    youkuCollect(body, nodes);
    nodes.forEach(function (d) {
        var title = cleanTitle(d.title);
        var key = normTitle(title);
        if (!title || seen[key]) return;
        seen[key] = true;
        var tags = ensureArray(d.tags)
        .map(function (t) {
            return t && t.text? str(t.text.title): "";
          })
        .filter(Boolean);
        var reason =
        d.reason && d.reason.text? str(d.reason.text.title): "";
        var extraParts = [];
        if (reason) extraParts.push(reason);
        tags.forEach(function (t) {
            if (extraParts.indexOf(t) < 0) extraParts.push(t);
          });
        var videoId = d.preview && d.preview.videoId;
        items.push({
            platform: "youku",
            platformLabel: "优酷",
            category: category,
            rank: items.length + 1,
            rawId: str(videoId || key),
            title: title,
            mediaType: mediaTypeOf(category),
            poster: fixUrl(d.img || d.hImg),
            backdrop: fixUrl(d.hImg || d.img),
            description: str(d.desc),
            extra: extraParts.join(" · "),
            rating: null,
            year: null,
            link: videoId
            ? "https://v.youku.com/v_show/id_" + videoId + ".html"
            : "https://so.youku.com/search/q_" + encodeURIComponent(title)
          });
      });
    if (items.length >= 30) break;
  }
  return items.slice(0, 30);
}

async function getYoukuRank(params) {
  params = params || {};
  if (pageOf(params) > 1) return [];
  var items = await fetchYouku(params.category || "tv", params.sort || "hot");
  return finalize(items, params);
}

// ---------------------------------------------------------------- 芒果TV

var MANGO_CHANNELS = {
  variety: 1,
  tv: 2,
  movie: 3,
  kids: 10,
  anime: 50,
  documentary: 51
};
var MANGO_SORTS = { hot: "c2", new: "c1", score: "c4"};

async function fetchMango(category, page, sort) {
  var channelId = MANGO_CHANNELS[category] || MANGO_CHANNELS.tv;
  var data = await httpGetJson(
    "https://pianku.api.mgtv.com/rider/list/pcweb/v3",
    { Referer: "https://www.mgtv.com/", "User-Agent": UA_PC},
    {
      platform: "pcweb",
      channelId: channelId,
      pn: page,
      pc: 30,
      sort: MANGO_SORTS[sort] || "c2",
      kind: "a1",
      area: "a1",
      year: "all",
      chargeInfo: "a1"
    }
  );
  var docs = ensureArray(data.data && data.data.hitDocs);
  var rankBase = (page - 1) * 30;
  return docs.map(function (doc, idx) {
      var extraParts = [];
      if (doc.updateInfo) extraParts.push(str(doc.updateInfo));
      ensureArray(doc.kind).forEach(function (k) {
          if (k) extraParts.push(str(k));
        });
      if (doc.rightCorner && doc.rightCorner.text)
      extraParts.push(str(doc.rightCorner.text));
      var score = parseFloat(doc.zhihuScore);
      return {
        platform: "mango",
        platformLabel: "芒果TV",
        category: category,
        rank: rankBase + idx + 1,
        rawId: str(doc.clipId),
        title: cleanTitle(doc.title),
        mediaType: mediaTypeOf(category),
        poster: fixUrl(doc.imgV || doc.img),
        backdrop: fixUrl(doc.imgUrlH || doc.img),
        description: str(doc.story || doc.subtitle),
        extra: extraParts.join(" · "),
        rating: isNaN(score) || score <= 0? null: score,
        year: /^\d{4}$/.test(str(doc.year))? parseInt(doc.year, 10): null,
        link: doc.playPartId
        ? "https://www.mgtv.com/b/" + doc.clipId + "/" + doc.playPartId + ".html"
        : "https://www.mgtv.com/lib/" + channelId
      };
    });
}

async function getMangoRank(params) {
  params = params || {};
  var items = await fetchMango(
    params.category || "tv",
    pageOf(params),
    params.sort || "hot"
  );
  return finalize(items, params);
}

// ---------------------------------------------------------------- 哔哩哔哩

var BILI_SEASON_TYPES = {
  bangumi: 1,
  movie: 2,
  documentary: 3,
  guochuang: 4,
  tv: 5,
  variety: 7
};

async function fetchBilibili(category, page, period) {
  var seasonType = BILI_SEASON_TYPES[category] || 1;
  var api =
  seasonType === 1
  ? "https://api.bilibili.com/pgc/web/rank/list"
  : "https://api.bilibili.com/pgc/season/rank/web/list";
  var data = await httpGetJson(
    api,
    { Referer: "https://www.bilibili.com/", "User-Agent": UA_PC},
    { day: period === "7"? 7: 3, season_type: seasonType}
  );
  var list = ensureArray(
    (data.result && data.result.list) || (data.data && data.data.list)
  );
  var pageSize = 30;
  var start = (page - 1) * pageSize;
  return list.slice(start, start + pageSize).map(function (v, idx) {
      var rating = null;
      var rm = /([\d.]+)/.exec(str(v.rating));
      if (rm) rating = parseFloat(rm[1]);
      var extraParts = [];
      var update = (v.new_ep && v.new_ep.index_show) || v.desc;
      if (update) extraParts.push(str(update));
      if (v.badge) extraParts.push(str(v.badge));
      if (v.stat && v.stat.view) {
        var view = v.stat.view;
        extraParts.push(
          "播放 " +
          (view >= 100000000
            ? (view / 100000000).toFixed(1) + "亿"
            : view >= 10000
            ? (view / 10000).toFixed(1) + "万"
            : String(view))
        );
      }
      return {
        platform: "bilibili",
        platformLabel: "哔哩哔哩",
        category: category,
        rank: v.rank || start + idx + 1,
        rawId: str(v.season_id),
        title: cleanTitle(v.title),
        mediaType: mediaTypeOf(category === "bangumi" || category === "guochuang"? "anime": category),
        poster: fixUrl(v.cover),
        backdrop: fixUrl(v.ss_horizontal_cover || v.cover),
        description: "",
        extra: extraParts.join(" · "),
        rating: rating,
        year: null,
        link: fixUrl(v.url) ||
        "https://www.bilibili.com/bangumi/play/ss" + v.season_id
      };
    });
}

async function getBilibiliRank(params) {
  params = params || {};
  var items = await fetchBilibili(
    params.category || "bangumi",
    pageOf(params),
    params.period || "3"
  );
  return finalize(items, params);
}

// ---------------------------------------------------------------- 豆瓣
var DOUBAN_TAGS = {
  movie_hot: { type: "movie", tag: "热门", category: "movie"},
  movie_top: { type: "movie", tag: "豆瓣高分", category: "movie"},
  movie_cn: { type: "movie", tag: "华语", category: "movie"},
  tv_hot: { type: "tv", tag: "热门", category: "tv"},
  tv_cn: { type: "tv", tag: "国产剧", category: "tv"},
  tv_us: { type: "tv", tag: "美剧", category: "tv"},
  tv_kr: { type: "tv", tag: "韩剧", category: "tv"},
  tv_jp: { type: "tv", tag: "日剧", category: "tv"},
  variety: { type: "tv", tag: "综艺", category: "variety"},
  anime: { type: "tv", tag: "日本动画", category: "anime"},
  documentary: { type: "tv", tag: "纪录片", category: "documentary"}
};
async function fetchDouban(categoryKey, page, sort) {
  var conf = DOUBAN_TAGS[categoryKey] || DOUBAN_TAGS.movie_hot;
  var pageSize = 30;
  var data = await httpGetJson(
    "https://movie.douban.com/j/search_subjects",
    { Referer: "https://movie.douban.com/", "User-Agent": UA_PC},
    {
      type: conf.type,
      tag: conf.tag,
      sort: sort || "recommend",
      page_limit: pageSize,
      page_start: (page - 1) * pageSize
    }
  );
  var subjects = ensureArray(data.subjects);
  var rankBase = (page - 1) * pageSize;
  return subjects.map(function (v, idx) {
      var rating = parseFloat(v.rate);
      var extraParts = [];
      if (!isNaN(rating) && rating > 0) extraParts.push("豆瓣 " + rating.toFixed(1));
      if (v.episodes_info) extraParts.push(str(v.episodes_info));
      if (v.is_new) extraParts.push("新上榜");
      if (v.playable) extraParts.push("可播放");
      return {
        platform: "douban",
        platformLabel: "豆瓣",
        category: conf.category,
        rank: rankBase + idx + 1,
        rawId: str(v.id),
        doubanId: str(v.id),
        title: cleanTitle(v.title),
        mediaType: conf.type === "movie" ? "movie" : "tv",
        poster: fixUrl(v.cover),
        backdrop: "",
        description: "",
        extra: extraParts.join(" · "),
        rating: isNaN(rating) || rating <= 0 ? null : rating,
        year: null,
        link: fixUrl(v.url)
      };
    });
}
async function getDoubanRank(params) {
  params = params || {};
  var items = await fetchDouban(
    params.category || "movie_hot",
    pageOf(params),
    params.sort || "recommend"
  );
  return finalize(items, params);
}
// ---------------------------------------------------------------- 全平台聚合

async function getAllPlatformRank(params) {
  params = params || {};
  if (pageOf(params) > 1) return [];
  var category = params.category || "tv";
  var biliCategory = category === "anime"? "bangumi": category;
  var jobs = [
    fetchTencent(category, 1),
    fetchIqiyi(category, 1, "hot"),
    fetchYouku(category, "hot"),
    fetchMango(category, 1, "hot"),
    fetchBilibili(biliCategory, 1, "3")
  ];
  var results = await Promise.all(
    jobs.map(function (job) {
        return job.catch(function (e) {
            console.warn("aggregate platform failed", e && e.message);
            return [];
          });
      })
  );
  // 按名次交错：各平台第1名、第2名……同名作品合并并标注上榜平台
  var merged = [];
  var byTitle = {};
  var maxLen = 0;
  results.forEach(function (r) {
      maxLen = Math.max(maxLen, r.length);
    });
  for (var rank = 0; rank < maxLen && merged.length < 50; rank++) {
    for (var p = 0; p < results.length; p++) {
      var it = results[p][rank];
      if (!it) continue;
      var key = normTitle(searchTitleOf(it.title));
      if (byTitle[key]) {
        var kept = byTitle[key];
        if (kept.extra.indexOf(it.platformLabel) < 0) {
          kept.extra +=
          " · 同上" + it.platformLabel + "第" + it.rank + "名";
        }
        continue;
      }
      byTitle[key] = it;
      merged.push(it);
      if (merged.length >= 50) break;
    }
  }
  return finalize(merged.slice(0, 40), params);
}

// ---------------------------------------------------------------- 详情

// 榜单条目不提供播放直链：TMDB 条目走内置详情；
// 平台链接条目把列表信息还原为一个详情对象返回
// （返回空数组在部分版本 App 会报错：
//  "loadDetail list must contain at least one object entry"）。
async function loadDetail(link) {
  var raw = str(link);
  var marker = "capy=";
  var idx = raw.indexOf(marker);
  if (idx >= 0) {
    try {
      var payload = JSON.parse(decodeURIComponent(raw.slice(idx + marker.length)));
      if (payload && payload.title) {
        return [payload];
      }
    } catch (e) {
      console.error("loadDetail parse failed", e && e.message);
    }
  }
  return [
    {
      id: raw || "detail",
      title: "详情",
      mediaType: "tv",
      link: raw
    }
  ];
}
