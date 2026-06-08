import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'P2P.me SDK',
  description: 'Build peer-to-peer payment apps with KYC, reputation, and order management',
  markdown: {
    linkChecker: {
      ignore: [
        'http://localhost:5173',
      ],
    },
  },
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Implementation', link: '/flows/setup' },
      { text: 'Reference', link: '/reference/orders' },
      { text: 'FAQ', link: '/faq/' },
    ],
    sidebar: {
      '/getting-started/': [
        {
          text: 'Real User Journey',
          items: [
            { text: '🚀 Quick Start', link: '/getting-started/quick-start' },
            { text: 'Overview', link: '/getting-started/overview' },
            { text: 'Phase 1: First Order', link: '/getting-started/first-order' },
            { text: 'Phase 2: KYC Verification', link: '/getting-started/kyc' },
            { text: 'Phase 3: Build Reputation', link: '/getting-started/reputation' },
          ],
        },
      ],
      '/flows/': [
        {
          text: 'Quick Start',
          items: [
            { text: 'Setup & Connect', link: '/flows/setup' },
            { text: 'First Query', link: '/flows/first-query' },
          ],
        },
        {
          text: 'Operations',
          items: [
            { text: 'Sell', link: '/flows/sell' },
            { text: 'Send', link: '/flows/pay' },
            { text: 'Buy', link: '/flows/buy-first' },
          ],
        },
        {
          text: 'Advanced',
          items: [
            { text: 'KYC', link: '/flows/kyc' },
            { text: 'Reputation', link: '/flows/reputation' },
            { text: 'React', link: '/flows/react' },
          ],
        },
        {
          text: 'Help',
          items: [
            { text: 'Troubleshooting', link: '/flows/troubleshooting' },
          ],
        },
      ],
      '/reference/': [
        {
          text: 'API Reference',
          items: [
            { text: '⚙️ Environment Setup', link: '/reference/environments' },
            { text: 'Orders', link: '/reference/orders' },
            { text: 'Profile', link: '/reference/profile' },
            { text: 'Prices', link: '/reference/prices' },
            { text: 'ZK KYC', link: '/reference/zkkyc' },
            { text: 'Fraud Engine', link: '/reference/fraud-engine' },
          ],
        },
      ],
      '/faq/': [
        {
          text: 'FAQ',
          items: [
            { text: 'Common Questions', link: '/faq/' },
          ],
        },
      ],
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/p2pdotme/p2pdotme-sdk' },
    ],
  },
})
