var WidgetMetadata = {
  id: "ultimate_media_hub_mega",
  title: "TMDB",
  description: "TMDB + Trakt",
  author: "sax",
  site: "https://github.com/saxdyo/FWWidgets",
  version: "3.3.28",
  requiredVersion: "0.0.1",
  detailCacheDuration: 60,
  
  // 全局参数
  globalParams: [
    {
      name: "traktUser",
      title: " Trakt 用户名 (追剧日历)",
      type: "input",
      value: "",
      placeholder: "可选：如需 Trakt 追剧功能，请填写用户名"
    },
    {
      name: "traktClientId",
      title: " Trakt Client ID",
      type: "input",
      value: "",
      placeholder: "使用 Trakt 榜单/片单需填写自己的 Client ID"
    }
  ],
  
  modules: [
    // ==================== 原有TMDB模块 ====================
    
    // TMDB热门内容
    {
      title: "TMDB 热门内容",
      description: "今日热门、本周热门、热门电影",
      requiresWebView: false,
      functionName: "loadTmdbTrending",
      cacheDuration: 3600,
      params: [
        {
          name: "content_type",
          title: "内容类型",
          type: "enumeration",
          description: "选择要获取的内容类型",
          value: "today",
          enumOptions: [
            { title: "今日热门", value: "today" },
            { title: "本周热门", value: "week" },
          ]
        },
        {
          name: "media_type",
          title: "媒体类型",
          type: "enumeration",
          description: "选择媒体类型",
          value: "all",
          enumOptions: [
            { title: "全部", value: "all" },
            { title: "电影", value: "movie" },
            { title: "剧集", value: "tv" }
          ]
        },
        {
          name: "with_origin_country",
          title: "制作地区",
          type: "enumeration",
          description: "按制作地区筛选",
          value: "",
          enumOptions: [
            { title: "全部地区", value: "" },
            { title: "美国", value: "US" },
            { title: "中国", value: "CN" },
            { title: "香港", value: "HK" },
            { title: "台湾", value: "TW" },
            { title: "日本", value: "JP" },
            { title: "韩国", value: "KR" }
          ]
        },
        {
          name: "sort_by",
          title: "排序方式",
          type: "enumeration",
          description: "选择排序方式",
          value: "release_date",
          enumOptions: [
            { title: "热度排序", value: "popularity" },
            { title: "评分排序", value: "rating" },
            { title: "最新发布", value: "release_date" },
          ]
        },
        { name: "page", title: "页码", type: "page" },
        { name: "language", title: "语言", type: "language", value: "zh-CN" },
        {
          name: "use_preprocessed_data",
          title: "数据来源类型",
          type: "enumeration",
          description: "选择数据来源类型",
          value: "true",
          enumOptions: [
            { title: "预处理数据", value: "true" },
            { title: "正常TMDB API", value: "api" }
          ]
        }
      ]
    },

    // TMDB播出平台
    {
      title: "TMDB 播出平台",
      description: "按播出平台和内容类型筛选剧集内容",
      requiresWebView: false,
      functionName: "tmdbDiscoverByNetwork",
      cacheDuration: 3600,
      params: [
        {
          name: "with_networks",
          title: "播出平台",
          type: "enumeration",
          description: "选择一个平台以查看其剧集内容",
          value: "",
          belongTo: {
            paramName: "air_status",
            value: ["released","upcoming",""],
          },
          enumOptions: [
            { title: "全部", value: "" },
            { title: "Tencent", value: "2007" },
            { title: "iQiyi", value: "1330" },
            { title: "Youku", value: "1419" },
            { title: "Bilibili", value: "1605" },
            { title: "MGTV", value: "1631" },
            { title: "Netflix", value: "213" },
            { title: "Disney+", value: "2739" },
            { title: "HBO", value: "49" },
            { title: "HBO Max", value: "3186" },
            { title: "Apple TV+", value: "2552" },
            { title: "Hulu", value: "453" },
            { title: "Amazon Prime Video", value: "1024" },
            { title: "FOX", value: "19" },
            { title: "Paramount+", value: "4330" },
            { title: "TV Tokyo", value: "94" },
            { title: "BBC One", value: "332" },
            { title: "BBC Two", value: "295" },
            { title: "NBC", value: "6" },
            { title: "AMC+", value: "174" },
            { title: "We TV", value: "3732" },
            { title: "Viu TV", value: "2146" },
            { title: "TVB", value: "48" }
          ]
        },
        {
          name: "with_genres",
          title: "🎭内容类型",
          type: "enumeration",
          description: "选择要筛选的内容类型",
          value: "",
          belongTo: {
            paramName: "air_status",
            value: ["released","upcoming",""],
          },
          enumOptions: [
            { title: "全部类型", value: "" },
            { title: "犯罪", value: "80" },
            { title: "动画", value: "16" },
            { title: "喜剧", value: "35" },
            { title: "剧情", value: "18" },
            { title: "家庭", value: "10751" },
            { title: "悬疑", value: "9648" },
            { title: "真人秀", value: "10764" },
            { title: "脱口秀", value: "10767" },
            { title: "纪录片", value: "99" },
            { title: "动作与冒险", value: "10759" },
            { title: "科幻与奇幻", value: "10765" },
            { title: "战争与政治", value: "10768" }
          ]
        },
        {
          name: "air_status",
          title: "上映状态",
          type: "enumeration",
          description: "默认已上映",
          value: "released",
          enumOptions: [
            { title: "已上映", value: "released" },
            { title: "未上映", value: "upcoming" },
            { title: "全部", value: "" }
          ]
        },
        {
          name: "sort_by",
          title: "🔢 排序方式",
          type: "enumeration",
          description: "选择内容排序方式,默认上映时间↓",
          value: "first_air_date.desc",
          enumOptions: [
            { title: "上映时间↓", value: "first_air_date.desc" },
            { title: "最多投票", value: "vote_count.desc" },
            { title: "热门度↓", value: "popularity.desc" }
          ]
        },
        { name: "page", title: "页码", type: "page" },
        { name: "language", title: "语言", type: "language", value: "zh-CN" }
      ]
    },
    
    // TMDB出品公司
    {
      title: "TMDB 出品公司",
      description: "按出品公司筛选电影和剧集内容",
      requiresWebView: false,
      functionName: "loadTmdbByCompany",
      cacheDuration: 3600,
      params: [
        { 
          name: "with_companies",
          title: "出品公司",
          type: "enumeration",
          description: "选择一个出品公司查看其作品",
          value: "",
          enumOptions: [
            { title: "全部", value: "" },
            { title: "漫威影业 (Marvel Studios)", value: "420" },
            { title: "华特迪士尼 (Walt Disney Pictures)", value: "2" },
            { title: "华纳兄弟 (Warner Bros.)", value: "174" },
            { title: "索尼影业 (Sony Pictures)", value: "5" },
            { title: "环球影业 (Universal Pictures)", value: "33" },
            { title: "20世纪福克斯 (20th Century Fox)", value: "25" },
            { title: "派拉蒙影业 (Paramount Pictures)", value: "4" },
            { title: "狮门影业 (Lionsgate)", value: "1632" },
            { title: "新线影业 (New Line Cinema)", value: "12" },
            { title: "梦工厂 (DreamWorks)", value: "521" },
            { title: "米高梅 (Metro-Goldwyn-Mayer)", value: "8411" },
            { title: "Netflix", value: "11073" },
            { title: "Amazon Studios", value: "20580" },
            { title: "Apple Original Films", value: "151347" }
          ]
        },
        {
          name: "type",
          title: "内容类型",
          type: "enumeration",
          description: "选择要筛选的内容类型",
          value: "movie",
          enumOptions: [
            { title: "全部类型", value: "all" },
            { title: "电影", value: "movie" },
            { title: "剧集", value: "tv" }
          ]
        },
        {
          name: "with_genres",
          title: "题材类型",
          type: "enumeration",
          description: "选择要筛选的题材类型（可选）",
          value: "",
          enumOptions: [
            { title: "全部类型", value: "" },
            { title: "动作", value: "28" },
            { title: "冒险", value: "12" },
            { title: "动画", value: "16" },
            { title: "喜剧", value: "35" },
            { title: "犯罪", value: "80" },
            { title: "剧情", value: "18" },
            { title: "家庭", value: "10751" },
            { title: "奇幻", value: "14" },
            { title: "历史", value: "36" },
            { title: "恐怖", value: "27" },
            { title: "音乐", value: "10402" },
            { title: "悬疑", value: "9648" },
            { title: "爱情", value: "10749" },
            { title: "科幻", value: "878" },
            { title: "惊悚", value: "53" },
            { title: "战争", value: "10752" },
            { title: "西部", value: "37" }
          ]
        },
        {
          name: "sort_by",
          title: "排序方式",
          type: "enumeration",
          description: "选择排序方式",
          value: "popularity.desc",
          enumOptions: [
            { title: "热门度↓", value: "popularity.desc" },
            { title: "评分↓", value: "vote_average.desc" },
            { title: "上映日期↓", value: "release_date.desc" },
          ]
        },
        { name: "page", title: "页码", type: "page" },
        { name: "language", title: "语言", type: "language", value: "zh-CN" }
      ]
    },
    
    // 影视榜单（平台 + 地区热播）
    {
      title: "影视榜单",
      description: "按平台和地区抓取热播榜单：全部平台时聚合多平台数据并去重排序",
      requiresWebView: false,
      functionName: "loadTmdbMediaRanking",
      cacheDuration: 1800,
      params: [
        {
          name: "media_type",
          title: "媒体类型",
          type: "enumeration",
          value: "all",
          enumOptions: [
            { title: "全部", value: "all" },
            { title: "剧集", value: "tv" },
            { title: "电影", value: "movie" }
          ]
        },
        {
          name: "ranking_mode",
          title: "榜单类型",
          type: "enumeration",
          value: "hot_recent",
          enumOptions: [
            { title: "近180天热播", value: "hot_recent" },
            { title: "全时热门", value: "popularity" },
            { title: "高分榜", value: "rating" },
            { title: "最多投票", value: "votes" },
            { title: "最新上映/播出·含未来7天", value: "newest" }
          ]
        },
        {
          name: "platform",
          title: "平台",
          type: "enumeration",
          description: "全部平台会聚合国内外主要平台；国内平台以剧集数据为主",
          value: "all",
          enumOptions: [
            { title: "全部平台聚合", value: "all" },
            { title: "腾讯视频", value: "network:2007" },
            { title: "爱奇艺", value: "network:1330" },
            { title: "优酷", value: "network:1419" },
            { title: "哔哩哔哩", value: "network:1605" },
            { title: "芒果TV", value: "network:1631" },
            { title: "WeTV", value: "network:3732" },
            { title: "Viu", value: "network:2146" },
            { title: "TVB", value: "network:48" },
            { title: "tvN (韩)", value: "network:866" },
            { title: "JTBC (韩)", value: "network:885" },
            { title: "SBS (韩)", value: "network:156" },
            { title: "MBC (韩)", value: "network:97" },
            { title: "KBS2 (韩)", value: "network:342" },
            { title: "ENA (韩)", value: "network:5841" },
            { title: "TVING (韩)", value: "network:3897" },
            { title: "Lifetime (韩)", value: "network:2974" },
            { title: "Netflix", value: "provider:8" },
            { title: "Disney+", value: "provider:337" },
            { title: "Max / HBO Max", value: "provider:1899|384" },
            { title: "Apple TV+", value: "provider:350" },
            { title: "Prime Video", value: "provider:9|119" },
            { title: "Hulu", value: "provider:15" },
            { title: "Paramount+", value: "provider:531|2303" },
            { title: "Peacock", value: "provider:386" },
            { title: "AMC+", value: "provider:526" },
            { title: "Crunchyroll", value: "provider:283" },
            { title: "HBO", value: "network:49" },
            { title: "FX", value: "network:88" },
            { title: "ABC", value: "network:2" },
            { title: "NBC", value: "network:6" },
            { title: "CBS", value: "network:16" },
            { title: "The CW", value: "network:71" },
            { title: "Showtime", value: "network:67" },
            { title: "BBC One", value: "network:332" },
            { title: "BBC Two", value: "network:295" }
          ]
        },
        {
          name: "watch_region",
          title: "平台地区",
          type: "enumeration",
          description: "国际流媒体平台的可看地区；国内平台不受此项影响",
          value: "US",
          enumOptions: [
            { title: "美国", value: "US" },
            { title: "中国大陆", value: "CN" },
            { title: "香港", value: "HK" },
            { title: "台湾", value: "TW" },
            { title: "日本", value: "JP" },
            { title: "韩国", value: "KR" },
            { title: "英国", value: "GB" },
            { title: "新加坡", value: "SG" },
            { title: "泰国", value: "TH" },
            { title: "印度", value: "IN" },
            { title: "澳大利亚", value: "AU" },
            { title: "加拿大", value: "CA" },
            { title: "德国", value: "DE" },
            { title: "法国", value: "FR" },
            { title: "西班牙", value: "ES" },
            { title: "意大利", value: "IT" },
            { title: "巴西", value: "BR" },
            { title: "墨西哥", value: "MX" }
          ]
        },
        {
          name: "with_origin_country",
          title: "制作地区",
          type: "enumeration",
          value: "",
          enumOptions: [
            { title: "全部地区", value: "" },
            { title: "中国大陆", value: "CN" },
            { title: "香港", value: "HK" },
            { title: "台湾", value: "TW" },
            { title: "美国", value: "US" },
            { title: "英国", value: "GB" },
            { title: "日本", value: "JP" },
            { title: "韩国", value: "KR" },
            { title: "泰国", value: "TH" },
            { title: "印度", value: "IN" },
            { title: "澳大利亚", value: "AU" },
            { title: "加拿大", value: "CA" },
            { title: "德国", value: "DE" },
            { title: "法国", value: "FR" },
            { title: "西班牙", value: "ES" },
            { title: "意大利", value: "IT" },
            { title: "巴西", value: "BR" },
            { title: "墨西哥", value: "MX" },
            { title: "土耳其", value: "TR" },
            { title: "印度尼西亚", value: "ID" },
            { title: "马来西亚", value: "MY" },
            { title: "菲律宾", value: "PH" },
            { title: "越南", value: "VN" },
            { title: "欧洲", value: "GB|FR|DE|ES|IT" }
          ]
        },
        { name: "page", title: "页码", type: "page" },
        { name: "language", title: "语言", type: "language", value: "zh-CN" }
      ]
    },

    // TMDB主题分类
    {
      title: "TMDB主题分类",
      description: "按主题分类浏览影视内容",
      requiresWebView: false,
      functionName: "loadTmdbByTheme",
      cacheDuration: 3600,
      params: [
        {
          name: "theme",
          title: "主题分类",
          type: "enumeration",
          description: "选择影视主题分类",
          value: "action",
          enumOptions: [
            { title: "动作冒险", value: "action" },
            { title: "科幻奇幻", value: "sci_fi" },
            { title: "悬疑惊悚", value: "thriller" },
            { title: "爱情浪漫", value: "romance" },
            { title: "喜剧搞笑", value: "comedy" },
            { title: "恐怖惊悚", value: "horror" },
            { title: "战争历史", value: "war_history" },
            { title: "家庭儿童", value: "family" },
            { title: "音乐歌舞", value: "music" },
            { title: "纪录片", value: "documentary" },
            { title: "西部片", value: "western" },
            { title: "犯罪剧情", value: "crime" }
          ]
        },
        {
          name: "media_type",
          title: "媒体类型",
          type: "enumeration",
          description: "选择媒体类型",
          value: "all",
          enumOptions: [
            { title: "全部", value: "all" },
            { title: "电影", value: "movie" },
            { title: "电视剧", value: "tv" }
          ]
        },
        {
          name: "sort_by",
          title: "排序方式",
          type: "enumeration",
          description: "选择排序方式",
          value: "popularity_desc",
          enumOptions: [
            { title: "热度降序", value: "popularity_desc" },
            { title: "上映时间降序", value: "release_date_desc" },
          ]
        },
        {
          name: "min_rating",
          title: "最低评分",
          type: "enumeration",
          description: "设置最低评分要求",
          value: "0",
          enumOptions: [
            { title: "无要求", value: "0" },
            { title: "6.0分以上", value: "6.0" },
            { title: "7.0分以上", value: "7.0" },
            { title: "8.0分以上", value: "8.0" },
            { title: "9.0分以上", value: "9.0" }
          ]
        },
        {
          name: "year",
          title: "年份筛选",
          type: "enumeration",
          description: "按年份筛选内容",
          value: "",
          enumOptions: [
            { title: "全部年份", value: "" },
            { title: "2026年", value: "2026" },
            { title: "2025年", value: "2025" },
            { title: "2024年", value: "2024" },
            { title: "2023年", value: "2023" },
            { title: "2022年", value: "2022" },
            { title: "2021年", value: "2021" },
            { title: "2020年", value: "2020" },
            { title: "2019年", value: "2019" },
            { title: "2018年", value: "2018" },
            { title: "2017年", value: "2017" },
            { title: "2016年", value: "2016" },
            { title: "2015年", value: "2015" },
            { title: "2014年", value: "2014" },
            { title: "2013年", value: "2013" },
            { title: "2012年", value: "2012" },
            { title: "2011年", value: "2011" },
            { title: "2010年", value: "2010" }
          ]
        },
        { name: "page", title: "页码", type: "page" }
      ]
    },

    
    // ==================== 新增全媒体中心模块 ====================
    
    // 模块 1: 全球热榜聚合
    {
      title: "全球热榜聚合",
      requiresWebView: false,
      functionName: "loadTrendHub",
      cacheDuration: 3600,
      params: [
        {
          name: "sort_by",
          title: "数据源榜单",
          type: "enumeration",
          description: "选择要显示的权威榜单",
          value: "trakt_trending",
          enumOptions: [
            { title: "Trakt - 实时热播", value: "trakt_trending" },
            { title: "Trakt - 最受欢迎", value: "trakt_popular" },
            { title: "Trakt - 最受期待", value: "trakt_anticipated" },
            { title: "豆瓣 - 电影Top250", value: "db_top250" },
            { title: "豆瓣 - 热门国产剧", value: "db_tv_cn" },
            { title: "豆瓣 - 热门综艺", value: "db_variety" },
            { title: "豆瓣 - 热门电影", value: "db_movie" },
            { title: "豆瓣 - 热门美剧", value: "db_tv_us" },
            { title: "B站 - 番剧热播", value: "bili_bgm" },
            { title: "B站 - 国创热播", value: "bili_cn" },
            { title: "Bangumi - 每日放送", value: "bgm_daily" }
          ]
        },
        {
          name: "traktType",
          title: "Trakt 内容类型",
          type: "enumeration",
          value: "all",
          belongTo: { paramName: "sort_by", value: ["trakt_trending", "trakt_popular", "trakt_anticipated"] },
          enumOptions: [
            { title: "全部 (剧集+电影)", value: "all" },
            { title: "剧集", value: "shows" },
            { title: "电影", value: "movies" }
          ]
        },
        { name: "page", title: "页码", type: "page" }
      ]
    },

    // 模块 3: Trakt 追剧日历
    {
      title: "我的片单",
      description: "内置 API Key：只需填写用户名即可使用追剧日历、待看、收藏及历史记录",
      requiresWebView: false,
      type: "list",
      functionName: "loadTraktProfile",
      cacheDuration: 300,
      params: [
        {
          name: "section",
          title: "浏览区域",
          type: "enumeration",
          value: "updates",
          enumOptions: [
            { title: "📅 追剧日历", value: "updates" },
            { title: "📜 待看列表", value: "watchlist" },
            { title: "📦 收藏列表", value: "collection" },
            { title: "🕒 观看历史", value: "history" }
          ]
        },
        {
          name: "type",
          title: "内容筛选",
          type: "enumeration",
          value: "all",
          belongTo: { paramName: "section", value: ["watchlist", "collection", "history"] },
          enumOptions: [
            { title: "全部", value: "all" },
            { title: "剧集", value: "shows" },
            { title: "电影", value: "movies" }
          ]
        },
        {
          name: "updateSort",
          title: "追剧模式",
          type: "enumeration",
          value: "future_first",
          belongTo: { paramName: "section", value: ["updates"] },
          enumOptions: [
            { title: "🔜 从今天往后", value: "future_first" },
            { title: "🔄 按更新倒序", value: "air_date_desc" },
            { title: "👁️ 按观看倒序", value: "watched_at" }
          ]
        },
        { name: "page", title: "页码", type: "page" }
      ]
    },

    // 模块 4: 动漫权威榜单
    {
      title: "动漫权威榜单",
      description: "AniList、MAL等动漫权威榜单",
      requiresWebView: false,
      functionName: "loadAnimeRanking",
      cacheDuration: 7200,
      params: [
        {
          name: "sort_by",
          title: "榜单源选择",
          type: "enumeration",
          description: "选择动漫榜单数据源",
          value: "anilist_trending",
          enumOptions: [
            { title: "AniList - 近期趋势榜", value: "anilist_trending" },
            { title: "AniList - 历史人气榜", value: "anilist_popular" },
            { title: "AniList - 评分最高榜", value: "anilist_score" },
            { title: "AniList - 最新添加榜", value: "anilist_updated" },
            { title: "AniList - 即将上映榜", value: "anilist_upcoming" },
            { title: "MAL - 当前热播榜", value: "mal_airing" },
            { title: "MAL - 历史总榜", value: "mal_all" },
            { title: "MAL - 最佳剧场版", value: "mal_movie" },
            { title: "MAL - 即将上映榜", value: "mal_upcoming" }
          ]
        },
        { name: "page", title: "页码", type: "page" }
      ]
    }
  ]
};

// ==================== 配置常量 ====================

// 配置常量
var CONFIG = { // TMDB API密钥
  CACHE_DURATION: 30 * 60 * 1000, // 30分钟缓存
  NETWORK_TIMEOUT: 10000, // 10秒超时
  MAX_ITEMS: 60, // 最大返回项目数
  
  // CDN优化配置
  ENABLE_CDN_OPTIMIZATION: true, // 启用CDN优化
  CDN_PROVIDERS: [ // CDN提供商列表，按优先级排序
    "jsdelivr",
    "githubraw", 
    "gitcdn"
  ],
  CDN_RETRY_COUNT: 2, // CDN重试次数
  CDN_TIMEOUT: 8000, // CDN超时时间
  
  // 图片CDN优化
  IMAGE_CDN_ENABLED: true, // 启用图片CDN
  IMAGE_QUALITY: "w500", // 图片质量: w300, w500, w780, original
  IMAGE_CDN_FALLBACK: true // 图片CDN失败时回退到原始URL
};

// ==================== 新增全媒体中心相关配置 ====================

// 内置 Trakt API Key（免 Key 版，格式兼容「Trakt 追剧日历 免key版」）

// 统一 Genre Map
const GENRE_MAP = {
    28: "动作", 12: "冒险", 16: "动画", 35: "喜剧", 80: "犯罪", 99: "纪录片",
    18: "剧情", 10751: "家庭", 14: "奇幻", 36: "历史", 27: "恐怖", 10402: "音乐",
    9648: "悬疑", 10749: "爱情", 878: "科幻", 10770: "电视电影", 53: "惊悚",
    10752: "战争", 37: "西部", 10759: "动作冒险", 10762: "儿童", 10763: "新闻",
    10764: "真人秀", 10765: "科幻奇幻", 10766: "肥皂剧", 10767: "脱口秀", 10768: "战争政治"
};

// ==================== 原有功能函数 ====================

// 缓存管理
var cache = new Map();

// CDN优化系统
var CDNManager = {
  // CDN服务商配置
  providers: {
    jsdelivr: {
      name: "JSDelivr",
      baseUrl: "https://cdn.jsdelivr.net/gh",
      pattern: (owner, repo, branch, path) => `${this.baseUrl}/${owner}/${repo}@${branch}/${path}`,
      priority: 1
    },
    githubraw: {
      name: "GitHub Raw",
      baseUrl: "https://raw.githubusercontent.com",
      pattern: (owner, repo, branch, path) => `${this.baseUrl}/${owner}/${repo}/${branch}/${path}`,
      priority: 2
    },
    gitcdn: {
      name: "GitCDN",
      baseUrl: "https://gitcdn.xyz/cdn",
      pattern: (owner, repo, branch, path) => `${this.baseUrl}/${owner}/${repo}/${branch}/${path}`,
      priority: 3
    }
  },
  
  // 生成CDN URL
  generateCDNUrls(githubUrl) {
    if (!CONFIG.ENABLE_CDN_OPTIMIZATION) {
      return [githubUrl];
    }
    
    // 解析GitHub URL
    const urlPattern = /https:\/\/raw\.githubusercontent\.com\/([^\/]+)\/([^\/]+)\/([^\/]+)\/(.+)/;
    const match = githubUrl.match(urlPattern);
    
    if (!match) {
      return [githubUrl]; // 不是GitHub Raw URL，返回原始URL
    }
    
    const [, owner, repo, branch, path] = match;
    const urls = [githubUrl]; // 原始URL作为最后的备选
    
    // 按优先级生成CDN URLs
    CONFIG.CDN_PROVIDERS.forEach(provider => {
      const config = this.providers[provider];
      if (config) {
        let cdnUrl;
        switch (provider) {
          case "jsdelivr":
            cdnUrl = `https://cdn.jsdelivr.net/gh/${owner}/${repo}@${branch}/${path}`;
            break;
          case "githubraw":
            cdnUrl = githubUrl; // 已经是这个格式
            break;
          case "gitcdn":
            cdnUrl = `https://gitcdn.xyz/cdn/${owner}/${repo}/${branch}/${path}`;
            break;
        }
        if (cdnUrl && cdnUrl !== githubUrl) {
          urls.unshift(cdnUrl); // 添加到数组开头
        }
      }
    });
    
    return urls;
  },
  
  // 智能请求：尝试多个CDN
  async smartRequest(githubUrl, options = {}) {
    const urls = this.generateCDNUrls(githubUrl);
    let lastError = null;
    
    for (let i = 0; i < urls.length; i++) {
      const url = urls[i];
      const cdnName = i === urls.length - 1 ? "原始GitHub" : CONFIG.CDN_PROVIDERS[i] || "未知CDN";
      const startTime = Date.now();
      
      try {
        
        const response = await Widget.http.get(url, {
          ...options,
          timeout: CONFIG.CDN_TIMEOUT
        });
        
        const responseTime = Date.now() - startTime;
        CDNStats.recordPerformance(cdnName, responseTime, true);
        return response;
        
      } catch (error) {
        const responseTime = Date.now() - startTime;
        CDNStats.recordPerformance(cdnName, responseTime, false);
        console.warn(`❌ CDN失败: ${cdnName} - ${error.message} (${responseTime}ms)`);
        lastError = error;
        
        // 如果不是最后一个URL，继续尝试下一个
        if (i < urls.length - 1) {
          continue;
        }
      }
    }
    
    console.error(`🚨 所有CDN都失败了`);
    throw lastError;
  }
};

// 图片CDN优化系统
var ImageCDN = {
  // TMDB图片CDN镜像
  mirrors: [
    "https://image.tmdb.org",
    "https://www.themoviedb.org",
    "https://images.tmdb.org"
  ],
  
  // 优化图片URL
  optimizeImageUrl(originalUrl) {
    if (!CONFIG.IMAGE_CDN_ENABLED || !originalUrl) {
      return originalUrl;
    }
    
    // 检查是否是TMDB图片URL
    if (originalUrl.includes("image.tmdb.org")) {
      // 优化图片质量
      const qualityPattern = /\/t\/p\/original\//;
      if (qualityPattern.test(originalUrl) && CONFIG.IMAGE_QUALITY !== "original") {
        return originalUrl.replace("/t/p/original/", `/t/p/${CONFIG.IMAGE_QUALITY}/`);
      }
    }
    
    return originalUrl;
  },
  
  // 智能图片加载
  async loadImage(imageUrl) {
    if (!imageUrl) return imageUrl;
    
    const optimizedUrl = this.optimizeImageUrl(imageUrl);
    
    // 如果启用了CDN回退
    if (CONFIG.IMAGE_CDN_FALLBACK) {
      for (const mirror of this.mirrors) {
        try {
          const testUrl = optimizedUrl.replace("https://image.tmdb.org", mirror);
          // 这里可以添加图片预加载逻辑
          return testUrl;
        } catch (error) {
          continue;
        }
      }
    }
    
    return optimizedUrl;
  }
};

// 智能缓存管理工具函数
function getCachedData(key) {
  const cached = cache.get(key);
  if (!cached) {
    return null;
  }
  
  const now = Date.now();
  const age = now - cached.timestamp;
  
  // 检查是否需要自动刷新
  if (shouldAutoRefresh(key, age)) {
    return null; // 触发新数据获取
  }
  
  // 使用缓存数据
  if (age < CONFIG.CACHE_DURATION) {
    return cached.data;
  }
  
  return null;
}

function setCachedData(key, data) {
  cache.set(key, {
    data: data,
    timestamp: Date.now(),
    accessCount: (cache.get(key)?.accessCount || 0) + 1
  });
}

// 自动刷新策略（ForwardWidget优化版）
function shouldAutoRefresh(key, age) {
  const cached = cache.get(key);
  if (!cached) return false;
  
  // 策略1: 基于访问频率 - 热门数据更频繁刷新
  const accessCount = cached.accessCount || 0;
  if (accessCount > 3 && age > CONFIG.CACHE_DURATION * 0.6) { // 降低门槛
    return true;
  }
  
  // 策略2: 基于数据类型 - 热门内容更频繁刷新
  if (key.includes('trending') && age > 20 * 60 * 1000) { // 20分钟，更保守
    return true;
  }
  
  // 策略3: 基于缓存总量 - 避免内存过载（主要策略）
  if (cache.size > 15 && age > CONFIG.CACHE_DURATION * 0.7) {
    return true;
  }
  
  // 策略4: 简单的随机刷新 - 避免所有缓存同时过期
  if (age > CONFIG.CACHE_DURATION * 0.8 && Math.random() < 0.3) {
    return true;
  }
  
  return false;
}

// 智能海报处理函数
function getOptimalPosterUrl(item, mediaType = "movie") {
  // 主海报源
  let posterUrl = "";
  
  // 1. 尝试TMDB poster_path
  if (item.poster_path) {
    posterUrl = ImageCDN.optimizeImageUrl(`https://image.tmdb.org/t/p/${CONFIG.IMAGE_QUALITY}${item.poster_path}`);
  }
  // 2. 尝试豆瓣cover
  else if (item.cover && item.cover.url) {
    posterUrl = item.cover.url;
  }
  // 3. 尝试豆瓣pic
  else if (item.pic && item.pic.normal) {
    posterUrl = item.pic.normal;
  }
  // 4. 尝试简化字段名 (IMDb数据)
  else if (item.p) {
    posterUrl = `https://image.tmdb.org/t/p/w500${item.p.startsWith('/') ? item.p : '/' + item.p}`;
  }
  // 5. 备用：使用背景图
  else if (item.backdrop_path) {
    posterUrl = ImageCDN.optimizeImageUrl(`https://image.tmdb.org/t/p/w500${item.backdrop_path}`);
  }
  // 6. 备用：使用豆瓣背景图
  else if (item.pic && item.pic.large) {
    posterUrl = item.pic.large;
  }
  // 7. 最后备用：生成占位符图片
  else {
    posterUrl = generatePlaceholderPoster(item.title || item.name || "未知", mediaType);
  }
  
  return posterUrl;
}

// 生成占位符海报
function generatePlaceholderPoster(title, mediaType) {
  const encodedTitle = encodeURIComponent(title.substring(0, 10)); // 限制长度
  const bgColor = mediaType === "tv" ? "4A90E2" : "7ED321"; // TV蓝色，电影绿色
  const textColor = "FFFFFF";
  
  return `https://placehold.co/500x750/${bgColor}/${textColor}?text=${encodedTitle}`;
}

function createWidgetItem(item) {
  // 根据媒体类型选择正确的日期字段
  let releaseDate = "";
  if (item.media_type === "tv" || item.first_air_date) {
    releaseDate = item.first_air_date || "";
  } else {
    releaseDate = item.release_date || "";
  }

  // 智能海报处理
  const posterUrl = getOptimalPosterUrl(item, item.media_type || "movie");

  return {
    id: item.id.toString(),
    type: "tmdb",
    title: item.title || item.name || "未知标题",
    genreTitle: item.genreTitle || "",
    rating: item.vote_average || 0,
    description: item.overview || "",
    releaseDate: releaseDate,
    posterPath: posterUrl,
    coverUrl: posterUrl,
    backdropPath: item.backdrop_path ? ImageCDN.optimizeImageUrl(`https://image.tmdb.org/t/p/w1280${item.backdrop_path}`) : "",
    mediaType: item.media_type || "movie",
    popularity: item.popularity || 0,
    voteCount: item.vote_count || 0,
    link: null,
    duration: 0,
    durationText: "",
    episode: 0,
    childItems: []
  };
}

// 为热门内容模块创建不使用CDN优化的widgetItem (保持原始逻辑)
function createWidgetItemWithoutCDN(item) {
  // 根据媒体类型选择正确的日期字段
  let releaseDate = "";
  if (item.media_type === "tv" || item.first_air_date) {
    releaseDate = item.first_air_date || "";
  } else {
    releaseDate = item.release_date || "";
  }

  return {
    id: item.id.toString(),
    type: "tmdb",
    title: item.title || item.name || "未知标题",
    genreTitle: item.genreTitle || "",
    rating: item.vote_average || 0,
    description: item.overview || "",
    releaseDate: releaseDate,
    posterPath: item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : "",
    coverUrl: item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : "",
    backdropPath: item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : "",
    mediaType: item.media_type || "movie",
    popularity: item.popularity || 0,
    voteCount: item.vote_count || 0,
    link: null,
    duration: 0,
    durationText: "",
    episode: 0,
    childItems: []
  };
}

// TMDB类型映射
var TMDB_GENRES = {
  movie: {
    28: "动作", 12: "冒险", 16: "动画", 35: "喜剧", 80: "犯罪", 99: "纪录片",
    18: "剧情", 10751: "家庭", 14: "奇幻", 36: "历史", 27: "恐怖", 10402: "音乐",
    9648: "悬疑", 10749: "爱情", 878: "科幻", 10770: "电视电影", 53: "惊悚",
    10752: "战争", 37: "西部"
  },
  tv: {
    10759: "动作冒险", 16: "动画", 35: "喜剧", 80: "犯罪", 99: "纪录片",
    18: "剧情", 10751: "家庭", 10762: "儿童", 9648: "悬疑", 10763: "新闻",
    10764: "真人秀", 10765: "科幻奇幻", 10766: "肥皂剧", 10767: "脱口秀",
    10768: "战争政治", 37: "西部"
  }
};

function getGenreTitle(genreIds, mediaType) {
  if (!genreIds || !Array.isArray(genreIds)) return "";
  const genres = TMDB_GENRES[mediaType] || {};
  const genreNames = genreIds.slice(0, 2).map(id => genres[id]).filter(Boolean);
  return genreNames.join("•");
}

// ==================== 全媒体中心工具函数 ====================

function getGenreText(ids, isAnime = false) {
    if (!ids || !Array.isArray(ids)) return isAnime ? "动画" : "";
    const genres = ids.map(id => GENRE_MAP[id]).filter(Boolean);
    if (genres.length === 0) return isAnime ? "动画" : "";
    return genres.slice(0, isAnime ? 2 : 3).join(" / ");
}

function getWeekdayName(id) {
    const map = { 1: "周一", 2: "周二", 3: "周三", 4: "周四", 5: "周五", 6: "周六", 7: "周日", 0: "周日" };
    return map[id] || "";
}

function cleanTitle(title) {
    if (!title) return "";
    return title
        .replace(/第[一二三四五六七八九十\d]+[季章]/g, "")
        .replace(/Season \d+/gi, "")
        .replace(/Part \d+/gi, "")
        .replace(/\s*-\s*$/, "")
        .trim();
}

function formatShortDate(dateStr) {
    if (!dateStr) return "待定";
    try {
        const date = new Date(dateStr);
        const m = (date.getMonth() + 1).toString().padStart(2, '0');
        const d = date.getDate().toString().padStart(2, '0');
        return `${m}-${d}`;
    } catch (e) {
        return dateStr.slice(5, 10);
    }
}

function buildItem({ id, tmdbId, type, title, year, poster, backdrop, rating, genreText, subTitle, desc, isAnime = false }) {
    const fullPoster = poster && poster.startsWith("http") ? poster : (poster ? `https://image.tmdb.org/t/p/w500${poster}` : "");
    const fullBackdrop = backdrop && backdrop.startsWith("http") ? backdrop : (backdrop ? `https://image.tmdb.org/t/p/w780${backdrop}` : "");
    
    return {
        id: String(id || tmdbId || `item_${Date.now()}_${Math.random()}`),
        tmdbId: parseInt(tmdbId) || 0,
        type: "tmdb",
        mediaType: type || "tv",
        title: title || "未知标题",
        genreTitle: [year, genreText].filter(Boolean).join(" • "),
        subTitle: subTitle || "",
        posterPath: fullPoster,
        backdropPath: fullBackdrop,
        description: desc || "暂无简介",
        rating: rating ? Number(rating).toFixed(1) : "0.0",
        year: year || ""
    };
}

function calculateDates(mode) {
    const today = new Date();
    const toStr = (d) => d.toISOString().split('T')[0];
    
    if (mode === "update_today" || mode === "today") return { start: toStr(today), end: toStr(today) };
    if (mode === "premiere_tomorrow" || mode === "tomorrow") {
        const tmr = new Date(today); tmr.setDate(today.getDate() + 1); 
        return { start: toStr(tmr), end: toStr(tmr) };
    }
    if (mode === "premiere_week" || mode === "week") {
        const start = new Date(today); start.setDate(today.getDate() + 1);
        const end = new Date(today); end.setDate(today.getDate() + 7);
        return { start: toStr(start), end: toStr(end) };
    }
    if (mode === "premiere_month" || mode === "month") {
        const start = new Date(today); start.setDate(today.getDate() + 1);
        const end = new Date(today); end.setDate(today.getDate() + 30);
        return { start: toStr(start), end: toStr(end) };
    }
    return { start: toStr(today), end: toStr(today) };
}

// ==================== TMDB 搜索与匹配 ====================

async function searchTmdbBestMatch(query1, query2, mediaType = "tv") {
    let res = await searchTmdb(query1, mediaType);
    if (!res && query2 && query2 !== query1) {
        res = await searchTmdb(query2, mediaType);
    }
    return res;
}

async function searchTmdb(query, mediaType = "multi") {
    if (!query || query.length < 2) return null;
    const cleanQuery = cleanTitle(query);
    const matchKey = mediaType + ":" + cleanQuery;
    if (tmdbMatchCache.has(matchKey)) return tmdbMatchCache.get(matchKey);

    try {
        const endpoint = mediaType === "multi" ? "/search/multi" : `/search/${mediaType}`;
        const res = await Widget.tmdb.get(endpoint, { 
            params: { 
                query: cleanQuery, 
                language: "zh-CN",
                page: 1 
            } 
        });
        
        const results = res.results || [];
        
        if (mediaType === "multi") {
            const candidates = results.filter(r => 
                (r.media_type === "tv" || r.media_type === "movie")
            );
            const hit = candidates.find(r => r.poster_path) || candidates[0] || null;
            tmdbMatchCache.set(matchKey, hit);
            return hit;
        } else {
            const hit = results.find(r => r.poster_path) || results[0] || null;
            tmdbMatchCache.set(matchKey, hit);
            return hit;
        }
    } catch (e) { 
        console.error("TMDB 搜索错误:", e.message);
        return null; 
    }
}

async function fetchTmdbDetail(id, type, subInfo = "", originalTitle = "") {
    const detailKey = type + ":" + id;
    if (tmdbDetailCache.has(detailKey)) {
        const cachedItem = { ...tmdbDetailCache.get(detailKey) };
        if (subInfo) cachedItem.subTitle = subInfo;
        return cachedItem;
    }
    try {
        const d = await Widget.tmdb.get(`/${type}/${id}`, { params: { language: "zh-CN" } });
        const year = (d.first_air_date || d.release_date || "").substring(0, 4);
        const genreText = getGenreText(d.genres?.map(g => g.id) || d.genre_ids || []);
        
        const built = buildItem({
            id: d.id,
            tmdbId: d.id,
            type: type,
            title: d.name || d.title || originalTitle || "未知标题",
            year: year,
            poster: d.poster_path,
            backdrop: d.backdrop_path,
            rating: d.vote_average,
            genreText: genreText,
            subTitle: subInfo,
            desc: d.overview
        });
        tmdbDetailCache.set(detailKey, built);
        return built;
    } catch (e) { 
        console.error(`TMDB ${type} 详情错误:`, e);
        return null; 
    }
}

// ==================== 原有TMDB数据获取函数 ====================

// 辅助函数
function getBeijingDate() {
    const now = new Date();
    const beijingTime = now.getTime() + (8 * 60 * 60 * 1000);
    const beijingDate = new Date(beijingTime);
    return `${beijingDate.getUTCFullYear()}-${String(beijingDate.getUTCMonth() + 1).padStart(2, '0')}-${String(beijingDate.getUTCDate()).padStart(2, '0')}`;
}

// 并行抓取连续 3 页并合并（每页 20 条，合计最多 60 条）
async function fetchTmdbPages(endpoint, params, pages = 3) {
  const basePage = params.page || 1;
  const jobs = [];
  for (let i = 0; i < pages; i++) {
    jobs.push(
      Widget.tmdb.get(endpoint, { params: { ...params, page: basePage + i } })
        .then(res => res.results || [])
        .catch(() => [])
    );
  }
  const batches = await Promise.all(jobs);
  const seen = new Set();
  const merged = [];
  for (const batch of batches) {
    for (const item of batch) {
      if (item.id && !seen.has(item.id)) { seen.add(item.id); merged.push(item); }
    }
  }
  return merged;
}

// 标题匹配与详情缓存，避免豆瓣/B站/Trakt 逐条重复请求
var tmdbMatchCache = new Map();
var tmdbDetailCache = new Map();

// TMDB数据获取函数
async function fetchTmdbData(api, params) {
    const data = await Widget.tmdb.get(api, { params: params });

    return data.results
        .filter((item) => {
            return item.poster_path &&
                   item.id &&
                   (item.title || item.name) &&
                   (item.title || item.name).trim().length > 0;
        })
        .map((item) => {
            const mediaType = item.media_type || (item.title ? 'movie' : 'tv');
            const genreIds = item.genre_ids || [];
            const genreTitle = getGenreTitle(genreIds, mediaType);

            return {
                id: item.id,
                type: "tmdb",
                title: item.title || item.name,
                description: item.overview,
                releaseDate: item.release_date || item.first_air_date,
                backdropPath: item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : "",
                posterPath: item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : "",
                coverUrl: item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : "",
                rating: item.vote_average,
                mediaType: mediaType,
                genreTitle: genreTitle
            };
        });
}

// ==================== 主要功能函数（已修复） ====================

// 1. TMDB热门内容加载 - 完全修复版
async function loadTmdbTrending(params = {}) {
  // 从 Widget.params 获取参数（如果存在），否则使用传入的 params
  const actualParams = Widget.params ? { ...Widget.params, ...params } : params;
  
  const content_type = actualParams.content_type || "today";
  const media_type = actualParams.media_type || "all";
  const use_preprocessed_data = actualParams.use_preprocessed_data || "true";
  
  console.log(`🎬 loadTmdbTrending: content_type=${content_type}, media_type=${media_type}, use_preprocessed_data=${use_preprocessed_data}`);
  
  // 对于top_rated，预处理数据不支持，强制使用API
  if (content_type === "top_rated") {
    console.log(`🏆 高分内容强制使用API模式，media_type=${media_type}`);
    // 明确传递所有参数，确保 media_type 正确
    return loadTmdbTrendingWithAPI({
      ...actualParams,
      content_type: "top_rated",
      media_type: media_type
    });
  }
  
  // 对于popular且media_type为tv，预处理数据可能不支持，优先使用API
  if (content_type === "popular" && media_type === "tv") {
    console.log("📺 热门剧集使用API模式");
    return loadTmdbTrendingWithAPI(actualParams);
  }
  
  // 根据数据来源类型选择加载方式
  if (use_preprocessed_data === "api") {
    return loadTmdbTrendingWithAPI(actualParams);
  }
  
  // 默认使用预处理数据，如果失败则回退到API
  try {
    const result = await loadTmdbTrendingFromPreprocessed(actualParams);
    if (result && result.length > 0) {
      return result;
    }
    console.log("🔄 预处理数据为空，回退到API");
    return loadTmdbTrendingWithAPI(actualParams);
  } catch (error) {
    console.log("🔄 预处理数据加载失败，回退到API:", error.message);
    return loadTmdbTrendingWithAPI(actualParams);
  }
}

// 使用正常TMDB API加载热门内容 - 完全修复版
async function loadTmdbTrendingWithAPI(params = {}) {
  // 从 Widget.params 获取参数（如果存在），确保获取最新的参数值
  const actualParams = Widget.params ? { ...Widget.params, ...params } : params;
  
  const content_type = actualParams.content_type || "today";
  const media_type = actualParams.media_type || "all";
  const with_origin_country = actualParams.with_origin_country || "";
  const vote_average_gte = actualParams.vote_average_gte || "0";
  const sort_by = actualParams.sort_by || "popularity";
  const page = actualParams.page || 1;
  const language = actualParams.language || "zh-CN";
  
  console.log(`🌐 loadTmdbTrendingWithAPI: content_type=${content_type}, media_type=${media_type}`);

  try {
    const cacheKey = `trending_api_${content_type}_${media_type}_${page}_${language}`;
    const cached = getCachedData(cacheKey);
    if (cached) {
      console.log(`📦 使用缓存: ${cacheKey}`);
      return cached;
    }

    let response;
    let queryParams = {
      language,
      page
    };

    if (with_origin_country) {
      queryParams.region = with_origin_country;
    }

    // 处理需要同时获取movie和tv的情况（popular和top_rated + all）
    if ((content_type === "popular" || content_type === "top_rated") && media_type === "all") {
      const movieEndpoint = content_type === "popular" ? "/movie/popular" : "/movie/top_rated";
      const tvEndpoint = content_type === "popular" ? "/tv/popular" : "/tv/top_rated";
      
      console.log(`🎬 合并请求: ${movieEndpoint} + ${tvEndpoint}`);
      
      const [movieRes, tvRes] = await Promise.all([
        Widget.tmdb.get(movieEndpoint, { params: queryParams }),
        Widget.tmdb.get(tvEndpoint, { params: queryParams })
      ]);
      
      // 合并结果并标记media_type
      let combinedResults = [
        ...(movieRes.results || []).map(item => ({ ...item, media_type: "movie" })),
        ...(tvRes.results || []).map(item => ({ ...item, media_type: "tv" }))
      ];
      
      // 按热度排序
      combinedResults.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
      
      response = { results: combinedResults };
    } else {
      // 单一端点请求
      let endpoint;
      
      switch (content_type) {
        case "today":
          endpoint = media_type === "tv" ? "/trending/tv/day" : 
                    media_type === "movie" ? "/trending/movie/day" : 
                    "/trending/all/day";
          break;
        case "week":
          endpoint = media_type === "tv" ? "/trending/tv/week" : 
                    media_type === "movie" ? "/trending/movie/week" : 
                    "/trending/all/week";
          break;
        case "popular":
          endpoint = media_type === "tv" ? "/tv/popular" : "/movie/popular";
          break;
        case "top_rated":
          // 修复：严格检查 media_type，确保正确选择端点
          if (media_type === "tv") {
            endpoint = "/tv/top_rated";
            console.log(`✅ 使用剧集高分端点: ${endpoint}`);
          } else if (media_type === "movie") {
            endpoint = "/movie/top_rated";
            console.log(`✅ 使用电影高分端点: ${endpoint}`);
          } else {
            // media_type 为 all 或其他值时，默认使用 movie（但前面应该已经处理了 all 的情况）
            console.warn(`⚠️ top_rated 时 media_type 为 "${media_type}"，默认使用 /movie/top_rated`);
            endpoint = "/movie/top_rated";
          }
          break;
        default:
          endpoint = "/trending/all/day";
      }

      console.log(`🌐 请求端点: ${endpoint} (content_type: ${content_type}, media_type: ${media_type})`);
      response = await Widget.tmdb.get(endpoint, { params: queryParams });
    }

    if (!response || !response.results) {
      console.error("❌ API返回数据格式异常");
      return [];
    }

    // 过滤掉没有海报的数据
    let results = await Promise.all(response.results
      .filter(item => item.poster_path && (item.title || item.name))
      .map(async (item) => {
        const widgetItem = createWidgetItemWithoutCDN(item);
        widgetItem.genreTitle = getGenreTitle(item.genre_ids, item.media_type || "movie");
        
        if (item.backdrop_path) {
          const backdropUrl = `https://image.tmdb.org/t/p/w1280${item.backdrop_path}`;
          widgetItem.title_backdrop = backdropUrl;
          widgetItem.backdropPath = backdropUrl;
        }
        
        return widgetItem;
      }));

    // 应用评分过滤
    if (vote_average_gte !== "0") {
      const minRating = parseFloat(vote_average_gte);
      results = results.filter(item => item.rating >= minRating);
    }

    // 应用本地排序（如果API排序不满足需求）
    if (sort_by !== "original" && sort_by !== "popularity") {
      results.sort((a, b) => {
        switch (sort_by) {
          case "rating":
            return (b.rating || 0) - (a.rating || 0);
          case "release_date":
            const dateA = new Date(a.releaseDate || "1900-01-01");
            const dateB = new Date(b.releaseDate || "1900-01-01");
            return dateB - dateA;
          case "vote_count":
            return (b.voteCount || 0) - (a.voteCount || 0);
          default:
            return 0;
        }
      });
    }

    // 限制返回数量
    results = results.slice(0, CONFIG.MAX_ITEMS);
    
    setCachedData(cacheKey, results);
    console.log(`✅ TMDB API加载成功: ${results.length}项`);
    return results;

  } catch (error) {
    console.error("❌ TMDB API加载失败:", error.message);
    return [];
  }
}

// 从预处理数据加载TMDB热门内容 - 修复版
async function loadTmdbTrendingFromPreprocessed(params = {}) {
  const { content_type = "today", media_type = "all", with_origin_country = "", vote_average_gte = "0", sort_by = "popularity", page = 1 } = params;
  
  try {
    // 对于不支持的类型，直接返回空数组触发回退
    if (content_type === "top_rated" || (content_type === "popular" && media_type === "tv")) {
      console.log(`🔄 内容类型 ${content_type} + ${media_type} 不支持预处理数据，触发API回退`);
      return [];
    }

    const cacheKey = `preprocessed_trending_${content_type}_${media_type}_${page}`;
    const cached = getCachedData(cacheKey);
    if (cached) return cached;

    // 从标准格式的TMDB数据源加载数据
    const response = await Widget.http.get("https://raw.githubusercontent.com/saxdyo/FWWidgets/main/data/TMDB_Trending.json");
    const data = response.data;
    
    let results = [];
    
    // 根据内容类型选择对应的数组数据
    switch (content_type) {
      case "today":
        results = data.today_global || [];
        break;
      case "week":
        results = data.week_global_all || [];
        break;
      case "popular":
        results = data.popular_movies || [];
        break;
      default:
        results = data.today_global || [];
    }
    
    // 如果没有数据，返回空数组触发回退
    if (!results || results.length === 0) {
      return [];
    }
    
    // 根据媒体类型过滤（预处理数据可能包含type字段）
    if (media_type !== "all") {
      results = results.filter(item => item.type === media_type);
    }
    
    // 如果过滤后为空，返回空数组触发回退
    if (results.length === 0) {
      return [];
    }
    
    // 转换为标准WidgetItem格式
    let widgetItems = results.map(item => ({
      id: String(item.id),
      type: "tmdb",
      title: item.title || "未知标题",
      genreTitle: item.genreTitle || "",
      rating: Number(item.rating) || 0,
      description: item.overview || "",
      releaseDate: item.release_date || "",
      posterPath: item.poster_url || "",
      coverUrl: item.poster_url || "",
      backdropPath: item.title_backdrop || "",
      mediaType: item.type || "movie",
      popularity: 0,
      voteCount: 0,
      link: null,
      duration: 0,
      durationText: "",
      episode: 0,
      childItems: []
    }));

    // 应用评分过滤
    if (vote_average_gte !== "0") {
      const minRating = parseFloat(vote_average_gte);
      widgetItems = widgetItems.filter(item => item.rating >= minRating);
    }

    // 应用排序
    if (sort_by !== "original") {
      widgetItems.sort((a, b) => {
        switch (sort_by) {
          case "popularity":
            return (b.popularity || 0) - (a.popularity || 0);
          case "rating":
            return (b.rating || 0) - (a.rating || 0);
          case "release_date":
            const dateA = new Date(a.releaseDate || "1900-01-01");
            const dateB = new Date(b.releaseDate || "1900-01-01");
            return dateB - dateA;
          case "vote_count":
            return (b.voteCount || 0) - (a.voteCount || 0);
          default:
            return 0;
        }
      });
    }

    // 限制结果数量
    widgetItems = widgetItems.slice(0, CONFIG.MAX_ITEMS);
    
    // 如果结果为空，返回空数组触发回退
    if (widgetItems.length === 0) {
      return [];
    }
    
    setCachedData(cacheKey, widgetItems);
    return widgetItems;

  } catch (error) {
    console.error("预处理数据加载失败:", error);
    return [];
  }
}

// ==================== 新增的模块辅助函数 ====================

function cleanupCache() {
  const now = Date.now();
  let cleanedCount = 0;
  
  for (const [key, value] of cache.entries()) {
    const age = now - value.timestamp;
    
    // 完全过期的缓存直接删除
    if (age > CONFIG.CACHE_DURATION) {
      cache.delete(key);
      cleanedCount++;
      continue;
    }
    
    // 检查是否需要标记为待刷新
    if (shouldAutoRefresh(key, age)) {
      value.needsRefresh = true;
    }
  }
  
  // 内存压力过大时，删除一些较老的缓存
  if (cache.size > 30) {
    const entries = Array.from(cache.entries());
    entries.sort((a, b) => a[1].timestamp - b[1].timestamp);
    
    const toDelete = entries.slice(0, Math.floor(entries.length / 3));
    toDelete.forEach(([key]) => {
      cache.delete(key);
      cleanedCount++;
    });
  }
  
  if (cleanedCount > 0) {
  }
}

// 获取缓存统计信息
function getCacheStats() {
  const now = Date.now();
  let totalSize = 0;
  let expiredCount = 0;
  let needsRefreshCount = 0;
  
  for (const [key, value] of cache.entries()) {
    const age = now - value.timestamp;
    totalSize += JSON.stringify(value.data).length;
    
    if (age > CONFIG.CACHE_DURATION) {
      expiredCount++;
    }
    
    if (value.needsRefresh || shouldAutoRefresh(key, age)) {
      needsRefreshCount++;
    }
  }
  
  return {
    totalItems: cache.size,
    totalSize: Math.round(totalSize / 1024),
    expiredCount,
    needsRefreshCount,
    memoryPressure: cache.size > 20 ? 'high' : cache.size > 10 ? 'medium' : 'low'
  };
}

// 简化缓存管理初始化（ForwardWidget优化 - 移除 setInterval，防止沙箱报错）
function initSmartCache() {
  try {
    cleanupCache();
    // 说明：ForwardWidget 运行环境不支持 setInterval，改为每次读缓存时惰性清理
  } catch (error) {
  }
}

// 启动缓存管理（保护性调用）
try { initSmartCache(); } catch (e) { console.log("缓存初始化跳过:", e.message); }

// CDN性能监控
var CDNStats = {
  providers: {},
  
  recordPerformance(provider, responseTime, success) {
    if (!this.providers[provider]) {
      this.providers[provider] = {
        requests: 0,
        successes: 0,
        totalTime: 0,
        avgTime: 0
      };
    }
    
    const stats = this.providers[provider];
    stats.requests++;
    if (success) {
      stats.successes++;
      stats.totalTime += responseTime;
      stats.avgTime = stats.totalTime / stats.successes;
    }
  },
  
  getBestProvider() {
    let bestProvider = null;
    let bestScore = -1;
    
    Object.keys(this.providers).forEach(provider => {
      const stats = this.providers[provider];
      if (stats.requests >= 3) {
        const successRate = stats.successes / stats.requests;
        const score = successRate * 1000 - stats.avgTime;
        
        if (score > bestScore) {
          bestScore = score;
          bestProvider = provider;
        }
      }
    });
    
    return bestProvider;
  },
  
  getStats() {
    Object.keys(this.providers).forEach(provider => {
      const stats = this.providers[provider];
      const successRate = ((stats.successes / stats.requests) * 100).toFixed(1);
    });
    
    const best = this.getBestProvider();
    if (best) {
    }
  }
};

// 初始化CDN优化系统（移除 setInterval，防止沙箱报错）
function initializeCDN() {
  if (CONFIG.ENABLE_CDN_OPTIMIZATION) {
    // 说明：ForwardWidget 不支持 setInterval，取消定时统计输出
  } else {
  }
}

// 立即初始化CDN系统（保护性调用）
try { initializeCDN(); } catch (e) { console.log("CDN初始化跳过:", e.message); }

// ==================== 新增功能函数（已修复） ====================

// 1. TMDB播出平台 - 修复版
async function tmdbDiscoverByNetwork(params = {}) {
  try {
    const { 
      with_networks, 
      with_genres, 
      air_status = "released", 
      sort_by = "first_air_date.desc", 
      page = 1, 
      language = "zh-CN" 
    } = params;
    
    const cacheKey = `network_${with_networks}_${with_genres}_${air_status}_${sort_by}_${page}_${language}`;
    const cached = getCachedData(cacheKey);
    if (cached) return cached;

    const beijingDate = getBeijingDate();
    const api = "discover/tv";
    
    const queryParams = {
      language,
      page,
      sort_by,
      include_adult: false
    };
    
    if (with_networks) {
      queryParams.with_networks = with_networks;
    }
    
    if (with_genres) {
      queryParams.with_genres = with_genres;
    }
    
    if (air_status === 'released') {
      queryParams['first_air_date.lte'] = beijingDate;
    } else if (air_status === 'upcoming') {
      queryParams['first_air_date.gte'] = beijingDate;
    }
    
    
    const rawItems = await fetchTmdbPages(api, queryParams);
    const data = rawItems
      .filter(item => item.poster_path && (item.title || item.name))
      .map(item => {
        item.media_type = "tv";
        const widgetItem = createWidgetItem(item);
        widgetItem.genreTitle = getGenreTitle(item.genre_ids, "tv");
        return widgetItem;
      })
      .slice(0, CONFIG.MAX_ITEMS);
    setCachedData(cacheKey, data);
    return data;
    
  } catch (error) {
    console.error("❌ TMDB播出平台加载失败:", error.message);
    return [];
  }
}

// 2. TMDB出品公司 - 修复版（增强错误处理）
async function loadTmdbByCompany(params = {}) {
  const { language = "zh-CN", page = 1, with_companies, type = "movie", with_genres, sort_by = "popularity.desc" } = params;
  
  try {
    const cacheKey = `company_${with_companies}_${type}_${with_genres}_${sort_by}_${page}`;
    const cached = getCachedData(cacheKey);
    if (cached) return cached;

    let results = [];
    
    const TV_GENRE_EQUIV = { "28": "10759", "12": "10759", "14": "10765",
      "878": "10765", "27": "9648", "36": "10768", "10402": "10751",
      "10749": "18", "53": "9648", "10752": "10768" };
    const buildParams = (mediaType) => ({
      language,
      page,
      sort_by: mediaType === "tv" && sort_by === "release_date.desc"
        ? "first_air_date.desc" : sort_by,
      include_adult: false,
      ...(with_companies && { with_companies }),
      ...(with_genres && { with_genres: mediaType === "tv"
        ? (TV_GENRE_EQUIV[with_genres] || with_genres) : with_genres }),
      ...(mediaType === "movie" ? { "vote_count.gte": 100 } : { "vote_count.gte": 50 })
    });

    if (type === "all") {
      
      const [movieItems, tvItems] = await Promise.all([
        fetchTmdbPages("/discover/movie", buildParams("movie")),
        fetchTmdbPages("/discover/tv", buildParams("tv"))
      ]);

      const movieResults = movieItems.map(item => {
        item.media_type = "movie";
        const widgetItem = createWidgetItem(item);
        widgetItem.genreTitle = getGenreTitle(item.genre_ids, "movie");
        return widgetItem;
      });
      
      const tvResults = tvItems.map(item => {
        item.media_type = "tv";
        const widgetItem = createWidgetItem(item);
        widgetItem.genreTitle = getGenreTitle(item.genre_ids, "tv");
        return widgetItem;
      });
      
      results = [...movieResults, ...tvResults]
        .filter(item => item.posterPath)
        .sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
        .slice(0, CONFIG.MAX_ITEMS);
      
    } else {
      const endpoint = type === "movie" ? "/discover/movie" : "/discover/tv";
      
      const pageItems = await fetchTmdbPages(endpoint, buildParams(type));

      results = pageItems.map(item => {
        item.media_type = type;
        const widgetItem = createWidgetItem(item);
        widgetItem.genreTitle = getGenreTitle(item.genre_ids, type);
        return widgetItem;
      })
      .filter(item => item.posterPath)
      .slice(0, CONFIG.MAX_ITEMS);
    }
    
    setCachedData(cacheKey, results);
    return results;
    
  } catch (error) {
    console.error("❌ TMDB出品公司加载失败:", error.message);
    return [];
  }
}

// 3. 影视榜单 - 平台 + 地区热播聚合
// 平台分两类：network（播出平台，剧集）与 provider（流媒体可看平台，电影/剧集，
// 需配合 watch_region）。选「全部平台」时并行抓取国内外主要平台，合并去重后
// 按榜单类型排序，一次返回最多 60 条。
async function loadTmdbMediaRanking(params = {}) {
  const {
    language = "zh-CN",
    page = 1,
    media_type = "all",
    ranking_mode = "hot_recent",
    platform = "all",
    watch_region = "US",
    with_origin_country = ""
  } = params;

  const PLATFORM_NAMES = {
    "network:2007": "腾讯视频", "network:1330": "爱奇艺", "network:1419": "优酷",
    "network:1605": "哔哩哔哩", "network:1631": "芒果TV", "network:3732": "WeTV",
    "network:2146": "Viu", "network:48": "TVB", "network:49": "HBO",
    "network:88": "FX", "network:2": "ABC", "network:6": "NBC",
    "network:16": "CBS", "network:71": "The CW", "network:67": "Showtime",
    "network:332": "BBC One", "network:295": "BBC Two",
    "network:866": "tvN", "network:885": "JTBC", "network:156": "SBS",
    "network:97": "MBC", "network:342": "KBS2", "network:5841": "ENA",
    "network:3897": "TVING", "network:2974": "Lifetime",
    "network:866|885|156|97|342|5841|3897|2974": "韩国平台",
    "provider:8": "Netflix", "provider:337": "Disney+",
    "provider:1899|384": "Max", "provider:350": "Apple TV+",
    "provider:9|119": "Prime Video", "provider:15": "Hulu",
    "provider:531|2303": "Paramount+", "provider:386": "Peacock",
    "provider:526": "AMC+", "provider:283": "Crunchyroll"
  };

  try {
    const cacheKey = `ranking24_${media_type}_${ranking_mode}_${platform}_${watch_region}_${with_origin_country}_${page}_${language}`;
    const cached = getCachedData(cacheKey);
    if (cached) return cached;

    const today = getBeijingDate();
    // 最新模式带上未来 7 天内开播/上映的待播条目（按日期排在已播出的前面）；
    // 其余模式仍只看今天及以前
    const newestEndDate = new Date(today + "T00:00:00Z");
    newestEndDate.setUTCDate(newestEndDate.getUTCDate() + 7);
    const newestEnd = newestEndDate.toISOString().split("T")[0];
    const dateLimit = ranking_mode === "newest" ? newestEnd : today;
    // 最新模式的宽限窗口：首播/上映后 7 天内的条目票数还没积累，
    // 与未来 7 天的待播条目同样对待（见下方 newest 过滤）
    const graceDate = new Date(today + "T00:00:00Z");
    graceDate.setUTCDate(graceDate.getUTCDate() - 7);
    const newestGraceStart = graceDate.toISOString().split("T")[0];
    // 严格分支补查窗口：首播/上映后 30 天内的条目即使票数和热度
    // 都还没过线，只要海报+背景图齐全，也给一次多语言简介补查
    // 机会（见下方严格分支注释）。
    const strictDate = new Date(today + "T00:00:00Z");
    strictDate.setUTCDate(strictDate.getUTCDate() - 30);
    const newestStrictStart = strictDate.toISOString().split("T")[0];
    const since = new Date(Date.now() - 180 * 24 * 3600 * 1000)
      .toISOString().split("T")[0];

    const buildQuery = (type, platformValue) => {
      const q = { language, page, include_adult: false };
      const dateField = type === "movie" ? "primary_release_date" : "first_air_date";

      if (ranking_mode === "rating") {
        q.sort_by = "vote_average.desc";
        q["vote_count.gte"] = type === "movie" ? 200 : 100;
      } else if (ranking_mode === "votes") {
        q.sort_by = "vote_count.desc";
      } else if (ranking_mode === "newest") {
        q.sort_by = dateField + ".desc";
        // 待播条目基本没有票数，查询层不设票数门槛；
        // 占位条目改由合并后的过滤挡掉（见下方 newest 过滤）
        q["vote_count.gte"] = 0;
      } else if (ranking_mode === "popularity") {
        q.sort_by = "popularity.desc";
        q["vote_count.gte"] = type === "movie" ? 200 : 100;
      } else {
        // hot_recent：近 180 天内上映/播出（含正在更新的剧集）里按热度排
        q.sort_by = "popularity.desc";
        q["vote_count.gte"] = type === "movie" ? 20 : 10;
        if (type === "tv") {
          q["air_date.gte"] = since;
          q["air_date.lte"] = today;
        } else {
          q["primary_release_date.gte"] = since;
        }
      }
      q[dateField + ".lte"] = dateLimit;
      // 影视榜单不含动画/纪录片/真人秀/脱口秀（原版排除）；最新模式剧集另排除新闻
      q.without_genres = (type === "tv" && ranking_mode === "newest")
        ? "16,99,10763,10764,10767" : "16,99,10764,10767";

      if (with_origin_country) q.with_origin_country = with_origin_country;
      // 中国大陆地区过滤 GagaOOLala、半截观音、哔哩哔哩、
      // Alpha Group（奥飞娱乐）：查询层先按制作公司排除
      // （GagaOOLala 10342、半截观音 Half Grace 309261、哔哩哔哩
      // 123270、Alpha Group 130779 及其重复实体 167547），剧集
      // 再在合并后按播出平台逐条核对（见下方详情核对）。用户
      // 明确单选哔哩哔哩平台时不过滤哔哩哔哩本身，避免滤空
      if (with_origin_country === "CN") {
        q.without_companies = platform === "network:1605"
          ? "10342,309261,130779,167547"
          : "10342,309261,123270,130779,167547";
      }

      if (platformValue && platformValue !== "all") {
        const sep = platformValue.indexOf(":");
        const kind = platformValue.slice(0, sep);
        const id = platformValue.slice(sep + 1);
        if (kind === "network") {
          if (type !== "tv") return null; // 播出平台只适用于剧集
          q.with_networks = id;
        } else if (kind === "provider") {
          q.with_watch_providers = id;
          q.watch_region = watch_region;
          q.with_watch_monetization_types = "flatrate|free|ads";
        }
      }
      return q;
    };

    // 全部平台聚合时抓取的平台集合
    const aggregatePlatforms = {
      tv: ["network:2007", "network:1330", "network:1419", "network:1605",
           "network:1631", "network:48", "network:2146",
           "network:866|885|156|97|342|5841|3897|2974",
           "provider:8", "provider:337", "provider:1899|384",
           "provider:350", "provider:9|119"],
      movie: ["provider:8", "provider:337", "provider:1899|384",
              "provider:350", "provider:9|119", "provider:15"]
    };

    const types = media_type === "all" ? ["tv", "movie"] : [media_type];
    const jobs = [];
    for (const type of types) {
      const platforms = platform === "all" ? aggregatePlatforms[type] : [platform];
      for (const platformValue of platforms) {
        // 单选平台时抓 3 页并放宽票数门槛：只抓第 1 页会漏掉热度靠后
        // 或票数还少的新剧（如 TVING 的《独一无二的浪漫》）
        // 聚合最新模式多抓 1 页：未来 7 天的待播和占位条目会占掉
        // 第 1 页前排，过滤后仍要留够刚播出的条目
        const pages = platform === "all"
          ? (ranking_mode === "newest" ? [page, page + 1] : [page])
          : (ranking_mode === "newest"
              ? [page, page + 1, page + 2, page + 3, page + 4]
              : [page, page + 1, page + 2]);
        for (const pg of pages) {
        const q = buildQuery(type, platformValue);
        if (!q) continue;
        q.page = pg;
        if (platform !== "all" && ranking_mode === "hot_recent" &&
            q["vote_count.gte"] > 1) q["vote_count.gte"] = 1;
        jobs.push(
          Widget.tmdb.get(`/discover/${type}`, { params: q })
            .then(res => (res.results || []).map(item => {
              item.media_type = type;
              item._platform = PLATFORM_NAMES[platformValue] || "";
              return item;
            }))
            .catch(err => {
              console.error(`榜单抓取失败 ${type} ${platformValue}:`, err.message);
              return [];
            })
        );
        }
      }
    }

    // 地区补全：各地区内容在 TMDB 上票数普遍偏低（2026-12-14 实测：
    // 近 180 天电影加 20 票门槛后，港/台/马/菲/越剩 0，韩/印尼/土
    // 剩 2，泰剩 1，日剩 10），且很多不在国际平台的 watch_region
    // 可看列表里，只靠平台抓取会大量遗漏。聚合时额外按制作地区 KR
    // 抓 2 页韩剧；单独选了制作地区时（所有地区都补），按该地区多
    // 抓页数补满（剧集和电影都补），并放宽票数门槛：热播/全时热门
    // 放宽到 0（按热度排序，低票低热条目自然沉底，不怕垃圾数据），
    // 最新模式为 1（防占位垃圾；查询层本就是 0 以带上待播条目，
    // 占位条目由合并后的过滤挡掉），高分榜放宽到 10（避免单票
    // 满分条目霸榜）。
    const REGION_LABELS = {
      KR: { tv: "韩剧", movie: "韩国电影" },
      HK: { tv: "港剧", movie: "港片" },
      TW: { tv: "台剧", movie: "台湾电影" },
      CN: { tv: "国产剧", movie: "国产片" },
      JP: { tv: "日剧", movie: "日本电影" },
      TH: { tv: "泰剧", movie: "泰国电影" },
      IN: { tv: "印度剧", movie: "印度电影" },
      TR: { tv: "土耳其剧", movie: "土耳其电影" },
      ID: { tv: "印尼剧", movie: "印尼电影" },
      MY: { tv: "马来西亚剧", movie: "马来西亚电影" },
      PH: { tv: "菲律宾剧", movie: "菲律宾电影" },
      VN: { tv: "越南剧", movie: "越南电影" },
      US: { tv: "美剧", movie: "美国电影" },
      GB: { tv: "英剧", movie: "英国电影" },
      AU: { tv: "澳剧", movie: "澳大利亚电影" },
      CA: { tv: "加拿大剧", movie: "加拿大电影" },
      DE: { tv: "德剧", movie: "德国电影" },
      FR: { tv: "法剧", movie: "法国电影" },
      ES: { tv: "西班牙剧", movie: "西班牙电影" },
      IT: { tv: "意大利剧", movie: "意大利电影" },
      BR: { tv: "巴西剧", movie: "巴西电影" },
      MX: { tv: "墨西哥剧", movie: "墨西哥电影" },
      "GB|FR|DE|ES|IT": { tv: "欧洲剧", movie: "欧洲电影" }
    };
    const completionJobs = [];
    if (platform === "all" && !with_origin_country && types.includes("tv")) {
      completionJobs.push({ region: "KR", type: "tv", pages: [page, page + 1] });
    }
    if (with_origin_country) {
      const regionPages = with_origin_country === "KR"
        ? [page + 1, page + 2]
        : (with_origin_country === "CN" ? [page, page + 1] : [page, page + 1, page + 2]);
      for (const type of types) {
        completionJobs.push({ region: with_origin_country, type, pages: regionPages });
      }
    }
    for (const job of completionJobs) {
      for (const regionPage of job.pages) {
        const q = buildQuery(job.type, platform === "all" ? null : platform);
        if (!q) continue;
        q.page = regionPage;
        q.with_origin_country = job.region;
        const voteFloor = ranking_mode === "rating" ? 10
          : (ranking_mode === "newest" ? 1 : 0);
        if (q["vote_count.gte"] > voteFloor) q["vote_count.gte"] = voteFloor;
        jobs.push(
          Widget.tmdb.get(`/discover/${job.type}`, { params: q })
            .then(res => (res.results || []).map(item => {
              item.media_type = job.type;
              item._platform = (REGION_LABELS[job.region] || {})[job.type] || "";
              return item;
            }))
            .catch(err => {
              console.error("地区补全抓取失败:", err.message);
              return [];
            })
        );
      }
    }
    // 港剧再补一层 TVB：部分 TVB 剧集在 TMDB 上制作地区缺失或标错，
    // 只按制作地区 HK 抓会漏掉，直接按 TVB 电视台补抓（不带地区过滤）。
    if (with_origin_country === "HK" && platform === "all" && types.includes("tv")) {
      for (const tvbPage of [page, page + 1]) {
        const q = buildQuery("tv", "network:48");
        if (!q) continue;
        q.page = tvbPage;
        delete q.with_origin_country;
        const voteFloor = ranking_mode === "rating" ? 10
          : (ranking_mode === "newest" ? 1 : 0);
        if (q["vote_count.gte"] > voteFloor) q["vote_count.gte"] = voteFloor;
        jobs.push(
          Widget.tmdb.get("/discover/tv", { params: q })
            .then(res => (res.results || []).map(item => {
              item.media_type = "tv";
              item._platform = "TVB";
              return item;
            }))
            .catch(err => {
              console.error("TVB 补全抓取失败:", err.message);
              return [];
            })
        );
      }
    }

    const batches = await Promise.all(jobs);
    const excludedGenres = new Set([16, 99, 10764, 10767]);
    const seen = new Map();
    for (const batch of batches) {
      for (const item of batch) {
        if (!item.id || !item.poster_path || !(item.title || item.name)) continue;
        if ((item.genre_ids || []).some(id => excludedGenres.has(id))) continue; // 排除动画/纪录片/真人秀/脱口秀
        const date = item.media_type === "movie" ? item.release_date : item.first_air_date;
        if (!date || date > dateLimit) continue;
        const key = item.media_type + ":" + item.id;
        if (!seen.has(key)) seen.set(key, item);
      }
    }

    let merged = Array.from(seen.values());
    const dateOf = item => item.media_type === "movie"
      ? (item.release_date || "") : (item.first_air_date || "");
    if (ranking_mode === "newest") {
      // 过滤无类型/零票数零热度的占位条目，避免垃圾数据占满最新榜；
      // 无简介但已有 5 票以上的条目保留（港台剧集常缺中文简介）。
      // 未来 7 天内的待播条目基本没有票数，改为要求有类型且
      // （有简介或热度≥5），占位条目仍被挡掉。首播/上映后 7 天内
      // 的条目同样还没积累票数（如首播当天的 TVB 新剧票数为 0、
      // 热度也低），一并按待播规则放行；超过 7 天仍走严格规则。
      // 注意：TMDB 中文请求下无中文译文的条目简介常为空（如港剧
      // 只有英文简介），只看中文简介会误杀首播日新剧。宽限窗口内
      // 中文简介为空、热度和票数又未过线的条目，再补查一次英文
      // 详情简介：有英文简介的视为真实条目放行，任何语言都没有
      // 简介的占位条目仍被挡掉。补查失败时，有背景图的放行。
      const gracePass = item => !!(item.overview ||
        (item.popularity || 0) >= 5 || (item.vote_count || 0) >= 1);
      const strictPass = item =>
        ((item.vote_count || 0) >= 1 || (item.popularity || 0) >= 5) &&
        (item.overview || (item.vote_count || 0) >= 5);
      const kept = [];
      const needEnCheck = [];
      const needStrictCheck = [];
      for (const item of merged) {
        if ((item.genre_ids || []).length === 0) continue;
        if (dateOf(item) >= newestGraceStart) {
          if (gracePass(item)) kept.push(item);
          else needEnCheck.push(item);
        } else if (strictPass(item)) {
          kept.push(item);
        } else if ((item.vote_count || 0) >= 1 || (item.popularity || 0) >= 5 ||
          (dateOf(item) >= newestStrictStart && item.backdrop_path && item.poster_path)) {
          // 宽限外只差简介一项：票数/热度已过线，但中文请求下简介为空
          // （港台剧常只有英文/繁体简介）。与宽限内同样补查多语言简介，
          // 任一语言有简介即放行；严格分支不做背景图兜底，任何语言
          // 都无简介的仍挡掉，避免宽限到期日（首播+8天）真实剧集
          // 因语言问题再次消失。2026-12-16 复核发现只靠「票数≥1或
          // 热度≥5」不够：《悠长假期》首播次日仍 0 票，且宽限规则
          // 在设备上未直接放行它，说明其热度也未过 5；宽限到期时
          // 若票数仍为 0，这一支仍会把它挡掉。故 30 天内海报+背景图
          // 齐全的条目同样获得补查机会，补查仍要求任一语言真有简介，
          // 占位条目（无背景图或任何语言无简介）照样挡掉。
          needStrictCheck.push(item);
        }
      }
      if (needStrictCheck.length) {
        // 请求语言下已有简介的条目直接放行且不占补查名额：能进
        // 严格补查队列的这类条目只差票数/热度一项，简介本身就是
        // 真实条目的证据，不必再查其他语言。v3.3.20 只查英/繁/港，
        // 简介只有简中的剧（如《警是個大佬》）会在宽限到期次日被
        // 误挡；v3.3.21 让这类条目也占 48 名额，全部地区模式同日
        // 待补查条目超过 48 部时（如首播日新剧扎堆），排在后面的
        // 真实剧集会因名额被挤掉。故 v3.3.22 起直接放行不占名额，
        // 名额只约束真正需要发详情请求的条目，上限与宽限补查
        // 一致取 96，按日期倒序优先。
        const strictFetchQueue = [];
        for (const item of needStrictCheck) {
          if (item.overview) kept.push(item);
          else strictFetchQueue.push(item);
        }
        strictFetchQueue.sort((a, b) =>
          dateOf(b).localeCompare(dateOf(a)) ||
          (b.popularity || 0) - (a.popularity || 0));
        const strictToCheck = strictFetchQueue.slice(0, 96);
        const strictChecks = await Promise.all(strictToCheck.map(async item => {
          for (const lang of ["en-US", "zh-TW", "zh-HK"]) {
            try {
              const d = await Widget.tmdb.get(`/${item.media_type}/${item.id}`,
                { params: { language: lang } });
              if (d && d.overview) return true;
            } catch (e) { /* 继续查下一语言 */ }
          }
          return false;
        }));
        strictToCheck.forEach((item, i) => { if (strictChecks[i]) kept.push(item); });
      }
      if (needEnCheck.length) {
        // 补查优先序：今天及未来的条目（首播日/待播）排最前保证
        // 查到，其余宽限窗口条目按日期倒序补位；名额上限 96。
        // 2026-12-15 实测《悠长假期》在补查优先修复后仍未出现，
        // 单查 en-US 不够稳：宿主可能改写请求语言，或该条目只有
        // 繁体简介。改为依次补查 en-US、zh-TW、zh-HK 任一语言的
        // 简介；都查不到时，有背景图的按真实条目放行（占位条目
        // 通常没有背景图），无背景图的仍挡掉。
        const byPriority = (a, b) => {
          const aNow = dateOf(a) >= today ? 0 : 1;
          const bNow = dateOf(b) >= today ? 0 : 1;
          return aNow - bNow ||
            dateOf(b).localeCompare(dateOf(a)) ||
            (b.popularity || 0) - (a.popularity || 0);
        };
        needEnCheck.sort(byPriority);
        const toCheck = needEnCheck.slice(0, 96);
        const checks = await Promise.all(toCheck.map(async item => {
          for (const lang of ["en-US", "zh-TW", "zh-HK"]) {
            try {
              const d = await Widget.tmdb.get(`/${item.media_type}/${item.id}`,
                { params: { language: lang } });
              if (d && d.overview) return true;
            } catch (e) { /* 继续查下一语言 */ }
          }
          return !!item.backdrop_path;
        }));
        toCheck.forEach((item, i) => { if (checks[i]) kept.push(item); });
      }
      merged = kept;
    }
    const byDate = (a, b) => dateOf(b).localeCompare(dateOf(a)) ||
      (b.popularity || 0) - (a.popularity || 0);
    if (ranking_mode === "rating") {
      merged.sort((a, b) => (b.vote_average || 0) - (a.vote_average || 0));
    } else if (ranking_mode === "votes") {
      merged.sort((a, b) => (b.vote_count || 0) - (a.vote_count || 0));
    } else if (ranking_mode === "newest") {
      merged.sort(byDate);
    } else {
      merged.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    }

    // 中国大陆地区排除 GagaOOLala / 哔哩哔哩剧集：discover 结果
    // 不带播出平台信息，只能逐条查详情的 networks（GagaOOLala
    // 3266；哔哩哔哩主实体 1605，另有重复实体 9442/9591/9851/
    // 9852/8576 与哔哩哔哩游戏 9626 一并排除）。半截观音与 Alpha Group
    // 只有制作公司实体，已由查询层 without_companies 排除。按排序
    // 后顺序分批核对，凑满 60 条即停；详情请求失败时保留该
    // 条目（不因核对失败误杀正常国产剧）。电影已由查询层
    // without_companies 排除四家出品，不再逐条查。用户明确
    // 单选哔哩哔哩平台时只排除 GagaOOLala。
    if (with_origin_country === "CN") {
      const excludedNetworks = platform === "network:1605"
        ? [3266]
        : [3266, 1605, 9442, 9591, 9851, 9852, 8576, 9626];
      const keptCn = [];
      for (let i = 0; i < merged.length && keptCn.length < 60; i += 24) {
        const batch = merged.slice(i, i + 24);
        const flags = await Promise.all(batch.map(async item => {
          if (item.media_type !== "tv") return true;
          try {
            const d = await Widget.tmdb.get(`/tv/${item.id}`,
              { params: { language } });
            return !(d && (d.networks || []).some(
              n => excludedNetworks.includes(n.id)));
          } catch (e) { return true; }
        }));
        batch.forEach((item, j) => { if (flags[j]) keptCn.push(item); });
      }
      merged = keptCn;
    }

    const results = merged.slice(0, 60).map(item => {
      const widgetItem = createWidgetItem(item);
      widgetItem.genreTitle = getGenreTitle(item.genre_ids, item.media_type);
      widgetItem.subTitle = [item._platform, watch_region]
        .filter(Boolean).join(" · ");
      return widgetItem;
    });

    setCachedData(cacheKey, results);
    return results;
  } catch (error) {
    console.error("❌ 影视榜单加载失败:", error.message);
    return [];
  }
}

// 4. TMDB主题分类 - 完全重构版
async function loadTmdbByTheme(params = {}) {
  const {
    theme = "action",
    media_type = "all",
    sort_by = "popularity_desc",
    min_rating = "0",
    year = "",
    page = 1,
    language = "zh-CN"
  } = params;

  try {
    const cacheKey = `theme_v2_${theme}_${media_type}_${sort_by}_${min_rating}_${year}_${page}_${language}`;
    const cached = getCachedData(cacheKey);
    if (cached) return cached;


    // 主题到Genre ID的映射（电影/剧集分开）
    const THEME_GENRE_MAP = {
      action:        { movie: "28,12",      tv: "10759" },
      sci_fi:        { movie: "878,14",     tv: "10765" },
      thriller:      { movie: "53,9648",    tv: "9648" },
      romance:       { movie: "10749",      tv: "18" },
      comedy:        { movie: "35",         tv: "35" },
      horror:        { movie: "27",         tv: "9648" },
      war_history:   { movie: "10752,36",   tv: "10768" },
      family:        { movie: "10751",      tv: "10751,10762" },
      music:         { movie: "10402",      tv: "" },
      documentary:   { movie: "99",         tv: "99" },
      western:       { movie: "37",         tv: "37" },
      crime:         { movie: "80",         tv: "80" }
    };

    const genreMap = THEME_GENRE_MAP[theme];
    if (!genreMap) {
      console.error(`❌ 未知主题: ${theme}`);
      return [];
    }

    // 构建查询参数
    const buildQueryParams = (type) => {
      const genreId = genreMap[type];
      if (!genreId) return null;

      const endpoint = type === "movie" ? "/discover/movie" : "/discover/tv";

      // 排序映射
      let tmdbSort = "popularity.desc";
      if (sort_by === "popularity_desc") tmdbSort = "popularity.desc";
      else if (sort_by === "popularity_asc") tmdbSort = "popularity.asc";
      else if (sort_by === "release_date_desc") tmdbSort = type === "movie" ? "release_date.desc" : "first_air_date.desc";
      else if (sort_by === "release_date_asc") tmdbSort = type === "movie" ? "release_date.asc" : "first_air_date.asc";
      else if (sort_by === "vote_average_desc") tmdbSort = "vote_average.desc";
      else if (sort_by === "vote_count_desc") tmdbSort = "vote_count.desc";

      const queryParams = {
        language,
        page,
        with_genres: genreId,
        include_adult: false,
        sort_by: tmdbSort,
        "vote_count.gte": type === "movie" ? 50 : 20
      };

      // 最低评分过滤
      if (min_rating && min_rating !== "0") {
        queryParams["vote_average.gte"] = min_rating;
      }

      // 年份过滤
      if (year) {
        const startDate = `${year}-01-01`;
        const endDate = `${year}-12-31`;
        if (type === "movie") {
          queryParams["primary_release_date.gte"] = startDate;
          queryParams["primary_release_date.lte"] = endDate;
        } else {
          queryParams["first_air_date.gte"] = startDate;
          queryParams["first_air_date.lte"] = endDate;
        }
      }

      // 排除未上映内容（当按上映时间排序时）
      if (sort_by.includes("release_date") || sort_by.includes("air_date")) {
        const today = getBeijingDate();
        if (type === "movie") {
          queryParams["primary_release_date.lte"] = today;
        } else {
          queryParams["first_air_date.lte"] = today;
        }
      }

      return { endpoint, queryParams, type };
    };

    let allResults = [];

    // 根据 media_type 执行查询
    if (media_type === "all") {
      const movieQuery = buildQueryParams("movie");
      const tvQuery = buildQueryParams("tv");

      const requests = [];
      if (movieQuery) requests.push(movieQuery);
      if (tvQuery) requests.push(tvQuery);

      const responses = await Promise.all(
        requests.map(async (req) => {
          try {
            const pageItems = await fetchTmdbPages(req.endpoint, req.queryParams);
            return pageItems.map(item => {
              item.media_type = req.type;
              return item;
            });
          } catch (e) {
            console.error(`❌ ${req.type} 请求失败:`, e.message);
            return [];
          }
        })
      );

      allResults = responses.flat();
      // 混合排序：按热度
      allResults.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    } else {
      const query = buildQueryParams(media_type);
      if (!query) {
        console.error(`❌ 不支持的媒体类型: ${media_type}`);
        return [];
      }

      const pageItems = await fetchTmdbPages(query.endpoint, query.queryParams);
      allResults = pageItems.map(item => {
        item.media_type = media_type;
        return item;
      });
    }


    // 数据过滤与转换
    const today = getBeijingDate();
    const filteredResults = allResults.filter(item => {
      // 必须有海报和标题
      if (!item.poster_path || !(item.title || item.name)) return false;

      // 过滤无效海报
      if (item.poster_path.includes("null")) return false;

      // 日期有效性检查（排除未上映）
      const dateField = item.media_type === "movie" ? item.release_date : item.first_air_date;
      if (dateField && dateField > today) {
        return false;
      }

      return true;
    });


    if (filteredResults.length === 0) {
      return await loadThemeFallback_v2(params);
    }

    // 转换为标准 WidgetItem
    const widgetItems = filteredResults.map(item => {
      const widgetItem = createWidgetItem(item);

      // 类型标签
      widgetItem.genreTitle = getGenreTitle(item.genre_ids, item.media_type);

      // 主题标记
      widgetItem.theme = theme;
      widgetItem.source = "TMDB主题分类";

      // 评分颜色标记
      const rating = parseFloat(widgetItem.rating) || 0;
      if (rating >= 8.0) widgetItem.ratingColor = "#FFD700";
      else if (rating >= 7.0) widgetItem.ratingColor = "#90EE90";
      else if (rating >= 6.0) widgetItem.ratingColor = "#FFA500";
      else widgetItem.ratingColor = "#FF6B6B";

      // 排序信息展示
      if (sort_by.includes("popularity")) {
        widgetItem.sortInfo = `热度 ${Math.round(item.popularity || 0)}`;
      } else if (sort_by.includes("vote_average")) {
        widgetItem.sortInfo = `评分 ${rating.toFixed(1)}`;
      } else if (sort_by.includes("release_date") || sort_by.includes("air_date")) {
        const date = item.media_type === "movie" ? item.release_date : item.first_air_date;
        if (date) widgetItem.sortInfo = `${date.substring(0, 4)}年`;
      }

      // 年份 + 类型 作为 genreTitle 前缀
      const yearStr = item.media_type === "movie" 
        ? (item.release_date || "").substring(0, 4)
        : (item.first_air_date || "").substring(0, 4);

      if (yearStr && widgetItem.genreTitle) {
        widgetItem.genreTitle = `${yearStr} • ${widgetItem.genreTitle}`;
      } else if (yearStr) {
        widgetItem.genreTitle = yearStr;
      }

      return widgetItem;
    }).slice(0, CONFIG.MAX_ITEMS);

    setCachedData(cacheKey, widgetItems);
    return widgetItems;

  } catch (error) {
    console.error("❌ 主题分类主流程失败:", error.message);
    return await loadThemeFallback_v2(params);
  }
}

// 主题分类回退函数 - 简化版
async function loadThemeFallback_v2(params = {}) {
  const {
    theme = "action",
    media_type = "all",
    sort_by = "popularity_desc",
    min_rating = "0",
    year = "",
    page = 1,
    language = "zh-CN"
  } = params;

  try {

    // 简化的单genre映射（仅电影）
    const SIMPLE_GENRE_MAP = {
      action: "28", sci_fi: "878", thriller: "53",
      romance: "10749", comedy: "35", horror: "27",
      war_history: "10752", family: "10751",
      music: "10402", documentary: "99",
      western: "37", crime: "80"
    };

    const genreId = SIMPLE_GENRE_MAP[theme];
    if (!genreId) {
      console.error(`❌ 回退也不支持的主题: ${theme}`);
      return [];
    }

    const queryParams = {
      language,
      page,
      with_genres: genreId,
      include_adult: false,
      sort_by: "popularity.desc",
      "vote_count.gte": 10
    };

    if (min_rating && min_rating !== "0") {
      queryParams["vote_average.gte"] = min_rating;
    }

    if (year) {
      queryParams["primary_release_date.gte"] = `${year}-01-01`;
      queryParams["primary_release_date.lte"] = `${year}-12-31`;
    }

    // 仅请求电影端点作为回退
    const res = await Widget.tmdb.get("/discover/movie", { params: queryParams });

    if (!res.results || res.results.length === 0) {
      return [];
    }

    const results = res.results
      .filter(item => item.poster_path && item.title && !item.poster_path.includes("null"))
      .map(item => {
        item.media_type = "movie";
        const widgetItem = createWidgetItem(item);
        widgetItem.genreTitle = getGenreTitle(item.genre_ids, "movie");
        widgetItem.theme = theme;
        widgetItem.source = "TMDB主题分类(回退)";

        const yearStr = (item.release_date || "").substring(0, 4);
        if (yearStr && widgetItem.genreTitle) {
          widgetItem.genreTitle = `${yearStr} • ${widgetItem.genreTitle}`;
        } else if (yearStr) {
          widgetItem.genreTitle = yearStr;
        }

        return widgetItem;
      })
      .slice(0, CONFIG.MAX_ITEMS);

    return results;

  } catch (error) {
    console.error("❌ 主题分类回退也失败:", error.message);
    return [];
  }
}

// ==================== 全媒体中心新增功能函数 ====================

// 1. 全球热榜聚合 - 修复版（增强错误处理）
async function loadTrendHub(params = {}) {
    const { sort_by = "trakt_trending", traktType = "all", page = 1 } = params;
    const traktClientId = params.traktClientId || Widget.params?.traktClientId || "";
    if (sort_by.startsWith("trakt_") && !traktClientId) {
        return [{ id: "err", type: "text", title: "请在全局设置填写 Trakt Client ID",
                  description: "豆瓣 / B站 / Bangumi 榜单不需要填写" }];
    }

    try {
        // Trakt 榜单
        if (sort_by.startsWith("trakt_")) {
            const listType = sort_by.replace("trakt_", "");
            
            if (traktType === "all") {
                const [movies, shows] = await Promise.all([
                    fetchTraktData("movies", listType, traktClientId, page),
                    fetchTraktData("shows", listType, traktClientId, page)
                ]);
                
                const rawData = [...movies, ...shows];
                if (rawData.length === 0) {
                    return page === 1 ? await fetchTmdbFallback("movie") : [];
                }
                
                rawData.sort((a, b) => {
                    const valA = a.watchers || a.list_count || 0;
                    const valB = b.watchers || b.list_count || 0;
                    return valB - valA;
                });

                const promises = rawData.slice(0, 20).map(async (item, index) => {
                    const subject = item.show || item.movie || item;
                    if (!subject?.ids?.tmdb) return null;
                    
                    const mediaType = item.show ? "tv" : "movie";
                    const rank = (page - 1) * 20 + index + 1;
                    let stats = "";
                    
                    if (listType === "trending") stats = `🔥 ${item.watchers || 0} 人在看`;
                    else if (listType === "anticipated") stats = `❤️ ${item.list_count || 0} 人想看`;
                    else stats = `No. ${rank}`;
                    
                    stats = `[${mediaType === "tv" ? "剧" : "影"}] ${stats}`;
                    
                    return await fetchTmdbDetail(subject.ids.tmdb, mediaType, stats, subject.title);
                });
                
                return (await Promise.all(promises)).filter(Boolean);
            } else {
                const rawData = await fetchTraktData(traktType, listType, traktClientId, page);
                if (!rawData || rawData.length === 0) {
                    return page === 1 ? await fetchTmdbFallback(traktType === "shows" ? "tv" : "movie") : [];
                }

                const promises = rawData.slice(0, 20).map(async (item, index) => {
                    const subject = item.show || item.movie || item;
                    if (!subject?.ids?.tmdb) return null;
                    
                    const mediaType = traktType === "shows" ? "tv" : "movie";
                    const rank = (page - 1) * 20 + index + 1;
                    let stats = "";
                    
                    if (listType === "trending") stats = `🔥 ${item.watchers || 0} 人在看`;
                    else if (listType === "anticipated") stats = `❤️ ${item.list_count || 0} 人想看`;
                    else stats = `No. ${rank}`;
                    
                    return await fetchTmdbDetail(subject.ids.tmdb, mediaType, stats, subject.title);
                });
                
                return (await Promise.all(promises)).filter(Boolean);
            }
        }

        // 豆瓣榜单
        if (sort_by.startsWith("db_")) {
            let tag = "热门", type = "tv";
            if (sort_by === "db_tv_cn") { tag = "国产剧"; type = "tv"; }
            else if (sort_by === "db_variety") { tag = "综艺"; type = "tv"; }
            else if (sort_by === "db_movie") { tag = "热门"; type = "movie"; }
            else if (sort_by === "db_tv_us") { tag = "美剧"; type = "tv"; }
            else if (sort_by === "db_top250") { tag = "电影Top250"; type = "movie"; } // 新增TOP250
            
            return await fetchDoubanAndMap(tag, type, page);
        }

        // B站榜单
        if (sort_by.startsWith("bili_")) {
            const type = sort_by === "bili_cn" ? 4 : 1;
            return await fetchBilibiliRank(type, page);
        }

        // Bangumi 每日放送
        if (sort_by === "bgm_daily") {
            if (page > 1) return [];
            return await fetchBangumiDaily();
        }

        return [{ id: "err", type: "text", title: "未知数据源" }];
        
    } catch (error) {
        console.error("❌ 全球热榜聚合错误:", error.message);
        return [{ id: "err", type: "text", title: "数据获取失败", description: "请检查网络连接或稍后重试" }];
    }
}

// 更新fetchDoubanAndMap函数以修复豆瓣连接问题和日期问题 - 修复版
async function fetchDoubanAndMap(tag, type, page) {
    const start = (page - 1) * 20;

    try {

        const doubanAPI = `https://m.douban.com/rexxar/api/v2/subject_collection/`;

        const doubanCollectionMap = {
            "热门电影": "movie_weekly_best",
            "电影Top250": "movie_top250",
            "国产剧": "tv_domestic",
            "综艺": "tv_variety_show",
            "美剧": "tv_american"
        };

        const collectionName = doubanCollectionMap[tag] || "movie_weekly_best";
        const url = `${doubanAPI}${collectionName}/items`;


        const response = await Widget.http.get(url, {
            params: {
                os: "ios",
                for_mobile: 1,
                start: start,
                count: 20,
                loc_id: 0,
                _: Date.now()
            },
            headers: {
                "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1",
                "Referer": "https://m.douban.com/",
                "Accept": "application/json, text/plain, */*",
                "Accept-Language": "zh-CN,zh;q=0.9",
                "Origin": "https://m.douban.com",
                "Connection": "keep-alive"
            },
            timeout: 10000
        });


        if (!response || !response.data) {
            console.error("❌ 豆瓣API响应为空");
            return await fetchDoubanTMDBFallback(tag, type, page);
        }

        const data = response.data;
        const list = data.subject_collection_items || [];

        if (list.length === 0) {
            return await fetchDoubanTMDBFallback(tag, type, page);
        }


        const promises = list.map(async (item, i) => {
            const title = item.title || item.name || "未知标题";

            // 提取日期
            let releaseDate = "";
            let year = "";

            if (item.pubdate && Array.isArray(item.pubdate) && item.pubdate.length > 0) {
                const dateMatch = item.pubdate[0].match(/(\d{4}-\d{2}-\d{2})/);
                if (dateMatch) {
                    releaseDate = dateMatch[1];
                    year = releaseDate.substring(0, 4);
                } else {
                    const yearMatch = item.pubdate[0].match(/(\d{4})/);
                    if (yearMatch) {
                        year = yearMatch[1];
                        releaseDate = `${year}-01-01`;
                    }
                }
            } else if (item.release_date) {
                releaseDate = item.release_date;
                year = releaseDate.substring(0, 4);
            } else if (item.year) {
                year = String(item.year);
                releaseDate = `${year}-01-01`;
            } else if (item.card_subtitle) {
                const yearMatch = item.card_subtitle.match(/(\d{4})/);
                if (yearMatch) {
                    year = yearMatch[1];
                    releaseDate = `${year}-01-01`;
                }
            }

            const rating = item.rating?.value || 0;
            const genres = item.genres || [];
            const genreText = genres.slice(0, 2).join("•");

            // 豆瓣原始海报
            const doubanPoster = item.cover?.url || item.pic?.normal || "";
            const doubanBackdrop = item.pic?.large || item.cover?.url || "";

            // 尝试匹配TMDB，使用TMDB数据构造标准格式
            try {
                const tmdb = await searchTmdb(title, type);
                if (tmdb) {
                    const tmdbDate = tmdb.first_air_date || tmdb.release_date || "";
                    const tmdbYear = tmdbDate ? tmdbDate.substring(0, 4) : year;
                    const finalDate = tmdbDate || releaseDate;

                    const tmdbGenreIds = tmdb.genre_ids || [];
                    const tmdbGenreText = getGenreTitle(tmdbGenreIds, type === "movie" ? "movie" : "tv");
                    const finalGenreText = tmdbGenreText || genreText;

                    const posterPath = tmdb.poster_path 
                        ? `https://image.tmdb.org/t/p/w500${tmdb.poster_path}` 
                        : doubanPoster;
                    const backdropPath = tmdb.backdrop_path 
                        ? `https://image.tmdb.org/t/p/w1280${tmdb.backdrop_path}` 
                        : doubanBackdrop;

                    // 返回标准格式，与 createWidgetItemWithoutCDN 完全一致
                    return {
                        id: String(tmdb.id),
                        type: "tmdb",
                        title: tmdb.name || tmdb.title || title,
                        genreTitle: finalGenreText,
                        rating: tmdb.vote_average || rating || 0,
                        description: tmdb.overview || item.overview || item.card_subtitle || "",
                        releaseDate: finalDate,
                        posterPath: posterPath,
                        coverUrl: posterPath,
                        backdropPath: backdropPath,
                        mediaType: type === "movie" ? "movie" : "tv",
                        popularity: tmdb.popularity || 0,
                        voteCount: tmdb.vote_count || 0,
                        link: null,
                        duration: 0,
                        durationText: "",
                        episode: 0,
                        childItems: []
                    };
                }
            } catch (tmdbError) {
                console.warn(`TMDB匹配失败: ${title}`, tmdbError.message);
            }

            // TMDB匹配失败，用豆瓣数据构造标准格式
            return {
                id: `db_${item.id || i}`,
                type: "tmdb",
                title: title,
                genreTitle: genreText,
                rating: rating || 0,
                description: item.overview || item.card_subtitle || "",
                releaseDate: releaseDate,
                posterPath: doubanPoster,
                coverUrl: doubanPoster,
                backdropPath: doubanBackdrop,
                mediaType: type === "movie" ? "movie" : "tv",
                popularity: 0,
                voteCount: 0,
                link: null,
                duration: 0,
                durationText: "",
                episode: 0,
                childItems: []
            };
        });

        const results = await Promise.all(promises);
        const validResults = results.filter(Boolean);
        return validResults;

    } catch (e) {
        console.error("❌ 豆瓣榜单连接失败:", e.message);
        return await fetchDoubanTMDBFallback(tag, type, page);
    }
}


async function fetchDoubanTMDBFallback(tag, type, page) {

    try {
        const tagToParams = {
            "热门电影": { endpoint: "/movie/popular", genre: "", region: "CN" },
            "电影Top250": { endpoint: "/movie/top_rated", genre: "", region: "CN", vote_count_gte: 1000 },
            "国产剧": { endpoint: "/discover/tv", genre: "", region: "CN", with_original_language: "zh" },
            "综艺": { endpoint: "/discover/tv", genre: "10764", region: "CN" },
            "美剧": { endpoint: "/discover/tv", genre: "", region: "US" }
        };

        const params = tagToParams[tag] || tagToParams["热门电影"];

        const queryParams = {
            language: "zh-CN",
            page: page,
            sort_by: "popularity.desc"
        };

        if (params.region) {
            queryParams.with_origin_country = params.region;
        }

        if (params.genre) {
            queryParams.with_genres = params.genre;
        }

        if (params.vote_count_gte) {
            queryParams["vote_count.gte"] = params.vote_count_gte;
        }

        if (params.with_original_language) {
            queryParams.with_original_language = params.with_original_language;
        }


        const response = await Widget.tmdb.get(params.endpoint, {
            params: queryParams
        });

        if (!response || !response.results || response.results.length === 0) {
            return [];
        }

        const results = response.results.map((item, index) => {
            const title = item.title || item.name || "未知标题";
            const releaseDate = item.release_date || item.first_air_date || "";
            const year = releaseDate ? releaseDate.substring(0, 4) : "";
            const genreIds = item.genre_ids || [];
            const genreText = getGenreTitle(genreIds, type === "movie" ? "movie" : "tv");
            const rating = item.vote_average || 0;
            const posterPath = item.poster_path ? `https://image.tmdb.org/t/p/w500${item.poster_path}` : "";
            const backdropPath = item.backdrop_path ? `https://image.tmdb.org/t/p/w1280${item.backdrop_path}` : "";

            // 返回标准格式，与 createWidgetItemWithoutCDN 完全一致
            return {
                id: String(item.id),
                type: "tmdb",
                title: title,
                genreTitle: genreText,
                rating: rating,
                description: item.overview || "",
                releaseDate: releaseDate,
                posterPath: posterPath,
                coverUrl: posterPath,
                backdropPath: backdropPath,
                mediaType: type === "movie" ? "movie" : "tv",
                popularity: item.popularity || 0,
                voteCount: item.vote_count || 0,
                link: null,
                duration: 0,
                durationText: "",
                episode: 0,
                childItems: []
            };
        });

        return results;

    } catch (fallbackError) {
        console.error("❌ TMDB回退也失败:", fallbackError.message);
        return [];
    }
}


async function fetchTraktData(type, list, clientId, page) {
    try {
        const res = await Widget.http.get(`https://api.trakt.tv/${type}/${list}?limit=20&page=${page}`, {
            headers: {
                "Content-Type": "application/json",
                "trakt-api-version": "2",
                "trakt-api-key": clientId
            }
        });
        return res.data || [];
    } catch (e) {
        console.error(`Trakt ${type}/${list} 错误:`, e.message);
        return [];
    }
}

// 3. 我的片单 / Trakt 追剧日历（内置 Key 版，输出格式兼容「Trakt 追剧日历 免key版」）
async function loadTraktProfile(params = {}) {
    const { section, updateSort = "future_first", type = "all", page = 1 } = params;
    const traktUser = params.traktUser || Widget.params?.traktUser || "";
    const traktClientId = params.traktClientId || Widget.params?.traktClientId || "";
    if (!traktClientId) {
        return [{ id: "trakt_prompt", type: "text", title: "🔗 Trakt 片单",
                  description: "请在全局设置中填写 Trakt Client ID" }];
    }

    if (!traktUser) {
        return [{
            id: "trakt_prompt",
            type: "text",
            title: "🔗 Trakt 追剧日历",
            description: "请在全局设置中填写 Trakt 用户名以使用此功能"
        }];
    }

    // === A. 追剧日历 (Updates) ===
    if (section === "updates") {
        return await loadUpdatesLogic(traktUser, traktClientId, updateSort, page);
    }

    // === B. 常规列表（待看 / 收藏 / 历史） ===
    let rawItems = [];
    const sortType = "added,desc";

    if (type === "all") {
        const [movies, shows] = await Promise.all([
            fetchTraktList(section, "movies", sortType, page, traktUser, traktClientId),
            fetchTraktList(section, "shows", sortType, page, traktUser, traktClientId)
        ]);
        rawItems = [...movies, ...shows];
    } else {
        rawItems = await fetchTraktList(section, type, sortType, page, traktUser, traktClientId);
    }

    rawItems.sort((a, b) => new Date(getItemTime(b, section)) - new Date(getItemTime(a, section)));

    if (!rawItems || rawItems.length === 0) {
        return page === 1 ? [{ id: "empty", type: "text", title: "列表为空" }] : [];
    }

    const promises = rawItems.map(async (item) => {
        const subject = item.show || item.movie || item;
        if (!subject?.ids?.tmdb) return null;
        let subInfo = "";
        const timeStr = getItemTime(item, section);
        if (timeStr) subInfo = timeStr.split('T')[0];
        if (type === "all") subInfo = `[${item.show ? "剧" : "影"}] ${subInfo}`;
        return await fetchTraktTmdbDetail(subject.ids.tmdb, item.show ? "tv" : "movie", subInfo, subject.title);
    });
    return (await Promise.all(promises)).filter(Boolean);
}

// Trakt 列表专用 TMDB 详情（免key版输出格式：genreTitle=类型名, releaseDate=完整日期, year 字段）
async function fetchTraktTmdbDetail(id, type, subInfo, originalTitle) {
    try {
        const d = await Widget.tmdb.get(`/${type}/${id}`, { params: { language: "zh-CN" } });

        const fullDate = d.first_air_date || d.release_date || "";
        const year = fullDate.substring(0, 4);
        const genre = d.genres && d.genres.length > 0 ? d.genres[0].name : "影视";

        return {
            id: String(d.id), tmdbId: d.id, type: "tmdb", mediaType: type,
            title: d.name || d.title || originalTitle,
            genreTitle: genre,
            subTitle: "",
            releaseDate: fullDate,
            year: year,
            description: `记录时间: ${subInfo}\n${d.overview || "暂无简介"}`,
            posterPath: d.poster_path ? `https://image.tmdb.org/t/p/w500${d.poster_path}` : ""
        };
    } catch (e) { return null; }
}

// ==========================================
// 追剧日历逻辑（免key版格式：genreTitle=类型, releaseDate=年/S季•E集/月.日）
// ==========================================

async function loadUpdatesLogic(user, clientId, sort, page) {
    const url = `https://api.trakt.tv/users/${user}/watched/shows?extended=noseasons&limit=100`;
    try {
        const res = await Widget.http.get(url, {
            headers: {
                "Content-Type": "application/json",
                "trakt-api-version": "2",
                "trakt-api-key": clientId
            }
        });
        const data = res.data || [];
        if (data.length === 0) return [{ id: "empty", type: "text", title: "无观看记录" }];

        const enrichedShows = await Promise.all(data.slice(0, 60).map(async (item) => {
            if (!item.show?.ids?.tmdb) return null;
            const tmdb = await fetchTmdbShowDetails(item.show.ids.tmdb);
            if (!tmdb) return null;

            const nextAir = tmdb.next_episode_to_air?.air_date;
            const lastAir = tmdb.last_episode_to_air?.air_date;
            const sortDate = nextAir || lastAir || "1970-01-01";
            const today = new Date().toISOString().split('T')[0];
            const isFuture = sortDate >= today;

            return {
                trakt: item, tmdb: tmdb,
                sortDate: sortDate,
                isFuture: isFuture,
                watchedDate: item.last_watched_at
            };
        }));

        const valid = enrichedShows.filter(Boolean);

        if (sort === "future_first") {
            const futureShows = valid.filter(s => s.isFuture && s.tmdb.next_episode_to_air);
            const pastShows = valid.filter(s => !s.isFuture || !s.tmdb.next_episode_to_air);
            futureShows.sort((a, b) => new Date(a.sortDate) - new Date(b.sortDate));
            pastShows.sort((a, b) => new Date(b.sortDate) - new Date(a.sortDate));
            valid.length = 0;
            valid.push(...futureShows, ...pastShows);
        } else if (sort === "air_date_desc") {
            valid.sort((a, b) => new Date(b.sortDate) - new Date(a.sortDate));
        } else {
            valid.sort((a, b) => new Date(b.watchedDate) - new Date(a.watchedDate));
        }

        const start = (page - 1) * 15;
        return valid.slice(start, start + 15).map(item => {
            const d = item.tmdb;
            let displayStr = "暂无排期";
            let yearStr = "";
            let epData = d.next_episode_to_air || d.last_episode_to_air;

            let genreStr = d.genres && d.genres.length > 0 ? d.genres[0].name : "剧集";

            if (epData) {
                const airDate = epData.air_date;
                yearStr = airDate.substring(0, 4);

                const month = parseInt(airDate.substring(5, 7), 10);
                const day = parseInt(airDate.substring(8, 10), 10);

                const s = epData.season_number;
                const e = epData.episode_number;

                // 免key版拼接格式：年/S季•E集/月.日
                displayStr = `${yearStr}/S${s}•E${e}/${month}.${day}`;
            }

            return {
                id: String(d.id),
                tmdbId: d.id,
                type: "tmdb",
                mediaType: "tv",
                title: d.name,
                genreTitle: genreStr,
                subTitle: "",
                releaseDate: displayStr,
                year: yearStr,
                posterPath: d.poster_path ? `https://image.tmdb.org/t/p/w500${d.poster_path}` : "",
                description: `上次观看: ${(item.watchedDate || "").split("T")[0] || "未知"}\n${d.overview || "暂无简介"}`
            };
        });
    } catch (e) {
        console.error("Trakt 更新错误:", e);
        return [{ id: "err", type: "text", title: "Trakt 连接失败", description: "请检查网络或用户名" }];
    }
}

// ==========================================
// 通用列表获取逻辑（收藏列表走 favorites 端点，与免key版一致）
// ==========================================

async function fetchTraktList(section, type, sort, page, user, clientId) {
    const limit = 20;
    let url = "";

    if (section === "collection") {
        url = `https://api.trakt.tv/users/${user}/favorites/${type}?extended=full&page=${page}&limit=${limit}`;
    } else {
        url = `https://api.trakt.tv/users/${user}/${section}/${type}?extended=full&page=${page}&limit=${limit}`;
    }

    try {
        const res = await Widget.http.get(url, {
            headers: {
                "Content-Type": "application/json",
                "trakt-api-version": "2",
                "trakt-api-key": clientId
            }
        });
        return Array.isArray(res.data) ? res.data : [];
    } catch (e) { return []; }
}

function getItemTime(item, section) {
    if (section === "watchlist") return item.listed_at;
    if (section === "history") return item.watched_at;
    if (section === "collection") return item.listed_at;
    return item.created_at || "1970-01-01";
}

async function fetchTmdbShowDetails(id) {
    try {
        return await Widget.tmdb.get(`/tv/${id}`, { params: { language: "zh-CN" } });
    } catch (e) {
        console.error("TMDB 剧集详情错误:", e);
        return null;
    }
}

function getItemTime(item, section) {
    if (section === "watchlist") return item.listed_at;
    if (section === "history") return item.watched_at;
    if (section === "collection") return item.collected_at;
    return item.created_at || "1970-01-01";
}

// 4. 动漫权威榜单 - 修复版（增强错误处理）
async function loadAnimeRanking(params = {}) {
    const { sort_by = "anilist_trending", page = 1 } = params;

    try {
        // AniList 榜单
        if (sort_by.startsWith("anilist_")) {
            const listType = sort_by.replace("anilist_", "");
            
            const sortMap = {
                "trending": "TRENDING_DESC",
                "popular": "POPULARITY_DESC",
                "score": "SCORE_DESC",
                "updated": "UPDATED_AT_DESC",
                "upcoming": "START_DATE_DESC"
            };
            
            const sortParam = sortMap[listType] || "TRENDING_DESC";
            return await loadAniListRanking(sortParam, page);
        }
        
        // MAL 榜单
        else if (sort_by.startsWith("mal_")) {
            const listType = sort_by.replace("mal_", "");
            
            const filterMap = {
                "airing": "airing",
                "all": "all",
                "movie": "movie",
                "upcoming": "upcoming"
            };
            
            const filterParam = filterMap[listType] || "airing";
            return await loadMalRanking(filterParam, page);
        }

        return [{ id: "err", type: "text", title: "未知榜单源" }];
        
    } catch (error) {
        console.error("❌ 动漫榜单错误:", error.message);
        return [{ id: "err", type: "text", title: "动漫榜单获取失败", description: "请稍后重试" }];
    }
}

// 更新AniList查询函数 - 修复版
async function loadAniListRanking(sort, page) {
    const perPage = 20;
    const query = `
    query ($page: Int, $perPage: Int) {
      Page (page: $page, perPage: $perPage) {
        media (sort: ${sort}, type: ANIME) {
          title { native romaji english }
          coverImage { large }
          averageScore
          description
          seasonYear
        }
      }
    }
    `;

    try {
        const res = await Widget.http.post("https://graphql.anilist.co", {
            query: query,
            variables: { page, perPage }
        }, {
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            }
        });

        const data = res.data?.data?.Page?.media || [];
        if (data.length === 0) return [];

        const promises = data.map(async (media) => {
            const searchQ = media.title.native || media.title.romaji;
            const tmdbItem = await searchTmdbBestMatch(searchQ, media.title.english, "tv");

            if (!tmdbItem) return null;

            return buildItem({
                id: tmdbItem.id || `anilist_${Date.now()}`,
                tmdbId: tmdbItem.id,
                type: "tv",
                title: tmdbItem.name || tmdbItem.title || searchQ,
                year: String(media.seasonYear || (tmdbItem.first_air_date || "").substring(0, 4)),
                poster: tmdbItem.poster_path,
                backdrop: tmdbItem.backdrop_path,
                rating: (media.averageScore / 10).toFixed(1),
                genreText: getGenreText(tmdbItem.genre_ids, true),
                subTitle: `AniList ${(media.averageScore / 10).toFixed(1)}`,
                desc: tmdbItem.overview || media.description || "",
                isAnime: true
            });
        });

        const results = await Promise.all(promises);
        return results.filter(Boolean);
    } catch (e) {
        console.error("AniList 错误:", e);
        return [{ id: "err", type: "text", title: "AniList 连接失败" }];
    }
}

async function loadMalRanking(filter, page) {
    const baseUrl = "https://api.jikan.moe/v4/top/anime";
    let apiParams = { page: page };

    if (filter === "airing") apiParams.filter = "airing";
    else if (filter === "movie") apiParams.type = "movie";
    else if (filter === "upcoming") apiParams.filter = "upcoming";

    try {
        const res = await Widget.http.get(baseUrl, { params: apiParams });
        if (res.statusCode === 429) {
            return [{ id: "err", type: "text", title: "MAL 请求过快，请稍后重试" }];
        }

        const data = res.data?.data || [];

        const promises = data.map(async (item) => {
            const searchQ = item.title_japanese || item.title;
            const mediaType = item.type === "Movie" ? "movie" : "tv";
            const tmdbItem = await searchTmdbBestMatch(searchQ, item.title_english, mediaType);

            if (!tmdbItem) return null;

            return buildItem({
                id: tmdbItem.id || `mal_${Date.now()}`,
                tmdbId: tmdbItem.id,
                type: mediaType,
                title: tmdbItem.name || tmdbItem.title || searchQ,
                year: String(item.year || (tmdbItem.first_air_date || "").substring(0, 4)),
                poster: tmdbItem.poster_path,
                backdrop: tmdbItem.backdrop_path,
                rating: item.score || 0,
                genreText: getGenreText(tmdbItem.genre_ids, true),
                subTitle: `MAL ${item.score || "-"}`,
                desc: tmdbItem.overview || item.synopsis || "",
                isAnime: true
            });
        });

        const results = await Promise.all(promises);
        return results.filter(Boolean);
    } catch (e) {
        console.error("MAL 错误:", e);
        return [{ id: "err", type: "text", title: "MAL 连接失败" }];
    }
}

// ==================== 第三方数据源辅助函数 ====================

async function fetchBilibiliRank(type, page) {
    try {
        const res = await Widget.http.get(`https://api.bilibili.com/pgc/web/rank/list?day=3&season_type=${type}`, {
            headers: {
                "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
                "Referer": "https://www.bilibili.com/"
            }
        });
        
        const fullList = res.data?.result?.list || res.data?.data?.list || [];
        const pageSize = 15;
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        
        if (start >= fullList.length) return [];
        const list = fullList.slice(start, end);

        const promises = list.map(async (item, i) => {
            const rank = start + i + 1;
            const cleanName = cleanTitle(item.title);
            
            const tmdbItem = await searchTmdbBestMatch(cleanName, item.title, "tv");
            
            let finalItem = {
                id: tmdbItem ? String(tmdbItem.id) : `bili_${rank}`,
                type: "tmdb",
                mediaType: "tv",
                title: `${rank}. ${item.title}`,
                subTitle: item.new_ep?.index_show || "热播中",
                posterPath: item.cover
            };
            
            if (tmdbItem) {
                finalItem.tmdbId = tmdbItem.id;
                finalItem.posterPath = tmdbItem.poster_path ? `https://image.tmdb.org/t/p/w500${tmdbItem.poster_path}` : item.cover;
                finalItem.backdropPath = tmdbItem.backdrop_path ? `https://image.tmdb.org/t/p/w780${tmdbItem.backdrop_path}` : "";
                
                const year = (tmdbItem.first_air_date || "").substring(0, 4);
                const genreText = getGenreText(tmdbItem.genre_ids, true);
                finalItem.genreTitle = [year, genreText].filter(Boolean).join(" • ");
                finalItem.description = tmdbItem.overview;
                finalItem.rating = tmdbItem.vote_average?.toFixed(1);
            }
            
            return finalItem;
        });
        
        return await Promise.all(promises);
    } catch (e) {
        return [{ id: "err", type: "text", title: "B站连接失败" }];
    }
}

async function fetchBangumiDaily() {
    try {
        const res = await Widget.http.get("https://api.bgm.tv/calendar");
        const data = res.data || [];
        const dayId = (new Date().getDay() || 7);
        const items = data.find(d => d.weekday.id === dayId)?.items || [];

        const promises = items.slice(0, 20).map(async (item) => {
            const name = item.name_cn || item.name;
            const tmdbItem = await searchTmdbBestMatch(name, item.name, "tv");
            
            let finalItem = {
                id: tmdbItem ? String(tmdbItem.id) : `bgm_${item.id}`,
                type: "tmdb",
                mediaType: "tv",
                title: name,
                subTitle: item.name,
                posterPath: item.images?.large
            };
            
            if (tmdbItem) {
                finalItem.tmdbId = tmdbItem.id;
                finalItem.posterPath = tmdbItem.poster_path ? `https://image.tmdb.org/t/p/w500${tmdbItem.poster_path}` : item.images?.large;
                finalItem.backdropPath = tmdbItem.backdrop_path ? `https://image.tmdb.org/t/p/w780${tmdbItem.backdrop_path}` : "";
                
                const year = (tmdbItem.first_air_date || "").substring(0, 4);
                const genreText = getGenreText(tmdbItem.genre_ids, true);
                finalItem.genreTitle = [year, genreText].filter(Boolean).join(" • ");
                finalItem.description = tmdbItem.overview || item.summary || "";
                finalItem.rating = tmdbItem.vote_average?.toFixed(1);
            }
            
            return finalItem;
        });
        
        return await Promise.all(promises);
    } catch (e) {
        return [{ id: "err", type: "text", title: "Bangumi 连接失败" }];
    }
}

async function fetchTmdbFallback(type) {
    try {
        const r = await Widget.tmdb.get(`/trending/${type}/day`, { params: { language: "zh-CN" } });
        return (r.results || []).slice(0, 15).map(item => {
            const year = (item.first_air_date || item.release_date || "").substring(0, 4);
            const genreText = getGenreText(item.genre_ids);
            return buildItem({
                id: item.id,
                tmdbId: item.id,
                type: type,
                title: item.name || item.title,
                year: year,
                genreText: genreText,
                poster: item.poster_path,
                subTitle: "TMDB Trending"
            });
        });
    } catch (e) {
        return [{ id: "err", type: "text", title: "TMDB 备用源失败" }];
    }
}
