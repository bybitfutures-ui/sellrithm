export const languages = {
  en: 'English',
  zh: '中文',
  de: 'Deutsch',
  pt: 'Português',
  ja: '日本語',
} as const;

export const defaultLang = 'en' as const;

export type Lang = keyof typeof languages;

export const ui = {
  en: {
    'site.tagline': 'The AI Stack for Ecommerce Sellers',
    'site.description': 'Hand-picked AI tools and growth systems for serious ecommerce operators. Reviewed, tested, ranked.',

    'nav.tools': 'Tools',
    'nav.categories': 'Categories',
    'nav.stacks': 'Stacks',
    'nav.guides': 'Guides',
    'nav.about': 'About',

    'hero.eyebrow': 'A curated directory',
    'hero.title': 'The AI stack that ecommerce operators actually use.',
    'hero.subtitle': 'No fluff lists. No paid placements masquerading as reviews. Just the tools we have tested in real Amazon, Shopify, and TikTok Shop operations — with the data to back them up.',
    'hero.cta.browse': 'Browse the directory',
    'hero.cta.stacks': 'See the stacks',

    'section.featured.eyebrow': "Editor's picks",
    'section.featured.title': 'The current shortlist',
    'section.featured.subtitle': 'Tools we would put our own money behind this quarter.',

    'section.categories.eyebrow': 'By workflow',
    'section.categories.title': 'Browse by what you need to get done',
    'section.categories.subtitle': 'Categories organized around the jobs sellers actually hire AI tools to do.',

    'section.recent.eyebrow': 'Recently reviewed',
    'section.recent.title': 'Latest additions',

    'section.philosophy.eyebrow': 'How we work',
    'section.philosophy.title': 'A directory with a point of view.',
    'section.philosophy.p1': 'There are dozens of AI tool directories. Most of them are walls of logos with copy-pasted marketing blurbs. We are not that.',
    'section.philosophy.p2': 'Every tool listed here has been used on a real product, store, or campaign. We score tools on the only metrics that matter to operators — time saved, revenue lifted, and dollars returned per dollar spent.',
    'section.philosophy.p3': 'When we earn an affiliate commission, we say so. When a tool disappoints, we say that too. The directory is a working document, updated monthly.',

    'tool.visit': 'Visit',
    'tool.review': 'Read review',
    'tool.from': 'from',
    'tool.free': 'Free',
    'tool.freeTier': 'Free tier',
    'tool.paid': 'Paid',

    'tool.overview': 'Overview',
    'tool.bestFor': 'Best for',
    'tool.pricing': 'Pricing',
    'tool.pros': 'What we liked',
    'tool.cons': 'What we did not',
    'tool.alternatives': 'Alternatives',
    'tool.verdict': 'Our verdict',
    'tool.tryIt': 'Try it',
    'tool.disclosure': 'Affiliate disclosure: We may earn a commission if you sign up through links on this page. This does not affect our editorial scoring.',

    'categories.title': 'Categories',
    'categories.subtitle': 'Tools grouped by the job they do.',

    'tools.title': 'All tools',
    'tools.subtitle': 'The full directory, organized for skimming.',
    'tools.filter.all': 'All',
    'tools.count': 'tools',

    'footer.about': 'Sellrithm is an independent directory of AI tools for ecommerce sellers. We are not affiliated with the products we review.',
    'footer.disclosure': 'Some links on this site are affiliate links. We may earn a commission at no additional cost to you.',
    'footer.copyright': 'All rights reserved.',
    'footer.nav.directory': 'Directory',
    'footer.nav.company': 'Company',
    'footer.nav.legal': 'Legal',
    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms',
    'footer.contact': 'Contact',

    'about.title': 'About Sellrithm',
    'about.lead': 'An independent, hand-curated directory of AI tools for ecommerce sellers — written by an operator, not a content farm.',

    'lang.switch': 'Language',
  },

  zh: {
    'site.tagline': '电商卖家的 AI 工具栈',
    'site.description': '为认真做生意的电商卖家精选 AI 工具与增长系统。亲自测评，反复打磨，独立排名。',

    'nav.tools': '工具',
    'nav.categories': '分类',
    'nav.stacks': '工具栈',
    'nav.guides': '指南',
    'nav.about': '关于',

    'hero.eyebrow': '精选目录',
    'hero.title': '电商操盘手真正在用的 AI 工具栈。',
    'hero.subtitle': '没有凑数的清单，没有伪装成测评的付费广告位。只收录我们在真实 Amazon、Shopify、TikTok Shop 运营中跑过、并且有数据支撑的工具。',
    'hero.cta.browse': '浏览全部工具',
    'hero.cta.stacks': '查看工具栈',

    'section.featured.eyebrow': '编辑精选',
    'section.featured.title': '本季度短名单',
    'section.featured.subtitle': '我们自己愿意掏钱买单的工具。',

    'section.categories.eyebrow': '按场景',
    'section.categories.title': '按你要解决的问题来找工具',
    'section.categories.subtitle': '分类按卖家真正会用 AI 来做的事情来组织。',

    'section.recent.eyebrow': '最新评测',
    'section.recent.title': '最近收录',

    'section.philosophy.eyebrow': '我们怎么做',
    'section.philosophy.title': '一个有立场的目录站。',
    'section.philosophy.p1': '市面上 AI 工具导航站已经几十个，大多数都是堆 logo 加复制粘贴的官方文案。我们不做这种。',
    'section.philosophy.p2': '这里收录的每个工具都在真实的产品、店铺或广告活动上用过。我们只用操盘手在意的指标打分——省下多少时间、带来多少营收、每花一块钱回报多少。',
    'section.philosophy.p3': '如果我们能拿到联盟佣金，我们会写清楚。如果工具让我们失望，我们也会写清楚。这个目录是一份持续更新的工作文档，每月迭代。',

    'tool.visit': '访问',
    'tool.review': '读评测',
    'tool.from': '起价',
    'tool.free': '免费',
    'tool.freeTier': '免费版',
    'tool.paid': '付费',

    'tool.overview': '概览',
    'tool.bestFor': '最适合',
    'tool.pricing': '定价',
    'tool.pros': '我们喜欢的',
    'tool.cons': '我们不喜欢的',
    'tool.alternatives': '可替代工具',
    'tool.verdict': '我们的结论',
    'tool.tryIt': '去试用',
    'tool.disclosure': '联盟披露：如果你通过本页链接注册，我们可能获得佣金。这不会影响我们的评分。',

    'categories.title': '分类',
    'categories.subtitle': '按用途整理的工具。',

    'tools.title': '全部工具',
    'tools.subtitle': '完整目录，便于扫读。',
    'tools.filter.all': '全部',
    'tools.count': '个工具',

    'footer.about': 'Sellrithm 是一个面向电商卖家的独立 AI 工具目录。我们与所测评的产品没有任何隶属关系。',
    'footer.disclosure': '本站部分链接为联盟链接。我们可能会获得佣金，但不会增加你的成本。',
    'footer.copyright': '版权所有。',
    'footer.nav.directory': '目录',
    'footer.nav.company': '公司',
    'footer.nav.legal': '法律',
    'footer.privacy': '隐私',
    'footer.terms': '条款',
    'footer.contact': '联系',

    'about.title': '关于 Sellrithm',
    'about.lead': '一个独立的、人工精选的电商 AI 工具目录——由真实操盘手撰写，不是内容工厂。',

    'lang.switch': '语言',
  },

  de: {
    'site.tagline': 'Der KI-Stack für E-Commerce-Verkäufer',
    'site.description': 'Handverlesene KI-Tools und Wachstumssysteme für ernsthafte E-Commerce-Betreiber. Geprüft, getestet, bewertet.',

    'nav.tools': 'Tools',
    'nav.categories': 'Kategorien',
    'nav.stacks': 'Stacks',
    'nav.guides': 'Guides',
    'nav.about': 'Über uns',

    'hero.eyebrow': 'Ein kuratiertes Verzeichnis',
    'hero.title': 'Der KI-Stack, den E-Commerce-Betreiber tatsächlich nutzen.',
    'hero.subtitle': 'Keine Fluff-Listen. Keine bezahlten Platzierungen, die sich als Bewertungen tarnen. Nur die Tools, die wir in echten Amazon-, Shopify- und TikTok-Shop-Operationen getestet haben — mit den Daten dazu.',
    'hero.cta.browse': 'Verzeichnis durchsuchen',
    'hero.cta.stacks': 'Stacks ansehen',

    'section.featured.eyebrow': 'Redaktionsauswahl',
    'section.featured.title': 'Die aktuelle Shortlist',
    'section.featured.subtitle': 'Tools, für die wir dieses Quartal unser eigenes Geld einsetzen würden.',

    'section.categories.eyebrow': 'Nach Workflow',
    'section.categories.title': 'Durchstöbern nach dem, was Sie erledigen müssen',
    'section.categories.subtitle': 'Kategorien organisiert nach den Aufgaben, für die Verkäufer KI-Tools tatsächlich einsetzen.',

    'section.recent.eyebrow': 'Kürzlich geprüft',
    'section.recent.title': 'Neueste Ergänzungen',

    'section.philosophy.eyebrow': 'Wie wir arbeiten',
    'section.philosophy.title': 'Ein Verzeichnis mit Standpunkt.',
    'section.philosophy.p1': 'Es gibt Dutzende KI-Tool-Verzeichnisse. Die meisten sind Logo-Wände mit kopierten Marketingtexten. Das sind wir nicht.',
    'section.philosophy.p2': 'Jedes hier gelistete Tool wurde an einem echten Produkt, Store oder einer echten Kampagne eingesetzt. Wir bewerten Tools nach den einzigen Metriken, die für Betreiber zählen — gesparte Zeit, gehobener Umsatz und Dollar Return pro Dollar Ausgabe.',
    'section.philosophy.p3': 'Wenn wir eine Affiliate-Provision verdienen, sagen wir das. Wenn ein Tool enttäuscht, sagen wir das auch. Das Verzeichnis ist ein lebendes Dokument, monatlich aktualisiert.',

    'tool.visit': 'Besuchen',
    'tool.review': 'Review lesen',
    'tool.from': 'ab',
    'tool.free': 'Kostenlos',
    'tool.freeTier': 'Kostenlose Version',
    'tool.paid': 'Kostenpflichtig',

    'tool.overview': 'Überblick',
    'tool.bestFor': 'Ideal für',
    'tool.pricing': 'Preise',
    'tool.pros': 'Was uns gefiel',
    'tool.cons': 'Was nicht',
    'tool.alternatives': 'Alternativen',
    'tool.verdict': 'Unser Fazit',
    'tool.tryIt': 'Ausprobieren',
    'tool.disclosure': 'Affiliate-Offenlegung (Werbung): Wir können eine Provision verdienen, wenn Sie sich über Links auf dieser Seite anmelden. Dies beeinflusst unsere redaktionelle Bewertung nicht.',

    'categories.title': 'Kategorien',
    'categories.subtitle': 'Tools gruppiert nach ihrer Aufgabe.',

    'tools.title': 'Alle Tools',
    'tools.subtitle': 'Das vollständige Verzeichnis, übersichtlich geordnet.',
    'tools.filter.all': 'Alle',
    'tools.count': 'Tools',

    'footer.about': 'Sellrithm ist ein unabhängiges Verzeichnis von KI-Tools für E-Commerce-Verkäufer. Wir sind nicht mit den geprüften Produkten verbunden.',
    'footer.disclosure': 'Einige Links auf dieser Seite sind Affiliate-Links (Werbung). Wir können eine Provision verdienen, ohne dass Ihnen zusätzliche Kosten entstehen.',
    'footer.copyright': 'Alle Rechte vorbehalten.',
    'footer.nav.directory': 'Verzeichnis',
    'footer.nav.company': 'Unternehmen',
    'footer.nav.legal': 'Rechtliches',
    'footer.privacy': 'Datenschutz',
    'footer.terms': 'AGB',
    'footer.contact': 'Kontakt',

    'about.title': 'Über Sellrithm',
    'about.lead': 'Ein unabhängiges, handverlesenes Verzeichnis von KI-Tools für E-Commerce-Verkäufer — geschrieben von einem Betreiber, nicht von einer Content-Farm.',

    'lang.switch': 'Sprache',
  },

  pt: {
    'site.tagline': 'O Stack de IA para Vendedores de E-commerce',
    'site.description': 'Ferramentas de IA e sistemas de crescimento selecionados a dedo para operadores sérios de e-commerce. Revisados, testados e ranqueados.',

    'nav.tools': 'Ferramentas',
    'nav.categories': 'Categorias',
    'nav.stacks': 'Stacks',
    'nav.guides': 'Guias',
    'nav.about': 'Sobre',

    'hero.eyebrow': 'Um diretório curado',
    'hero.title': 'O stack de IA que operadores de e-commerce realmente usam.',
    'hero.subtitle': 'Sem listas inúteis. Sem placements pagos disfarçados de review. Apenas as ferramentas que testamos em operações reais de Amazon, Shopify e TikTok Shop — com os dados para comprovar.',
    'hero.cta.browse': 'Explorar diretório',
    'hero.cta.stacks': 'Ver os stacks',

    'section.featured.eyebrow': 'Seleção editorial',
    'section.featured.title': 'A shortlist do momento',
    'section.featured.subtitle': 'Ferramentas em que botaríamos nosso próprio dinheiro neste trimestre.',

    'section.categories.eyebrow': 'Por fluxo de trabalho',
    'section.categories.title': 'Explore pelo que você precisa resolver',
    'section.categories.subtitle': 'Categorias organizadas em torno do que os vendedores realmente contratam IA para fazer.',

    'section.recent.eyebrow': 'Reviews recentes',
    'section.recent.title': 'Adições mais recentes',

    'section.philosophy.eyebrow': 'Como trabalhamos',
    'section.philosophy.title': 'Um diretório com ponto de vista.',
    'section.philosophy.p1': 'Existem dezenas de diretórios de ferramentas de IA. A maioria é uma parede de logos com textos de marketing copiados e colados. Nós não somos isso.',
    'section.philosophy.p2': 'Toda ferramenta listada aqui foi usada em um produto, loja ou campanha real. Pontuamos ferramentas pelas únicas métricas que importam para operadores — tempo economizado, receita gerada e retorno por dólar investido.',
    'section.philosophy.p3': 'Quando ganhamos comissão de afiliado, deixamos claro. Quando uma ferramenta decepciona, também deixamos. O diretório é um documento vivo, atualizado mensalmente.',

    'tool.visit': 'Visitar',
    'tool.review': 'Ler review',
    'tool.from': 'a partir de',
    'tool.free': 'Grátis',
    'tool.freeTier': 'Plano gratuito',
    'tool.paid': 'Pago',

    'tool.overview': 'Visão geral',
    'tool.bestFor': 'Ideal para',
    'tool.pricing': 'Preços',
    'tool.pros': 'O que gostamos',
    'tool.cons': 'O que não gostamos',
    'tool.alternatives': 'Alternativas',
    'tool.verdict': 'Nosso veredito',
    'tool.tryIt': 'Testar',
    'tool.disclosure': 'Aviso de afiliado: Podemos receber comissão se você se cadastrar pelos links desta página. Isso não afeta nossa nota editorial.',

    'categories.title': 'Categorias',
    'categories.subtitle': 'Ferramentas agrupadas pelo trabalho que realizam.',

    'tools.title': 'Todas as ferramentas',
    'tools.subtitle': 'O diretório completo, organizado para leitura rápida.',
    'tools.filter.all': 'Todas',
    'tools.count': 'ferramentas',

    'footer.about': 'Sellrithm é um diretório independente de ferramentas de IA para vendedores de e-commerce. Não temos vínculo com os produtos que avaliamos.',
    'footer.disclosure': 'Alguns links neste site são links de afiliados. Podemos receber comissão sem custo adicional para você.',
    'footer.copyright': 'Todos os direitos reservados.',
    'footer.nav.directory': 'Diretório',
    'footer.nav.company': 'Empresa',
    'footer.nav.legal': 'Legal',
    'footer.privacy': 'Privacidade',
    'footer.terms': 'Termos',
    'footer.contact': 'Contato',

    'about.title': 'Sobre o Sellrithm',
    'about.lead': 'Um diretório independente e curado a dedo de ferramentas de IA para vendedores de e-commerce — escrito por um operador, não por uma fazenda de conteúdo.',

    'lang.switch': 'Idioma',
  },

  ja: {
    'site.tagline': 'ECセラーのためのAIスタック',
    'site.description': '本気のECオペレーターのために厳選したAIツールとグロースシステム。実際にレビュー、テスト、ランキング。',

    'nav.tools': 'ツール',
    'nav.categories': 'カテゴリー',
    'nav.stacks': 'スタック',
    'nav.guides': 'ガイド',
    'nav.about': 'About',

    'hero.eyebrow': '厳選ディレクトリ',
    'hero.title': 'ECオペレーターが実際に使う AI スタック。',
    'hero.subtitle': '中身のないリストなし。レビューを装った有料掲載もなし。Amazon、Shopify、TikTok Shopの実際の運用で試したツールだけ — データの裏付き。',
    'hero.cta.browse': 'ディレクトリを見る',
    'hero.cta.stacks': 'スタックを見る',

    'section.featured.eyebrow': '編集部の選定',
    'section.featured.title': '今期のショートリスト',
    'section.featured.subtitle': '今期、自腹を切ってでも使いたいツール。',

    'section.categories.eyebrow': 'ワークフロー別',
    'section.categories.title': 'やりたい仕事から探す',
    'section.categories.subtitle': 'セラーが実際にAIツールに任せる仕事を軸にカテゴライズ。',

    'section.recent.eyebrow': '最近のレビュー',
    'section.recent.title': '新着',

    'section.philosophy.eyebrow': '私たちのやり方',
    'section.philosophy.title': '立場のあるディレクトリ。',
    'section.philosophy.p1': 'AIツールのディレクトリは何十とあります。ほとんどはロゴと公式マーケコピーを並べただけのもの。私たちはそうではありません。',
    'section.philosophy.p2': 'ここに掲載されているツールは、すべて実際の商品・ストア・キャンペーンで使ったものです。オペレーターにとって意味のある指標 — 節約できた時間、伸びた売上、投じた1ドルあたりのリターン — でのみ評価します。',
    'section.philosophy.p3': 'アフィリエイト報酬を得る場合は明記します。ツールに失望した場合も、そう書きます。このディレクトリは毎月更新される、生きたドキュメントです。',

    'tool.visit': '訪問',
    'tool.review': 'レビューを読む',
    'tool.from': '〜',
    'tool.free': '無料',
    'tool.freeTier': '無料プランあり',
    'tool.paid': '有料',

    'tool.overview': '概要',
    'tool.bestFor': 'こんな人向け',
    'tool.pricing': '料金',
    'tool.pros': '良かった点',
    'tool.cons': '気になる点',
    'tool.alternatives': '代替ツール',
    'tool.verdict': '結論',
    'tool.tryIt': '試す',
    'tool.disclosure': 'アフィリエイト表記:本ページのリンク経由で登録された場合、紹介料を受け取ることがあります。これは編集スコアに影響しません。',

    'categories.title': 'カテゴリー',
    'categories.subtitle': '機能・用途別に整理されたツール。',

    'tools.title': '全ツール',
    'tools.subtitle': 'ディレクトリ全体を一覧で。',
    'tools.filter.all': 'すべて',
    'tools.count': '件',

    'footer.about': 'Sellrithmは、ECセラー向けAIツールの独立系ディレクトリです。掲載製品との資本関係はありません。',
    'footer.disclosure': '当サイトの一部リンクはアフィリエイトリンクです。お客様の追加負担なく、紹介料を受け取ることがあります。',
    'footer.copyright': 'All rights reserved.',
    'footer.nav.directory': 'ディレクトリ',
    'footer.nav.company': '会社',
    'footer.nav.legal': '法務',
    'footer.privacy': 'プライバシー',
    'footer.terms': '利用規約',
    'footer.contact': 'お問い合わせ',

    'about.title': 'Sellrithmについて',
    'about.lead': 'ECセラー向けAIツールの、独立した手作業キュレーション・ディレクトリ — コンテンツファームではなく、現役オペレーターが書いています。',

    'lang.switch': '言語',
  },
} as const;

export type UIKey = keyof typeof ui.en;
