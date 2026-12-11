/* Bunniki 사이트 설정. kit.js보다 먼저 불러옴 */
(function () {
  /* 예전 언어별 주소(/Bunniki/ko/privacy.html → privacy.html#korean)를 그 언어로 열어 줌.
     kit.js가 언어를 고르기 전에 저장해 두어 깜빡임이 없음 */
  var OLD = { english: 'en', korean: 'ko', japanese: 'ja', spanish: 'es', german: 'de', french: 'fr' };
  var c = OLD[(location.hash || '').slice(1)];
  if (c) {
    try { localStorage.setItem('lg-lang-bunniki', c); } catch (e) {}
    window.addEventListener('DOMContentLoaded', function () { if (window.LG && window.LG.setLang && window.LG.lang !== c) window.LG.setLang(c); });
  }
})();

window.SITE = {
  id: 'bunniki',
  name: 'Bunniki',
  defaultLang: 'en',
  langs: [['en', 'English'], ['ko', '한국어'], ['ja', '日本語'], ['es', 'Español'], ['de', 'Deutsch'], ['fr', 'Français']],
  logo: { light: 'assets/img/icon-64.webp' },
  nav: [
    { k: 'support', href: 'support.html', label: { en: 'Support', ko: '지원', ja: 'サポート', es: 'Soporte', de: 'Support', fr: 'Assistance' } },
    { k: 'privacy', href: 'privacy.html', label: { en: 'Privacy', ko: '개인정보처리방침', ja: 'プライバシー', es: 'Privacidad', de: 'Datenschutz', fr: 'Confidentialité' } }
  ],
  cta: { href: 'https://apps.apple.com/us/app/bunniki/id6763970447', label: { en: 'App Store', ko: 'App Store', ja: 'App Store', es: 'App Store', de: 'App Store', fr: 'App Store' } },
  titles: {
    home: { en: 'Bunniki — LLM Powered Wiki System', ko: 'Bunniki — LLM 기반 위키 시스템', ja: 'Bunniki — LLM 搭載 Wiki システム', es: 'Bunniki — Sistema wiki con LLM', de: 'Bunniki — LLM-gestütztes Wiki-System', fr: 'Bunniki — Système wiki propulsé par LLM' },
    support: { en: 'Bunniki Support', ko: 'Bunniki 지원', ja: 'Bunniki サポート', es: 'Soporte de Bunniki', de: 'Bunniki-Support', fr: 'Assistance Bunniki' },
    privacy: { en: 'Bunniki Privacy Policy', ko: 'Bunniki 개인정보처리방침', ja: 'Bunniki プライバシーポリシー', es: 'Política de privacidad de Bunniki', de: 'Bunniki-Datenschutzerklärung', fr: 'Politique de confidentialité de Bunniki' }
  },
  descriptions: {
    home: { en: 'Organize selected documents and source folders into a structured Markdown wiki for browsing, questions, and translation.', ko: '선택한 문서와 소스 폴더를 구조화된 Markdown 위키로 정리하고 탐색·질문·번역합니다.', ja: '選択した文書とソースフォルダを構造化されたMarkdown Wikiに整理し、閲覧・質問・翻訳できます。', es: 'Organiza los documentos y las carpetas de origen seleccionados en una wiki Markdown estructurada para explorar, hacer preguntas y traducir.', de: 'Ordnet ausgewählte Dokumente und Quellordner in einem strukturierten Markdown-Wiki zum Durchsuchen, Fragen und Übersetzen.', fr: 'Organise les documents et dossiers sources sélectionnés dans un wiki Markdown structuré pour les parcourir, poser des questions et les traduire.' }
  },
  foot: {
    links: [
      { href: 'index.html', label: { en: 'Home', ko: '홈', ja: 'ホーム', es: 'Inicio', de: 'Start', fr: 'Accueil' } },
      { href: 'support.html', label: { en: 'Support', ko: '지원', ja: 'サポート', es: 'Soporte', de: 'Support', fr: 'Assistance' } },
      { href: 'privacy.html', label: { en: 'Privacy Policy', ko: '개인정보처리방침', ja: 'プライバシーポリシー', es: 'Política de privacidad', de: 'Datenschutzerklärung', fr: 'Politique de confidentialité' } },
      { href: 'mailto:shteosis@gmail.com?subject=Bunniki', label: { en: 'Contact', ko: '문의', ja: 'お問い合わせ', es: 'Contacto', de: 'Kontakt', fr: 'Contact' } },
      { href: 'https://facta-leopard.github.io/app-ads.txt', label: { en: 'app-ads.txt', ko: 'app-ads.txt', ja: 'app-ads.txt', es: 'app-ads.txt', de: 'app-ads.txt', fr: 'app-ads.txt' } }
    ],
    notes: [{
      en: 'Apple, the Apple logo, iPad, iPadOS and App Store are trademarks of Apple Inc. OpenAI is a trademark of OpenAI.',
      ko: 'Apple, Apple 로고, iPad, iPadOS, App Store는 Apple Inc.의 상표입니다. OpenAI는 OpenAI의 상표입니다.',
      ja: 'Apple、Appleロゴ、iPad、iPadOS、App Store は Apple Inc. の商標です。OpenAI は OpenAI の商標です。',
      es: 'Apple, el logotipo de Apple, iPad, iPadOS y App Store son marcas comerciales de Apple Inc. OpenAI es una marca comercial de OpenAI.',
      de: 'Apple, das Apple Logo, iPad, iPadOS und App Store sind Marken der Apple Inc. OpenAI ist eine Marke von OpenAI.',
      fr: 'Apple, le logo Apple, iPad, iPadOS et App Store sont des marques d’Apple Inc. OpenAI est une marque d’OpenAI.'
    }],
    copy: '© 2026 Facta-Leopard'
  }
};
