import { defineConfig, type DefaultTheme } from 'vitepress'

export const en = defineConfig({
  lang: 'en-US',
  title: "HINATA Go Manual",
  description: "While connecting via HINATA AimeIO, turns your mobile phone into a card reader or QR code scanner for arcade games, and can be used with various other devices.",

  themeConfig: {
    nav: [
      { text: 'HINATA Card Reader Device', link: 'https://hinata.neri.moe' },
      { text: 'GitHub', link: 'https://github.com/Project-HINATA/hinata_go' }
    ],

    sidebar: [
      {
        text: 'Quick Start',
        collapsed: false,
        items: [
          {text: 'Getting Started', link: '/en/quickstart'},
        ]
        
      },
      {
        text: 'Features',
        collapsed: false,
        items: [
              { text: 'Read Card Information', link: '/en/features/read-card-info' },
              { text: 'Connect to Arcade Games as a Card Reader', link: '/en/features/game-connection' },
              { text: 'Configure & Update HINATA Card Reader', link: '/en/features/hinata-card-reader' },
              { text: 'Card Management', link: '/en/features/cards' }
            ]
        }
    ],

    docFooter: {
      prev: 'Previous',
      next: 'Next'
    },

    outline: {
      label: 'Page Navigation'
    },

    lastUpdated: {
      text: 'Last updated on',
      formatOptions: {
        dateStyle: 'short',
        timeStyle: 'medium'
      }
    },

    langMenuLabel: 'Multi-language',
    returnToTopLabel: 'Back to top',
    sidebarMenuLabel: 'Menu',
    darkModeSwitchLabel: 'Theme',
    lightModeSwitchTitle: 'Switch to light mode',
    darkModeSwitchTitle: 'Switch to dark mode'
  }
})
