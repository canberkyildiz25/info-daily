import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
  // Eski adıyla kalan teknoloji yazıları
      { source: '/technology/how-to-speed-up-your-computer', destination: '/technology/how-to-speed-up-your-slow-computer-in-10-minutes', permanent: true },
      { source: '/technology/how-to-protect-your-privacy-online', destination: '/technology/how-to-protect-your-privacy-online-in-2026', permanent: true },
      { source: '/technology/best-password-managers-in-2025', destination: '/technology/best-password-managers-to-keep-your-accounts-safe', permanent: true },
      // İncelemesi yayımlanmış kaynaklardan yeniden yazıldı; eski slug elde test vaat ediyordu
      { source: '/technology/logitech-mobi-fold-review-is-this-ultra-compact-travel-mouse-worth-it', destination: '/technology/logitech-mobi-fold-what-the-specs-and-reviews-say', permanent: true },
      // Yayından kaldırıldı: yazı, hiç yapılmamış bir ilk elden testi anlatıyordu
      { source: '/technology/testing-apples-new-siri-ai-assistant-does-it-actually-work', destination: '/category/technology', permanent: true },
      // Beş ayrı "en iyi AI aracı" listesi tek bir yazıda birleşti
      { source: '/technology/best-ai-tools-2025', destination: '/technology/the-ai-tools-actually-worth-paying-for-in-2026', permanent: true },
      { source: '/technology/best-ai-tools-for-everyday-life-2026', destination: '/technology/the-ai-tools-actually-worth-paying-for-in-2026', permanent: true },
      { source: '/technology/best-free-ai-tools-in-2025', destination: '/technology/the-ai-tools-actually-worth-paying-for-in-2026', permanent: true },
      { source: '/technology/the-best-free-ai-tools-you-should-be-using-right-now', destination: '/technology/the-ai-tools-actually-worth-paying-for-in-2026', permanent: true },
      { source: '/technology/the-best-ai-tools-for-students-in-2026', destination: '/technology/the-ai-tools-actually-worth-paying-for-in-2026', permanent: true },
      // İş kategorisi kapandı; istihdam yazısı da Kasım 2026'da kaldırıldı
      { source: '/business/how-ai-is-changing-your-job', destination: '/technology/the-ai-tools-actually-worth-paying-for-in-2026', permanent: true },
      { source: '/business/ai-and-job-displacement-in-2026-what-the-data-shows-about-automation-in-the-workplace', destination: '/technology/the-ai-tools-actually-worth-paying-for-in-2026', permanent: true },
      // Siri kümesi: yedi ayrı yazı vardı; sonuncusu da Kasım 2026'da kaldırıldı
      { source: '/technology/apples-ai-moment-is-siri-finally-getting-the-upgrade-it-needs', destination: '/technology/ios-27-on-an-iphone-11-to-15-what-you-get', permanent: true },
      { source: '/technology/apples-new-siri-ai-whats-changed-and-how-it-works-better', destination: '/technology/ios-27-on-an-iphone-11-to-15-what-you-get', permanent: true },
      { source: '/technology/apples-new-siri-ai-update-whats-changed-and-how-to-use-it-on-your-mac', destination: '/technology/ios-27-on-an-iphone-11-to-15-what-you-get', permanent: true },
      { source: '/technology/what-is-apples-new-siri-ai-which-devices-get-the-update-and-what-it-can-do', destination: '/technology/ios-27-on-an-iphone-11-to-15-what-you-get', permanent: true },
      { source: '/technology/what-to-expect-from-wwdc-2026-new-ios-27-macos-27-and-ai-powered-siri', destination: '/technology/ios-27-on-an-iphone-11-to-15-what-you-get', permanent: true },
      { source: '/technology/apple-intelligence-and-siri-revamp-what-to-expect-from-wwdc-2026', destination: '/technology/ios-27-on-an-iphone-11-to-15-what-you-get', permanent: true },
      // Wi-Fi: iki yazı aynı soruyu soruyordu
      { source: '/technology/why-your-wi-fi-is-slower-than-you-pay-for-and-how-to-fix-it', destination: '/technology/how-to-speed-up-your-wi-fi-at-home', permanent: true },
      // Kasım 2026 temizliği: kaynaksız, yanlış bilgili ya da içi boş 25 yazı kaldırıldı
      { source: '/technology/macbook-neo-vs-macbook-pro-which-apple-laptop-is-right-for-you', destination: '/technology/touchscreen-macbook-pro-or-m6-what-each-one-gets', permanent: true },
      { source: '/technology/chrome-v8-zero-day-vulnerability-cve-2026-11645-what-you-need-to-know-and-how-to-protect-yourself', destination: '/category/technology', permanent: true },
      { source: '/technology/foldable-phone-redesigns-from-samsung-and-apple-whats-new-and-why-you-should-care', destination: '/technology/iphone-duo-what-apple-confirms-and-what-reviewers-found', permanent: true },
      { source: '/technology/what-is-apple-intelligence-everything-to-know-about-siris-revamp-at-wwdc-2026', destination: '/technology/ios-27-on-an-iphone-11-to-15-what-you-get', permanent: true },
      { source: '/technology/googles-new-gemini-feature-what-it-does-and-why-it-matters', destination: '/category/technology', permanent: true },
      { source: '/technology/nvidia-brings-ai-to-laptops-what-this-means-for-your-next-computer', destination: '/technology/ram-and-ssd-prices-which-pc-upgrades-still-make-sense', permanent: true },
      { source: '/technology/apples-smart-glasses-vs-meta-ray-bans-what-we-know-about-apples-upcoming-ar-eyewear', destination: '/category/technology', permanent: true },
      { source: '/technology/what-is-apples-new-foundation-models-a-guide-to-on-device-and-cloud-ai', destination: '/technology/ios-27-on-an-iphone-11-to-15-what-you-get', permanent: true },
      { source: '/technology/the-best-budget-laptops-for-students-in-2026', destination: '/technology/ram-and-ssd-prices-which-pc-upgrades-still-make-sense', permanent: true },
      { source: '/technology/what-is-the-metaverse-and-is-it-still-a-thing', destination: '/category/technology', permanent: true },
      { source: '/technology/what-is-quantum-computing-and-why-does-it-matter', destination: '/category/technology', permanent: true },
      { source: '/technology/what-is-agentic-ai-and-why-2026-is-the-year-it-changes-everything', destination: '/technology/the-ai-tools-actually-worth-paying-for-in-2026', permanent: true },
      { source: '/technology/how-ai-agents-are-changing-the-way-we-work-in-2026', destination: '/technology/the-ai-tools-actually-worth-paying-for-in-2026', permanent: true },
      { source: '/technology/how-ai-is-changing-the-job-market-in-2026', destination: '/technology/the-ai-tools-actually-worth-paying-for-in-2026', permanent: true },
      { source: '/technology/how-ai-is-changing-the-way-we-learn', destination: '/technology/the-ai-tools-actually-worth-paying-for-in-2026', permanent: true },
      { source: '/technology/the-most-useful-chrome-extensions-for-productivity', destination: '/technology/the-best-free-productivity-apps-of-2026', permanent: true },
      { source: '/gaming/best-gaming-headsets-under-100-in-2026', destination: '/category/gaming', permanent: true },
      { source: '/gaming/best-gaming-chairs-that-wont-wreck-your-back-in-2026', destination: '/category/gaming', permanent: true },
      { source: '/gaming/how-to-choose-your-first-gaming-keyboard-and-mouse-in-2026', destination: '/category/gaming', permanent: true },
      { source: '/gaming/how-esports-became-a-legitimate-career-path-in-2026', destination: '/category/gaming', permanent: true },
      { source: '/gaming/how-to-build-healthy-gaming-habits-without-burning-out', destination: '/category/gaming', permanent: true },
      { source: '/gaming/how-cloud-gaming-is-changing-where-and-how-people-play-in-2026', destination: '/gaming/gta-6-ps-plus-game-pass-and-cloud-play', permanent: true },
      { source: '/gaming/how-to-build-a-home-gaming-setup-on-a-tight-budget-in-2026', destination: '/gaming/how-to-build-a-budget-gaming-pc-for-under-700-in-2026', permanent: true },
      { source: '/gaming/how-to-get-better-at-competitive-gaming-without-spending-money-on-gear', destination: '/category/gaming', permanent: true },
      { source: '/gaming/how-to-start-streaming-games-on-twitch-with-under-200-in-equipment-in-2026', destination: '/category/gaming', permanent: true },
      // Aralık 2026: kaynaklı yeniden yazımda birleştirilen yazılar
      { source: '/technology/how-to-use-chatgpt-for-work', destination: '/technology/the-ai-tools-actually-worth-paying-for-in-2026', permanent: true },
      { source: '/technology/how-to-use-ai-to-write-better-emails', destination: '/technology/the-ai-tools-actually-worth-paying-for-in-2026', permanent: true },
      { source: '/technology/how-to-back-up-your-phone-photos-without-icloud-or-google-photos', destination: '/technology/how-to-back-up-your-data-like-a-pro', permanent: true },
      { source: '/gaming/best-party-games-for-game-night-with-friends-in-2026', destination: '/gaming/best-couch-co-op-games-to-play-with-your-partner-in-2026', permanent: true },
      // Aralık 2026: başka kanalların videoları ve tarayıcı oyunları kaldırıldı
      { source: '/videos', destination: '/', permanent: true },
      { source: '/videos/:path*', destination: '/', permanent: true },
      { source: '/games', destination: '/', permanent: true },
      { source: '/games/:path*', destination: '/', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '**.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '**.pexels.com',
      },
      {
        protocol: 'https',
        hostname: '**.pixabay.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'www.katseye.world',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'deadline.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
        pathname: '/**',
      },
    ],
    unoptimized: true,
    minimumCacheTTL: 60,
    formats: ['image/webp', 'image/avif'],
  },
};

export default nextConfig;
