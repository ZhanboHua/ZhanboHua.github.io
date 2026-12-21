import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    url: "https://zhanbohua.github.io/",
    title: "StellarStay",
    description:
      "Zhanbo Hua's notes on data, AI, engineering, and ideas worth keeping.",
    author: "Zhanbo Hua",
    profile: "https://github.com/ZhanboHua",
    ogImage: "default-og.png",
    lang: "en",
    timezone: "Asia/Shanghai",
    dir: "ltr",
  },
  posts: {
    perPage: 8,
    perIndex: 6,
    scheduledPostMargin: 15 * 60 * 1000,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: {
      enabled: false,
    },
    search: "pagefind",
  },
  socials: [
    { name: "scholar", label: "Google Scholar", handle: "Zhanbo Hua", url: "https://scholar.google.com/citations?hl=en&user=DQXGJDYAAAAJ" },
    { name: "x", label: "X", handle: "@zhanbohua", url: "https://x.com/zhanbohua" },
    { name: "github", label: "GitHub", handle: "ZhanboHua", url: "https://github.com/ZhanboHua" },
    { name: "linkedin", label: "LinkedIn", handle: "Zane Hua", url: "https://www.linkedin.com/in/zane-hua-b50603376/" },
    { name: "wechat", label: "WeChat", handle: "Zhanbo_Hua", url: "/about/#wechat", copyable: true },
    { name: "mail", label: "Email", handle: "huazhanbo@gmail.com", url: "mailto:huazhanbo@gmail.com", copyable: true },
  ],
  shareLinks: [
    { name: "x", url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "mail", url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
