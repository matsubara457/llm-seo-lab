// Cafe AURA — 人間向けリッチHTML（ベースラインテスト用）
// 意図的にTailwindの装飾を多用し、AIにとって「ノイズが多い」状態にする。
// これが Content Negotiation / llms.txt / JSON API と比較される対照群。

import { CAFE_DATA } from "@/lib/cafe-data";

const d = CAFE_DATA;

export default function CafeAuraPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 via-orange-50 to-stone-100">
      {/* ========== ヒーローセクション ========== */}
      <header className="relative overflow-hidden bg-gradient-to-r from-amber-900 via-amber-800 to-yellow-900">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-72 h-72 bg-yellow-400 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-400 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-amber-300 rounded-full blur-2xl" />
        </div>
        <nav className="relative z-10 max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <span className="text-amber-100 font-semibold text-xl tracking-wide">
              {d.name}
            </span>
          </div>
          <div className="hidden md:flex gap-8 text-amber-200 text-sm">
            <a href="#menu" className="hover:text-white transition-colors">
              Menu
            </a>
            <a href="#access" className="hover:text-white transition-colors">
              Access
            </a>
            <a
              href="#reservation"
              className="hover:text-white transition-colors"
            >
              Reservation
            </a>
          </div>
        </nav>
        <div className="relative z-10 max-w-4xl mx-auto px-6 py-24 text-center">
          <p className="text-amber-300 text-sm tracking-[0.3em] uppercase mb-4">
            Omotesando, Tokyo
          </p>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            {d.name}
          </h1>
          <p className="text-xl md:text-2xl text-amber-200 font-light mb-8">
            {d.tagline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#reservation"
              className="inline-block px-8 py-3 bg-amber-500 text-white rounded-full font-semibold hover:bg-amber-400 transition-colors shadow-lg"
            >
              ご予約はこちら
            </a>
            <a
              href="#menu"
              className="inline-block px-8 py-3 border-2 border-amber-400 text-amber-200 rounded-full font-semibold hover:bg-amber-400/10 transition-colors"
            >
              メニューを見る
            </a>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-amber-50 to-transparent" />
      </header>

      {/* ========== コンセプト ========== */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <span className="text-amber-600 text-sm tracking-[0.2em] uppercase">
            Our Story
          </span>
          <h2 className="text-3xl font-bold text-stone-800 mt-2">
            コンセプト
          </h2>
        </div>
        <div className="bg-white/70 backdrop-blur rounded-3xl p-8 md:p-12 shadow-sm border border-amber-100">
          <p className="text-stone-600 text-lg leading-relaxed">
            {d.description}
          </p>
          <div className="mt-8 grid grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <div className="text-3xl font-bold text-amber-700">
                {d.seating.total}
              </div>
              <div className="text-stone-500 text-sm mt-1">席</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-amber-700">
                {d.menu.categories.reduce(
                  (acc, cat) => acc + cat.items.length,
                  0
                )}
              </div>
              <div className="text-stone-500 text-sm mt-1">メニュー</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-amber-700">3min</div>
              <div className="text-stone-500 text-sm mt-1">駅から</div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 営業時間 ========== */}
      <section className="bg-amber-900/5 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-amber-600 text-sm tracking-[0.2em] uppercase">
              Hours
            </span>
            <h2 className="text-3xl font-bold text-stone-800 mt-2">
              営業時間
            </h2>
          </div>
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-amber-100">
            <div className="divide-y divide-amber-100">
              <div className="flex justify-between items-center p-6">
                <div>
                  <span className="text-stone-800 font-medium">
                    {d.hours.weekday.label}
                  </span>
                </div>
                <div className="text-amber-800 font-semibold text-lg">
                  {d.hours.weekday.open} — {d.hours.weekday.close}
                </div>
              </div>
              <div className="flex justify-between items-center p-6">
                <div>
                  <span className="text-stone-800 font-medium">
                    {d.hours.weekend.label}
                  </span>
                </div>
                <div className="text-amber-800 font-semibold text-lg">
                  {d.hours.weekend.open} — {d.hours.weekend.close}
                </div>
              </div>
              <div className="flex justify-between items-center p-6 bg-red-50/50">
                <div>
                  <span className="text-red-700 font-medium">定休日</span>
                </div>
                <div className="text-red-700 font-semibold">{d.hours.closed}</div>
              </div>
            </div>
            <div className="px-6 py-4 bg-amber-50 text-stone-500 text-sm">
              ※ {d.hours.note}
            </div>
          </div>
        </div>
      </section>

      {/* ========== 人気メニュー ========== */}
      <section id="menu" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <span className="text-amber-600 text-sm tracking-[0.2em] uppercase">
            Popular
          </span>
          <h2 className="text-3xl font-bold text-stone-800 mt-2">
            人気メニュー TOP3
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {d.menu.popular.map((item) => (
            <div
              key={item.rank}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-amber-100 overflow-hidden"
            >
              <div className="h-48 bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center relative">
                <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center font-bold text-sm">
                  {item.rank}
                </div>
                <span className="text-6xl opacity-40 group-hover:scale-110 transition-transform">
                  {item.rank === 1 ? "☕" : item.rank === 2 ? "🫖" : "🍰"}
                </span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-lg font-bold text-stone-800">
                    {item.name}
                  </h3>
                  <span className="text-amber-700 font-bold text-lg whitespace-nowrap ml-2">
                    ¥{item.price}
                  </span>
                </div>
                <p className="text-stone-500 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========== 全メニュー ========== */}
      <section className="bg-amber-900/5 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-amber-600 text-sm tracking-[0.2em] uppercase">
              Full Menu
            </span>
            <h2 className="text-3xl font-bold text-stone-800 mt-2">
              メニュー一覧
            </h2>
          </div>
          <div className="space-y-8">
            {d.menu.categories.map((category) => (
              <div
                key={category.name}
                className="bg-white rounded-2xl shadow-sm border border-amber-100 overflow-hidden"
              >
                <div className="px-6 py-4 bg-gradient-to-r from-amber-50 to-orange-50 border-b border-amber-100">
                  <h3 className="text-lg font-bold text-amber-900">
                    {category.name}
                  </h3>
                </div>
                <div className="divide-y divide-amber-50">
                  {category.items.map((item) => (
                    <div
                      key={item.name}
                      className="flex justify-between items-center px-6 py-4 hover:bg-amber-50/50 transition-colors"
                    >
                      <span className="text-stone-700">{item.name}</span>
                      <span className="text-amber-800 font-semibold">
                        ¥{item.price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <p className="text-center text-amber-700 mt-6 text-sm font-medium">
            {d.menu.setDiscount}
          </p>
        </div>
      </section>

      {/* ========== 座席 & WiFi ========== */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {/* 座席 */}
          <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-8">
            <span className="text-amber-600 text-sm tracking-[0.2em] uppercase">
              Seating
            </span>
            <h2 className="text-2xl font-bold text-stone-800 mt-2 mb-6">
              座席情報
            </h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-2xl">
                  🪑
                </div>
                <div>
                  <div className="text-stone-800 font-semibold">
                    全 {d.seating.total} 席
                  </div>
                  <div className="text-stone-500 text-sm">
                    店内 {d.seating.indoor}席 / テラス {d.seating.terrace}席
                  </div>
                </div>
              </div>
              <div className="bg-amber-50 rounded-xl p-4 text-sm text-amber-800">
                <span className="font-medium">テラス席について：</span>
                {d.seating.terraceNote}
              </div>
            </div>
          </div>

          {/* WiFi */}
          <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-8">
            <span className="text-amber-600 text-sm tracking-[0.2em] uppercase">
              Free WiFi
            </span>
            <h2 className="text-2xl font-bold text-stone-800 mt-2 mb-6">
              WiFi
            </h2>
            <div className="space-y-3">
              <div className="bg-stone-900 rounded-xl p-5 text-center">
                <div className="text-stone-400 text-xs uppercase tracking-wider mb-1">
                  SSID
                </div>
                <div className="text-white font-mono text-lg font-bold">
                  {d.wifi.ssid}
                </div>
                <div className="mt-3 pt-3 border-t border-stone-700">
                  <div className="text-stone-400 text-xs uppercase tracking-wider mb-1">
                    Password
                  </div>
                  <div className="text-amber-400 font-mono text-lg font-bold">
                    {d.wifi.password}
                  </div>
                </div>
              </div>
              <div className="flex justify-between text-sm text-stone-500 px-1">
                <span>{d.wifi.speed}</span>
                <span>{d.wifi.note}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== 予約 ========== */}
      <section
        id="reservation"
        className="bg-gradient-to-br from-amber-800 to-amber-900 py-20"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-amber-300 text-sm tracking-[0.2em] uppercase">
            Reservation
          </span>
          <h2 className="text-3xl font-bold text-white mt-2 mb-8">ご予約</h2>
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto mb-8">
            {d.reservation.methods.map((method) => (
              <div
                key={method}
                className="bg-white/10 backdrop-blur rounded-xl p-6 text-amber-100"
              >
                <div className="text-2xl mb-2">
                  {method.includes("電話") ? "📞" : "🌐"}
                </div>
                <div className="font-medium">{method}</div>
              </div>
            ))}
          </div>
          <div className="space-y-2 text-amber-200 text-sm">
            <p>※ {d.reservation.note}</p>
            <p>※ {d.reservation.cancellation}</p>
          </div>
        </div>
      </section>

      {/* ========== アクセス & お支払い ========== */}
      <section id="access" className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {/* アクセス */}
          <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-8">
            <span className="text-amber-600 text-sm tracking-[0.2em] uppercase">
              Access
            </span>
            <h2 className="text-2xl font-bold text-stone-800 mt-2 mb-6">
              アクセス
            </h2>
            <div className="space-y-4 text-stone-600">
              <div>
                <div className="text-stone-400 text-xs uppercase tracking-wider mb-1">
                  住所
                </div>
                <div className="font-medium">{d.location.address}</div>
              </div>
              <div>
                <div className="text-stone-400 text-xs uppercase tracking-wider mb-1">
                  最寄り駅
                </div>
                <div className="font-medium">{d.location.access}</div>
              </div>
              <div>
                <div className="text-stone-400 text-xs uppercase tracking-wider mb-1">
                  電話
                </div>
                <div className="font-medium">{d.location.phone}</div>
              </div>
            </div>
          </div>

          {/* お支払い */}
          <div className="bg-white rounded-2xl shadow-sm border border-amber-100 p-8">
            <span className="text-amber-600 text-sm tracking-[0.2em] uppercase">
              Payment
            </span>
            <h2 className="text-2xl font-bold text-stone-800 mt-2 mb-6">
              お支払い方法
            </h2>
            <div className="space-y-3">
              {d.payment.methods.map((method) => (
                <div
                  key={method}
                  className="flex items-center gap-3 text-stone-600"
                >
                  <div className="w-2 h-2 rounded-full bg-amber-400" />
                  <span>{method}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== SNS ========== */}
      <section className="bg-amber-900/5 py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <span className="text-amber-600 text-sm tracking-[0.2em] uppercase">
            Follow Us
          </span>
          <h2 className="text-2xl font-bold text-stone-800 mt-2 mb-8">SNS</h2>
          <div className="flex justify-center gap-6">
            <div className="bg-white rounded-xl px-6 py-4 shadow-sm border border-amber-100">
              <div className="text-stone-400 text-xs mb-1">Instagram</div>
              <div className="text-stone-800 font-medium">
                {d.sns.instagram}
              </div>
            </div>
            <div className="bg-white rounded-xl px-6 py-4 shadow-sm border border-amber-100">
              <div className="text-stone-400 text-xs mb-1">X (Twitter)</div>
              <div className="text-stone-800 font-medium">{d.sns.x}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== フッター ========== */}
      <footer className="bg-stone-900 text-stone-400 py-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-stone-300 font-semibold">{d.name}</span>
          </div>
          <p className="text-sm mb-2">{d.location.address}</p>
          <p className="text-sm mb-4">TEL: {d.location.phone}</p>
          <p className="text-stone-500 text-xs">
            &copy; 2026 {d.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
