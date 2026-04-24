import { defineConfig, type DefaultTheme } from 'vitepress'

export const zh = defineConfig({
  lang: 'zh-Hans',
  title: "HINATA Go 使用文档",
  description: "配合 HINATA AimeIO 让你的手机变成刷卡器或扫码游玩家用街机游戏，并可以与各种其他设备协同使用。",

  themeConfig: {
    nav: [
      { text: 'HINATA 读卡器设备', link: 'https://hinata.neri.moe' },
      { text: 'GitHub', link: 'https://github.com/Project-HINATA/hinata_go' }
    ],

    sidebar: [
      {
        text: '快速开始',
        collapsed: false,
        items: [
          {text: '开始使用', link: '/quickstart'},
        ]
        
      },
      {
        text: '功能',
        collapsed: false,
        items: [
              { text: '读取卡片信息', link: '/features/read-card-info' },
              { text: '连接游戏作为读卡器', link: '/features/game-connection' },
              { text: 'HINATA 读卡器配置 & 更新', link: '/features/hinata-card-reader' },
              { text: '卡片管理', link: '/features/cards' }
            ]
        }
    ],

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    outline: {
      label: '页面导航'
    },

    lastUpdated: {
      text: '最后更新于',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium'
      }
    },

    langMenuLabel: '多语言',
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '主题',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式'
  }
})