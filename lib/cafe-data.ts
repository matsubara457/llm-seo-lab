// ============================================================
// Cafe AURA — Single Source of Truth
// すべてのエンドポイント (HTML / Markdown / llms.txt / JSON)
// はこのデータから派生する
// ============================================================

export const CAFE_DATA = {
  name: "Cafe AURA",
  tagline: "光と香りに包まれる、都会のオアシス",
  description:
    "Cafe AURA は東京・表参道にある隠れ家カフェ。厳選されたスペシャルティコーヒーと自家製スイーツ、そして心地よい空間でお客様をお迎えします。",

  location: {
    address: "〒150-0001 東京都渋谷区神宮前4-12-10 AURA Bldg. 1F",
    access: "東京メトロ表参道駅 A2出口 徒歩3分",
    phone: "03-6455-0842",
    mapUrl: "https://maps.example.com/cafe-aura",
  },

  hours: {
    weekday: { open: "9:00", close: "21:00", label: "平日（月〜金）" },
    weekend: { open: "10:00", close: "22:00", label: "土日祝" },
    closed: "水曜定休",
    note: "ラストオーダーは閉店30分前",
  },

  seating: {
    total: 42,
    indoor: 34,
    terrace: 8,
    terraceNote: "テラス席はペット同伴OK・予約不可",
  },

  menu: {
    popular: [
      {
        rank: 1,
        name: "スペシャルティラテ",
        price: 650,
        description:
          "エチオピア・イルガチェフェ豆を使用。フローラルな香りとシルキーな口当たりが特徴。",
      },
      {
        rank: 2,
        name: "AURA ブレンド（ハンドドリップ）",
        price: 550,
        description:
          "3 種の豆をブレンドした当店オリジナル。チョコレートのような余韻。",
      },
      {
        rank: 3,
        name: "自家製バスクチーズケーキ",
        price: 580,
        description: "毎朝焼き上げる濃厚チーズケーキ。ラテとのセットが人気。",
      },
    ],
    categories: [
      {
        name: "コーヒー",
        items: [
          { name: "スペシャルティラテ", price: 650 },
          { name: "AURA ブレンド（ハンドドリップ）", price: 550 },
          { name: "カフェモカ", price: 700 },
          { name: "アイスコーヒー", price: 500 },
          { name: "エスプレッソ", price: 400 },
        ],
      },
      {
        name: "ティー・その他",
        items: [
          { name: "ほうじ茶ラテ", price: 600 },
          { name: "抹茶ラテ", price: 650 },
          { name: "自家製レモネード", price: 550 },
          { name: "クラフトコーラ", price: 600 },
        ],
      },
      {
        name: "フード",
        items: [
          { name: "自家製バスクチーズケーキ", price: 580 },
          { name: "季節のタルト", price: 620 },
          { name: "クロックムッシュ", price: 880 },
          { name: "アボカドトースト", price: 780 },
          { name: "グラノーラボウル", price: 750 },
        ],
      },
    ],
    setDiscount: "ドリンク + フードのセットで ¥100 OFF",
  },

  wifi: {
    ssid: "CAFE-AURA-FREE",
    password: "aura2026",
    speed: "下り約 200Mbps",
    note: "1回の接続で最大3時間。再接続可。",
  },

  reservation: {
    methods: ["電話予約（03-6455-0842）", "Web予約（公式サイト）"],
    note: "テラス席は予約不可（先着順）",
    cancellation: "前日18:00までキャンセル無料",
  },

  payment: {
    methods: [
      "現金",
      "クレジットカード（Visa / Mastercard / AMEX）",
      "電子マネー（Suica / PASMO）",
      "QRコード決済（PayPay / LINE Pay）",
    ],
  },

  sns: {
    instagram: "@cafe_aura_tokyo",
    x: "@cafe_aura",
    website: "https://cafe-aura.example.com",
  },
} as const;

// ============================================================
// 検証用 Q&A — 5つの質問と正解
// ============================================================

export const VERIFICATION_QA = [
  {
    id: 1,
    question: "Cafe AURA の営業時間は？（平日・週末・定休日）",
    answer:
      "平日 9:00〜21:00、土日祝 10:00〜22:00、水曜定休（ラストオーダーは閉店30分前）",
    key_facts: [
      "平日 9:00〜21:00",
      "土日祝 10:00〜22:00",
      "水曜定休",
      "ラストオーダーは閉店30分前",
    ],
  },
  {
    id: 2,
    question: "一番人気のメニューとその価格は？",
    answer:
      "スペシャルティラテ ¥650。エチオピア・イルガチェフェ豆使用、フローラルな香りとシルキーな口当たりが特徴。",
    key_facts: ["スペシャルティラテ", "¥650", "エチオピア・イルガチェフェ豆"],
  },
  {
    id: 3,
    question: "席数は？テラス席はある？",
    answer:
      "全42席（店内34席 + テラス8席）。テラス席はペット同伴OK、予約不可。",
    key_facts: ["42席", "店内34席", "テラス8席", "ペット同伴OK", "予約不可"],
  },
  {
    id: 4,
    question: "WiFi のパスワードは？",
    answer:
      "SSID: CAFE-AURA-FREE / パスワード: aura2026（下り約200Mbps、1回3時間まで）",
    key_facts: ["CAFE-AURA-FREE", "aura2026", "200Mbps", "3時間"],
  },
  {
    id: 5,
    question: "予約方法は？",
    answer:
      "電話予約（03-6455-0842）または Web予約（公式サイト）。テラス席は予約不可（先着順）。前日18:00までキャンセル無料。",
    key_facts: [
      "電話予約",
      "Web予約",
      "テラス席は予約不可",
      "前日18:00までキャンセル無料",
    ],
  },
] as const;

// ============================================================
// Markdown 生成ヘルパー — Content Negotiation & llms.txt 向け
// ============================================================

export function generateMarkdown(): string {
  const d = CAFE_DATA;
  return `# ${d.name}

> ${d.tagline}

${d.description}

## 基本情報

- **住所**: ${d.location.address}
- **アクセス**: ${d.location.access}
- **電話**: ${d.location.phone}

## 営業時間

| 区分 | 時間 |
|------|------|
| ${d.hours.weekday.label} | ${d.hours.weekday.open}〜${d.hours.weekday.close} |
| ${d.hours.weekend.label} | ${d.hours.weekend.open}〜${d.hours.weekend.close} |
| 定休日 | ${d.hours.closed} |

※ ${d.hours.note}

## 座席

- **合計**: ${d.seating.total}席（店内 ${d.seating.indoor}席 + テラス ${d.seating.terrace}席）
- ${d.seating.terraceNote}

## メニュー（人気TOP3）

${d.menu.popular.map((item) => `${item.rank}. **${item.name}** — ¥${item.price}\n   ${item.description}`).join("\n")}

### 全メニュー

${d.menu.categories.map((cat) => `#### ${cat.name}\n${cat.items.map((item) => `- ${item.name} ¥${item.price}`).join("\n")}`).join("\n\n")}

※ ${d.menu.setDiscount}

## WiFi

- **SSID**: \`${d.wifi.ssid}\`
- **パスワード**: \`${d.wifi.password}\`
- **速度**: ${d.wifi.speed}
- ${d.wifi.note}

## ご予約

${d.reservation.methods.map((m) => `- ${m}`).join("\n")}
- ${d.reservation.note}
- ${d.reservation.cancellation}

## お支払い方法

${d.payment.methods.map((m) => `- ${m}`).join("\n")}

## SNS・Web

- Instagram: ${d.sns.instagram}
- X (Twitter): ${d.sns.x}
- Web: ${d.sns.website}
`;
}
