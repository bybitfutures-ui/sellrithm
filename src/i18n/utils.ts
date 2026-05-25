import { ui, defaultLang, type Lang, type UIKey } from './ui';

const NON_DEFAULT_LANGS = ['zh', 'de', 'pt', 'ja'] as const;
type NonDefaultLang = typeof NON_DEFAULT_LANGS[number];

export function getLangFromUrl(url: URL): Lang {
  const [, lang] = url.pathname.split('/');
  if (lang && lang in ui) return lang as Lang;
  return defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: UIKey): string {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

export function stripLangPrefix(path: string): string {
  const parts = path.split('/').filter(Boolean);
  if (parts.length > 0 && parts[0] && (NON_DEFAULT_LANGS as readonly string[]).includes(parts[0])) {
    return '/' + parts.slice(1).join('/');
  }
  return path;
}

export function localizedPath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  const normalized = clean === '/' ? '' : clean;
  if (lang === defaultLang) {
    return normalized === '' ? '/' : normalized;
  }
  return `/${lang}${normalized}`;
}

export const categories = [
  {
    slug: 'product-research',
    name: {
      en: 'Product Research',
      zh: '选品研究',
      de: 'Produktrecherche',
      pt: 'Pesquisa de Produto',
      ja: '商品リサーチ',
    },
    description: {
      en: 'Find winners before everyone else does. Demand validation, niche scoring, competitor reverse-engineering.',
      zh: '在别人之前发现潜力品。需求验证、利基打分、竞品反推。',
      de: 'Finde Gewinner, bevor es andere tun. Nachfrage-Validierung, Nischenbewertung, Wettbewerber-Reverse-Engineering.',
      pt: 'Encontre vencedores antes dos outros. Validação de demanda, scoring de nichos, engenharia reversa de concorrentes.',
      ja: '誰よりも早く勝ち商品を見つける。需要検証、ニッチスコアリング、競合のリバースエンジニアリング。',
    },
  },
  {
    slug: 'listing-optimization',
    name: {
      en: 'Listing Optimization',
      zh: 'Listing 优化',
      de: 'Listing-Optimierung',
      pt: 'Otimização de Listing',
      ja: 'リスティング最適化',
    },
    description: {
      en: 'AI-driven titles, bullets, A+ content, and keyword research that actually moves the needle.',
      zh: 'AI 驱动的标题、Bullet、A+ 页面与关键词研究,真正能影响转化的那种。',
      de: 'KI-gestützte Titel, Bullets, A+ Content und Keyword-Recherche, die wirklich etwas bewirken.',
      pt: 'Títulos, bullets, conteúdo A+ e pesquisa de keywords com IA que realmente fazem diferença.',
      ja: 'AI駆動のタイトル、箇条書き、A+コンテンツ、本当に成果が出るキーワードリサーチ。',
    },
  },
  {
    slug: 'photography-video',
    name: {
      en: 'Photography & Video',
      zh: '产品图与视频',
      de: 'Fotografie & Video',
      pt: 'Fotografia e Vídeo',
      ja: '商品写真・動画',
    },
    description: {
      en: 'Studio-quality product imagery and UGC-style video without the studio rate card.',
      zh: '不用付摄影棚的钱,做出摄影棚级别的产品图和 UGC 风格视频。',
      de: 'Studioqualität-Produktbilder und UGC-Style-Videos ohne die Studio-Preise.',
      pt: 'Imagens de produto com qualidade de estúdio e vídeos no estilo UGC sem pagar tabela de estúdio.',
      ja: 'スタジオ料金なしで、スタジオ品質の商品画像とUGC風動画を。',
    },
  },
  {
    slug: 'advertising',
    name: {
      en: 'Advertising',
      zh: '广告投放',
      de: 'Werbung',
      pt: 'Publicidade',
      ja: '広告運用',
    },
    description: {
      en: 'Bid management, creative generation, audience modeling, and attribution for Amazon, Meta, and Google.',
      zh: '为 Amazon、Meta、Google 提供的出价管理、创意生成、人群建模和归因分析。',
      de: 'Bid Management, Creative-Generierung, Zielgruppen-Modellierung und Attribution für Amazon, Meta und Google.',
      pt: 'Gestão de lances, geração de criativos, modelagem de audiência e atribuição para Amazon, Meta e Google.',
      ja: 'Amazon、Meta、Googleの入札管理、クリエイティブ生成、オーディエンスモデリング、アトリビューション。',
    },
  },
  {
    slug: 'customer-service',
    name: {
      en: 'Customer Service',
      zh: '客户服务',
      de: 'Kundenservice',
      pt: 'Atendimento ao Cliente',
      ja: 'カスタマーサポート',
    },
    description: {
      en: 'Ticket triage, response drafting, review management, and the AI agents that can actually close a ticket.',
      zh: '工单分类、回复草拟、评价管理,以及真正能关闭工单的 AI Agent。',
      de: 'Ticket-Triage, Antwortentwürfe, Bewertungsmanagement und KI-Agenten, die wirklich Tickets schließen können.',
      pt: 'Triagem de tickets, rascunho de respostas, gestão de reviews e agentes de IA que de fato fecham tickets.',
      ja: 'チケットの仕分け、返信ドラフト、レビュー管理、本当にチケットをクローズできるAIエージェント。',
    },
  },
  {
    slug: 'analytics',
    name: {
      en: 'Analytics',
      zh: '数据分析',
      de: 'Analytics',
      pt: 'Analytics',
      ja: 'アナリティクス',
    },
    description: {
      en: 'Attribution, cohorting, LTV modeling, and the dashboards that operators actually look at every morning.',
      zh: '归因、分群、LTV 建模,以及操盘手每天早上真的会打开的那些看板。',
      de: 'Attribution, Kohorten, LTV-Modellierung und die Dashboards, die Betreiber wirklich jeden Morgen ansehen.',
      pt: 'Atribuição, cohorts, modelagem de LTV e os dashboards que operadores realmente abrem toda manhã.',
      ja: 'アトリビューション、コホート、LTVモデリング、オペレーターが毎朝本当に見るダッシュボード。',
    },
  },
  {
    slug: 'email-sms',
    name: {
      en: 'Email & SMS',
      zh: '邮件与短信',
      de: 'E-Mail & SMS',
      pt: 'E-mail e SMS',
      ja: 'メール・SMS',
    },
    description: {
      en: 'Flow building, copy generation, segment modeling. The retention layer of a modern brand.',
      zh: '自动化流程搭建、文案生成、人群细分。现代品牌的留存层。',
      de: 'Flow-Aufbau, Copy-Generierung, Segment-Modellierung. Die Retention-Ebene einer modernen Marke.',
      pt: 'Construção de fluxos, geração de copy, modelagem de segmentos. A camada de retenção de uma marca moderna.',
      ja: 'フロー構築、コピー生成、セグメントモデリング。現代ブランドのリテンションレイヤー。',
    },
  },
] as const;

export type CategorySlug = (typeof categories)[number]['slug'];

export function getCategoryName(slug: string, lang: Lang): string {
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return slug;
  return cat.name[lang] || cat.name[defaultLang];
}

export function getCategoryDescription(slug: string, lang: Lang): string {
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return '';
  return cat.description[lang] || cat.description[defaultLang];
}
