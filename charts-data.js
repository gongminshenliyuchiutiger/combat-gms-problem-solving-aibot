/**
 * 會考公民圖表題 SVG 視覺化圖庫
 * 支援暗色黑板與明亮白板雙模式 (使用 currentColor 與半透明色階)
 */
window.QUESTION_CHARTS = {
  // === 既有題庫精選情境視覺圖 ===
  4: {
    caption: '情境結構圖：小蔓的家庭成員關係（未進行收養程序）',
    svg: `<svg viewBox="0 0 560 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="22" width="120" height="44" rx="10" fill="rgba(148,163,184,0.16)" stroke="rgba(148,163,184,0.5)" stroke-width="1.5"/>
      <text x="90" y="49" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">親生父親</text>
      <line x1="150" y1="44" x2="220" y2="44" stroke="#f43f5e" stroke-width="2" stroke-dasharray="5,4"/>
      <text x="185" y="36" text-anchor="middle" fill="#f43f5e" font-size="11" font-weight="700">離婚</text>
      <rect x="220" y="22" width="120" height="44" rx="10" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="280" y="49" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">母親</text>
      <line x1="340" y1="41" x2="410" y2="41" stroke="#10b981" stroke-width="2"/>
      <line x1="340" y1="47" x2="410" y2="47" stroke="#10b981" stroke-width="2"/>
      <text x="375" y="34" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">4歲時再婚</text>
      <rect x="410" y="22" width="120" height="44" rx="10" fill="rgba(168,85,247,0.18)" stroke="#a855f7" stroke-width="1.8"/>
      <text x="470" y="49" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">阿德</text>
      <line x1="280" y1="66" x2="280" y2="108" stroke="currentColor" stroke-width="1.6"/>
      <rect x="215" y="108" width="130" height="46" rx="10" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="280" y="136" text-anchor="middle" fill="currentColor" font-size="14" font-weight="800">小蔓（現同住）</text>
      <path d="M 345 131 Q 470 131 470 72" fill="none" stroke="rgba(148,163,184,0.65)" stroke-width="1.5" stroke-dasharray="4,4"/>
      <text x="435" y="122" text-anchor="middle" fill="currentColor" font-size="12" opacity="0.8">？關係（未收養）</text>
    </svg>`
  },
  13: {
    caption: '統計條形圖：維謝格拉德集團對德國出口比例',
    svg: `<svg viewBox="0 0 560 120" xmlns="http://www.w3.org/2000/svg">
      <text x="16" y="24" fill="currentColor" font-size="13" font-weight="700">出口目的地佔總出口比例（%）</text>
      <rect x="140" y="42" width="380" height="24" rx="6" fill="rgba(148,163,184,0.18)"/>
      <rect x="140" y="42" width="106" height="24" rx="6" fill="#38bdf8"/>
      <text x="16" y="59" fill="currentColor" font-size="13" font-weight="700">出口至德國</text>
      <text x="256" y="59" fill="#38bdf8" font-size="13" font-weight="800">約 20% ～ 30%</text>
      <rect x="140" y="78" width="380" height="24" rx="6" fill="rgba(148,163,184,0.18)"/>
      <rect x="140" y="78" width="274" height="24" rx="6" fill="rgba(148,163,184,0.45)"/>
      <text x="16" y="95" fill="currentColor" font-size="13" font-weight="700">出口至其他國家</text>
      <text x="424" y="95" fill="currentColor" font-size="13" font-weight="700" opacity="0.8">約 70% ～ 80%</text>
    </svg>`
  },
  15: {
    caption: '人力運用調查示意：壯年人口因「無酬勞動」退出勞動市場規模',
    svg: `<svg viewBox="0 0 560 110" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="16" width="245" height="78" rx="12" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="142" y="44" text-anchor="middle" fill="#f59e0b" font-size="22" font-weight="800">約 150 萬人</text>
      <text x="142" y="70" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="600">2018年因無酬勞動無法就業之壯年人口</text>
      <rect x="290" y="16" width="250" height="78" rx="12" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="415" y="44" text-anchor="middle" fill="#38bdf8" font-size="15" font-weight="800">主要原因：家務 / 照顧家人</text>
      <text x="415" y="70" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="600">少子化＋高齡化 → 勞動力缺口擴大</text>
    </svg>`
  },
  38: {
    caption: '關係結構圖：乳牛業者可放寬計入本國籍勞工之親屬範圍',
    svg: `<svg viewBox="0 0 560 165" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="20" width="120" height="40" rx="9" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.6"/>
      <text x="100" y="45" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">雇主本人</text>
      <line x1="160" y1="37" x2="215" y2="37" stroke="#10b981" stroke-width="1.8"/>
      <line x1="160" y1="43" x2="215" y2="43" stroke="#10b981" stroke-width="1.8"/>
      <rect x="215" y="20" width="120" height="40" rx="9" fill="rgba(168,85,247,0.16)" stroke="#a855f7" stroke-width="1.6"/>
      <text x="275" y="45" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">雇主的配偶(夫)</text>
      <rect x="375" y="20" width="150" height="40" rx="9" fill="rgba(148,163,184,0.16)" stroke="rgba(148,163,184,0.5)" stroke-width="1.5"/>
      <text x="450" y="45" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">雇主丈夫的父母</text>
      <line x1="335" y1="40" x2="375" y2="40" stroke="currentColor" stroke-width="1.5"/>
      <line x1="100" y1="60" x2="100" y2="105" stroke="currentColor" stroke-width="1.5"/>
      <rect x="25" y="105" width="150" height="40" rx="9" fill="rgba(245,158,11,0.16)" stroke="#f59e0b" stroke-width="1.5"/>
      <text x="100" y="130" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">雇主的直系血親(子女)</text>
      <line x1="175" y1="125" x2="235" y2="125" stroke="#10b981" stroke-width="1.8"/>
      <rect x="235" y="105" width="150" height="40" rx="9" fill="rgba(16,185,129,0.16)" stroke="#10b981" stroke-width="1.5"/>
      <text x="310" y="130" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">雇主兒子的配偶</text>
    </svg>`
  },
  67: {
    caption: '國會席次分佈與政黨制度演變示意圖',
    svg: `<svg viewBox="0 0 560 135" xmlns="http://www.w3.org/2000/svg">
      <text x="16" y="22" fill="currentColor" font-size="13" font-weight="700">前三大政黨合計國會席次比例（98% 以上）</text>
      <rect x="16" y="34" width="528" height="28" rx="7" fill="rgba(148,163,184,0.2)"/>
      <rect x="16" y="34" width="516" height="28" rx="7" fill="url(#partyGrad)"/>
      <defs><linearGradient id="partyGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#a855f7"/><stop offset="100%" stop-color="#f59e0b"/></linearGradient></defs>
      <text x="274" y="53" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">前三大政黨總席次 ≧ 98%（其餘政黨 &lt; 2%）</text>
      <rect x="16" y="80" width="250" height="42" rx="9" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.4"/>
      <text x="141" y="106" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">第 3～8 屆：偏向「兩黨制」</text>
      <text x="280" y="106" text-anchor="middle" fill="currentColor" font-size="16" font-weight="800">→</text>
      <rect x="294" y="80" width="250" height="42" rx="9" fill="rgba(168,85,247,0.14)" stroke="#a855f7" stroke-width="1.4"/>
      <text x="419" y="106" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">第 14 屆以後：制度型態轉變</text>
    </svg>`
  },

  // === 115年會考補齊圖表題 (ID 117~127) ===
  117: {
    caption: '圖(五)：新奇科技購物網站更新前資訊',
    svg: `<svg viewBox="0 0 560 125" xmlns="http://www.w3.org/2000/svg">
      <rect x="60" y="12" width="440" height="100" rx="14" fill="rgba(148,163,184,0.14)" stroke="rgba(148,163,184,0.45)" stroke-width="1.6"/>
      <rect x="86" y="30" width="110" height="62" rx="8" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.5"/>
      <rect x="98" y="40" width="86" height="36" rx="4" fill="rgba(15,23,42,0.45)"/>
      <polygon points="82,84 200,84 208,92 74,92" fill="rgba(148,163,184,0.6)"/>
      <text x="345" y="44" text-anchor="middle" fill="currentColor" font-size="16" font-weight="800">筆記型電腦</text>
      <text x="345" y="70" text-anchor="middle" fill="#f59e0b" font-size="17" font-weight="800">售價 19,999 元</text>
      <text x="345" y="94" text-anchor="middle" fill="currentColor" font-size="14" font-weight="700">供貨量 99 臺</text>
    </svg>`
  },
  118: {
    caption: '表(一)：我國某縣二位縣民部分資料',
    svg: `<svg viewBox="0 0 560 148" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="10" width="520" height="128" rx="10" fill="none" stroke="rgba(148,163,184,0.5)" stroke-width="1.5"/>
      <line x1="20" y1="42" x2="540" y2="42" stroke="rgba(148,163,184,0.45)" stroke-width="1.2"/>
      <line x1="20" y1="74" x2="540" y2="74" stroke="rgba(148,163,184,0.35)" stroke-width="1"/>
      <line x1="20" y1="106" x2="540" y2="106" stroke="rgba(148,163,184,0.35)" stroke-width="1"/>
      <line x1="160" y1="10" x2="160" y2="138" stroke="rgba(148,163,184,0.45)" stroke-width="1.2"/>
      <line x1="350" y1="10" x2="350" y2="138" stroke="rgba(148,163,184,0.45)" stroke-width="1.2"/>
      <text x="90" y="31" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="800">姓名</text>
      <text x="255" y="31" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">陳小花</text>
      <text x="445" y="31" text-anchor="middle" fill="#a855f7" font-size="14" font-weight="800">吳阿杰</text>
      <text x="90" y="63" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">年齡</text>
      <text x="255" y="63" text-anchor="middle" fill="currentColor" font-size="13" font-weight="600">25 歲</text>
      <text x="445" y="63" text-anchor="middle" fill="currentColor" font-size="13" font-weight="600">28 歲</text>
      <text x="90" y="95" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">設籍時間</text>
      <text x="255" y="95" text-anchor="middle" fill="currentColor" font-size="13" font-weight="600">7 個月</text>
      <text x="445" y="95" text-anchor="middle" fill="currentColor" font-size="13" font-weight="600">5 個月</text>
      <text x="90" y="127" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">現況</text>
      <text x="255" y="127" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="700">受監護宣告</text>
      <text x="445" y="127" text-anchor="middle" fill="#f43f5e" font-size="13" font-weight="700">被宣告褫奪公權</text>
    </svg>`
  },
  119: {
    caption: '圖(九)：三位好友在通訊軟體上的聊天內容',
    svg: `<svg viewBox="0 0 560 195" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="10" width="500" height="175" rx="14" fill="rgba(148,163,184,0.12)" stroke="rgba(148,163,184,0.4)" stroke-width="1.4"/>
      <text x="50" y="34" fill="#38bdf8" font-size="12.5" font-weight="800">小毛 (11:25)</text>
      <rect x="50" y="40" width="290" height="30" rx="8" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1"/>
      <text x="64" y="60" fill="currentColor" font-size="13" font-weight="600">今年我起訴的案件數比去年多好多。</text>
      <text x="50" y="92" fill="#a855f7" font-size="12.5" font-weight="800">阿雄 (11:28)</text>
      <rect x="50" y="98" width="260" height="30" rx="8" fill="rgba(168,85,247,0.16)" stroke="#a855f7" stroke-width="1"/>
      <text x="64" y="118" fill="currentColor" font-size="13" font-weight="600">等我判決的案子也堆積如山。</text>
      <text x="510" y="138" text-anchor="end" fill="#10b981" font-size="12.5" font-weight="800">小芳 (11:30)</text>
      <rect x="200" y="144" width="310" height="32" rx="8" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1"/>
      <text x="355" y="165" text-anchor="middle" fill="currentColor" font-size="13" font-weight="600">今年我們委員會替你們省了不少事，調解了許多糾紛。</text>
    </svg>`
  },
  121: {
    caption: '表(四)：小華組內討論解決民事紛爭之途徑及結果',
    svg: `<svg viewBox="0 0 560 148" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="10" width="520" height="128" rx="10" fill="none" stroke="rgba(148,163,184,0.5)" stroke-width="1.5"/>
      <line x1="20" y1="42" x2="540" y2="42" stroke="rgba(148,163,184,0.35)" stroke-width="1"/>
      <line x1="20" y1="74" x2="540" y2="74" stroke="rgba(148,163,184,0.5)" stroke-width="1.4"/>
      <line x1="20" y1="106" x2="540" y2="106" stroke="rgba(148,163,184,0.35)" stroke-width="1"/>
      <line x1="115" y1="10" x2="115" y2="138" stroke="rgba(148,163,184,0.45)" stroke-width="1.2"/>
      <line x1="175" y1="10" x2="175" y2="138" stroke="rgba(148,163,184,0.45)" stroke-width="1.2"/>
      <text x="68" y="48" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">途徑</text>
      <text x="145" y="31" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="800">甲</text>
      <text x="192" y="31" fill="currentColor" font-size="13" font-weight="600">當事人至法院提告對方違反契約</text>
      <text x="145" y="63" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="800">乙</text>
      <text x="192" y="63" fill="currentColor" font-size="13" font-weight="600">被害人委任律師向法院提出自訴</text>
      <text x="68" y="111" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="800">結果</text>
      <text x="145" y="95" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="800">丙</text>
      <text x="192" y="95" fill="currentColor" font-size="13" font-weight="600">被告遭到法院判決處以罰金</text>
      <text x="145" y="127" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="800">丁</text>
      <text x="192" y="127" fill="currentColor" font-size="13" font-weight="600">雙方在法院達成訴訟上和解</text>
    </svg>`
  },
  123: {
    caption: '表(五)：某中央政府機關公職人員統計數據',
    svg: `<svg viewBox="0 0 560 120" xmlns="http://www.w3.org/2000/svg">
      <rect x="60" y="10" width="440" height="100" rx="10" fill="none" stroke="rgba(148,163,184,0.5)" stroke-width="1.5"/>
      <line x1="60" y1="43" x2="500" y2="43" stroke="rgba(148,163,184,0.35)" stroke-width="1"/>
      <line x1="60" y1="76" x2="500" y2="76" stroke="rgba(148,163,184,0.35)" stroke-width="1"/>
      <line x1="330" y1="10" x2="330" y2="110" stroke="rgba(148,163,184,0.45)" stroke-width="1.2"/>
      <text x="195" y="31" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">各項會議平均出席率</text>
      <text x="415" y="31" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">91.7%</text>
      <text x="195" y="64" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">法律修正案的提案件數</text>
      <text x="415" y="64" text-anchor="middle" fill="#a855f7" font-size="14" font-weight="800">12 件</text>
      <text x="195" y="97" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="700">預算審查參與率</text>
      <text x="415" y="97" text-anchor="middle" fill="#10b981" font-size="14" font-weight="800">80.3%</text>
    </svg>`
  },
  124: {
    caption: '表(六) 受訪內容與四種匯率走勢圖（每一甲幣兌換乙幣）',
    svg: `<svg viewBox="0 0 560 205" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="6" width="520" height="72" rx="8" fill="rgba(148,163,184,0.08)" stroke="rgba(148,163,184,0.45)" stroke-width="1.2"/>
      <line x1="20" y1="42" x2="540" y2="42" stroke="rgba(148,163,184,0.35)" stroke-width="1"/>
      <line x1="125" y1="6" x2="125" y2="78" stroke="rgba(148,163,184,0.4)" stroke-width="1"/>
      <text x="72" y="29" text-anchor="middle" fill="#38bdf8" font-size="12.5" font-weight="700">6月8日(一)</text>
      <text x="138" y="29" fill="currentColor" font-size="12" font-weight="600">就匯率來說，6月初至今，每次花費的成本一次比一次低。</text>
      <text x="72" y="64" text-anchor="middle" fill="#f59e0b" font-size="12.5" font-weight="700">6月22日(一)</text>
      <text x="138" y="64" fill="currentColor" font-size="12" font-weight="600">就匯率來說，今天所花費的成本是6月至今各次中最高的。</text>
      <text x="24" y="102" fill="currentColor" font-size="12.5" font-weight="800">(A)</text>
      <polyline points="42,102 42,146 132,146" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <path d="M 45 128 Q 62 106 74 114 T 106 140 T 128 118" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
      <text x="87" y="158" text-anchor="middle" fill="currentColor" font-size="10">6/1   6/15   6/30</text>
      <text x="158" y="102" fill="currentColor" font-size="12.5" font-weight="800">(B)</text>
      <polyline points="176,102 176,146 266,146" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <path d="M 179 118 Q 196 140 208 134 T 240 108 T 262 128" fill="none" stroke="#a855f7" stroke-width="2.2"/>
      <text x="221" y="158" text-anchor="middle" fill="currentColor" font-size="10">6/1   6/15   6/30</text>
      <text x="292" y="102" fill="currentColor" font-size="12.5" font-weight="800">(C)</text>
      <polyline points="310,102 310,146 400,146" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <path d="M 314 142 Q 355 130 396 106" fill="none" stroke="#10b981" stroke-width="2.2"/>
      <text x="355" y="158" text-anchor="middle" fill="currentColor" font-size="10">6/1   6/15   6/30</text>
      <text x="426" y="102" fill="currentColor" font-size="12.5" font-weight="800">(D)</text>
      <polyline points="444,102 444,146 534,146" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <path d="M 448 106 Q 489 124 530 142" fill="none" stroke="#f43f5e" stroke-width="2.2"/>
      <text x="489" y="158" text-anchor="middle" fill="currentColor" font-size="10">6/1   6/15   6/30</text>
      <text x="280" y="186" text-anchor="middle" fill="currentColor" font-size="11.5" opacity="0.75">（橫軸為日期 6/1～6/30；縱軸為「每一甲幣可兌換之乙幣數量」）</text>
    </svg>`
  },
  125: {
    caption: '表(七)：2012至2018年新生兒出生登記總人數與約定從母姓比例',
    svg: `<svg viewBox="0 0 560 155" xmlns="http://www.w3.org/2000/svg">
      <text x="16" y="20" fill="currentColor" font-size="12.5" font-weight="700">約定從母姓比例（%）與總出生登記人數</text>
      <rect x="22" y="70" width="42" height="42" rx="5" fill="#38bdf8" opacity="0.85"/><text x="43" y="65" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">1.5%</text><text x="43" y="128" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">2012</text><text x="43" y="144" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.75">229,760</text>
      <rect x="98" y="67" width="42" height="45" rx="5" fill="#38bdf8" opacity="0.85"/><text x="119" y="62" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">1.6%</text><text x="119" y="128" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">2013</text><text x="119" y="144" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.75">199,113</text>
      <rect x="174" y="62" width="42" height="50" rx="5" fill="#38bdf8" opacity="0.85"/><text x="195" y="57" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">1.8%</text><text x="195" y="128" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">2014</text><text x="195" y="144" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.75">210,383</text>
      <rect x="250" y="59" width="42" height="53" rx="5" fill="#38bdf8" opacity="0.85"/><text x="271" y="54" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">1.9%</text><text x="271" y="128" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">2015</text><text x="271" y="144" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.75">213,598</text>
      <rect x="326" y="53" width="42" height="59" rx="5" fill="#38bdf8" opacity="0.85"/><text x="347" y="48" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">2.1%</text><text x="347" y="128" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">2016</text><text x="347" y="144" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.75">208,440</text>
      <rect x="402" y="53" width="42" height="59" rx="5" fill="#38bdf8" opacity="0.85"/><text x="423" y="48" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">2.1%</text><text x="423" y="128" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">2017</text><text x="423" y="144" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.75">193,844</text>
      <rect x="478" y="48" width="42" height="64" rx="5" fill="#38bdf8" opacity="0.85"/><text x="499" y="43" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">2.3%</text><text x="499" y="128" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">2018</text><text x="499" y="144" text-anchor="middle" fill="currentColor" font-size="9.5" opacity="0.75">181,601</text>
    </svg>`
  },
  126: {
    caption: '圖(十四)：珍愛好友群組(6) 對話截圖',
    svg: `<svg viewBox="0 0 560 185" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="8" width="480" height="170" rx="14" fill="rgba(148,163,184,0.12)" stroke="rgba(148,163,184,0.45)" stroke-width="1.4"/>
      <text x="58" y="28" fill="#38bdf8" font-size="12.5" font-weight="800">&lt; 珍愛好友群組 (6)</text>
      <line x1="40" y1="36" x2="520" y2="36" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>
      <text x="58" y="54" fill="currentColor" font-size="11.5" font-weight="700">阿華 (17:30)</text>
      <rect x="58" y="60" width="380" height="24" rx="6" fill="rgba(244,63,94,0.16)" stroke="#f43f5e" stroke-width="1"/>
      <text x="70" y="76" fill="currentColor" font-size="12">天哪！臺灣的愛滋病感染者衝破四萬人了。</text>
      <rect x="58" y="88" width="415" height="24" rx="6" fill="rgba(244,63,94,0.16)" stroke="#f43f5e" stroke-width="1"/>
      <text x="70" y="104" fill="currentColor" font-size="12">同性婚姻合法化後，導致罹患愛滋病的人數大幅增加。</text>
      <text x="58" y="128" fill="currentColor" font-size="11.5" font-weight="700">大宏 / 康康 (17:32~17:35)</text>
      <text x="58" y="146" fill="currentColor" font-size="12" opacity="0.88">「天啊！政府真是亂來！」、「這個法律太糟糕了。」</text>
      <rect x="330" y="148" width="170" height="22" rx="6" fill="rgba(16,185,129,0.2)" stroke="#10b981" stroke-width="1"/>
      <text x="415" y="163" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">小明：真的是這樣嗎？</text>
    </svg>`
  },
  127: {
    caption: '表(八) 我國愛滋感染者統計 ＋ 表(九) 各國盛行率比較',
    svg: `<svg viewBox="0 0 560 190" xmlns="http://www.w3.org/2000/svg">
      <text x="16" y="20" fill="#38bdf8" font-size="12.5" font-weight="800">表(八) 我國新增與累積感染者人數（人）</text>
      <rect x="16" y="28" width="98" height="68" rx="8" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.35)" stroke-width="1.2"/><text x="65" y="46" text-anchor="middle" fill="currentColor" font-size="12" font-weight="800">2017年</text><text x="65" y="66" text-anchor="middle" fill="#10b981" font-size="12" font-weight="800">新增 2,519</text><text x="65" y="84" text-anchor="middle" fill="currentColor" font-size="11" opacity="0.8">累積 35,935</text>
      <rect x="122" y="28" width="98" height="68" rx="8" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.35)" stroke-width="1.2"/><text x="171" y="46" text-anchor="middle" fill="currentColor" font-size="12" font-weight="800">2018年</text><text x="171" y="66" text-anchor="middle" fill="#10b981" font-size="12" font-weight="800">新增 1,993</text><text x="171" y="84" text-anchor="middle" fill="currentColor" font-size="11" opacity="0.8">累積 37,919</text>
      <rect x="228" y="28" width="98" height="68" rx="8" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.35)" stroke-width="1.2"/><text x="277" y="46" text-anchor="middle" fill="currentColor" font-size="12" font-weight="800">2019年</text><text x="277" y="66" text-anchor="middle" fill="#10b981" font-size="12" font-weight="800">新增 1,756</text><text x="277" y="84" text-anchor="middle" fill="currentColor" font-size="11" opacity="0.8">累積 39,669</text>
      <rect x="334" y="28" width="98" height="68" rx="8" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.35)" stroke-width="1.2"/><text x="383" y="46" text-anchor="middle" fill="currentColor" font-size="12" font-weight="800">2020年</text><text x="383" y="66" text-anchor="middle" fill="#10b981" font-size="12" font-weight="800">新增 1,392</text><text x="383" y="84" text-anchor="middle" fill="currentColor" font-size="11" opacity="0.8">累積 41,033</text>
      <rect x="440" y="28" width="98" height="68" rx="8" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.35)" stroke-width="1.2"/><text x="489" y="46" text-anchor="middle" fill="currentColor" font-size="12" font-weight="800">2021年</text><text x="489" y="66" text-anchor="middle" fill="#10b981" font-size="12" font-weight="800">新增 1,247</text><text x="489" y="84" text-anchor="middle" fill="currentColor" font-size="11" opacity="0.8">累積 42,263</text>
      <text x="16" y="120" fill="#a855f7" font-size="12.5" font-weight="800">表(九) 15～49 歲人口愛滋病毒盛行率（%）</text>
      <rect x="16" y="128" width="62" height="50" rx="7" fill="rgba(168,85,247,0.1)" stroke="rgba(168,85,247,0.35)" stroke-width="1"/><text x="47" y="148" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">中華民國</text><text x="47" y="168" text-anchor="middle" fill="#a855f7" font-size="12.5" font-weight="800">0.3%</text>
      <rect x="82" y="128" width="62" height="50" rx="7" fill="rgba(168,85,247,0.1)" stroke="rgba(168,85,247,0.35)" stroke-width="1"/><text x="113" y="148" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">新加坡</text><text x="113" y="168" text-anchor="middle" fill="#a855f7" font-size="12.5" font-weight="800">0.2%</text>
      <rect x="148" y="128" width="62" height="50" rx="7" fill="rgba(168,85,247,0.1)" stroke="rgba(168,85,247,0.35)" stroke-width="1"/><text x="179" y="148" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">泰國</text><text x="179" y="168" text-anchor="middle" fill="#a855f7" font-size="12.5" font-weight="800">1.1%</text>
      <rect x="214" y="128" width="62" height="50" rx="7" fill="rgba(168,85,247,0.1)" stroke="rgba(168,85,247,0.35)" stroke-width="1"/><text x="245" y="148" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">越南</text><text x="245" y="168" text-anchor="middle" fill="#a855f7" font-size="12.5" font-weight="800">0.3%</text>
      <rect x="280" y="128" width="62" height="50" rx="7" fill="rgba(168,85,247,0.1)" stroke="rgba(168,85,247,0.35)" stroke-width="1"/><text x="311" y="148" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">馬來西亞</text><text x="311" y="168" text-anchor="middle" fill="#a855f7" font-size="12.5" font-weight="800">0.4%</text>
      <rect x="346" y="128" width="62" height="50" rx="7" fill="rgba(168,85,247,0.1)" stroke="rgba(168,85,247,0.35)" stroke-width="1"/><text x="377" y="148" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">西班牙</text><text x="377" y="168" text-anchor="middle" fill="#a855f7" font-size="12.5" font-weight="800">0.3%</text>
      <rect x="412" y="128" width="62" height="50" rx="7" fill="rgba(168,85,247,0.1)" stroke="rgba(168,85,247,0.35)" stroke-width="1"/><text x="443" y="148" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">法國</text><text x="443" y="168" text-anchor="middle" fill="#a855f7" font-size="12.5" font-weight="800">0.3%</text>
      <rect x="478" y="128" width="62" height="50" rx="7" fill="rgba(168,85,247,0.1)" stroke="rgba(168,85,247,0.35)" stroke-width="1"/><text x="509" y="148" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">美國</text><text x="509" y="168" text-anchor="middle" fill="#a855f7" font-size="12.5" font-weight="800">0.3%</text>
    </svg>`
  },

  // === 111年會考圖表題 (ID 129~137) ===
  129: {
    caption: '圖(六)：創新科技公司報紙優惠廣告',
    svg: `<svg viewBox="0 0 560 128" xmlns="http://www.w3.org/2000/svg">
      <rect x="50" y="10" width="460" height="108" rx="10" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="6,4"/>
      <text x="280" y="34" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="800">憑此廣告購買創新牌 LED 省電燈泡</text>
      <rect x="75" y="45" width="165" height="44" rx="8" fill="rgba(245,158,11,0.22)" stroke="#f59e0b" stroke-width="1.2"/>
      <text x="157" y="64" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">可享</text>
      <text x="157" y="83" text-anchor="middle" fill="#f59e0b" font-size="16" font-weight="800">七折優惠價</text>
      <text x="365" y="62" text-anchor="middle" fill="currentColor" font-size="12.5" opacity="0.75">原價 200元/個</text>
      <text x="365" y="84" text-anchor="middle" fill="#f43f5e" font-size="15.5" font-weight="800">優惠價 140元/個</text>
      <text x="280" y="108" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="600">一次購買10個 再優惠100元（促銷期間 109/11/1～109/11/30）</text>
    </svg>`
  },
  130: {
    caption: '圖(七)：某國不同年分出生婦女在育齡期間累積生育數曲線圖',
    svg: `<svg viewBox="0 0 560 175" xmlns="http://www.w3.org/2000/svg">
      <line x1="60" y1="20" x2="60" y2="140" stroke="currentColor" stroke-width="1.5"/>
      <line x1="60" y1="140" x2="490" y2="140" stroke="currentColor" stroke-width="1.5"/>
      <text x="24" y="80" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700" transform="rotate(-90 24 80)">累積生育數(人)</text>
      <text x="52" y="26" text-anchor="end" fill="currentColor" font-size="11">3.0</text>
      <text x="52" y="66" text-anchor="end" fill="currentColor" font-size="11">2.0</text>
      <text x="52" y="104" text-anchor="end" fill="currentColor" font-size="11">1.0</text>
      <text x="52" y="142" text-anchor="end" fill="currentColor" font-size="11">0.0</text>
      <text x="70" y="156" fill="currentColor" font-size="11">15   20   25   30   35   40   45   50 (歲)</text>
      <path d="M 75 138 Q 140 120 190 55 T 380 30 L 450 30" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
      <text x="456" y="34" fill="#38bdf8" font-size="11" font-weight="700">1950</text>
      <path d="M 75 138 Q 150 122 210 68 T 380 48 L 450 48" fill="none" stroke="#10b981" stroke-width="2"/>
      <text x="456" y="52" fill="#10b981" font-size="11" font-weight="700">1960</text>
      <path d="M 75 138 Q 165 128 230 92 T 370 72 L 420 72" fill="none" stroke="#a855f7" stroke-width="2"/>
      <text x="426" y="76" fill="#a855f7" font-size="11" font-weight="700">1970</text>
      <path d="M 75 138 Q 175 132 250 112 L 320 96" fill="none" stroke="#f59e0b" stroke-width="2"/>
      <text x="326" y="100" fill="#f59e0b" font-size="11" font-weight="700">1980</text>
      <path d="M 75 138 Q 185 136 240 126" fill="none" stroke="#f43f5e" stroke-width="2"/>
      <text x="246" y="130" fill="#f43f5e" font-size="11" font-weight="700">1990～1995</text>
    </svg>`
  },
  131: {
    caption: '表(二)：四位同窗好友的相關資料',
    svg: `<svg viewBox="0 0 560 158" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="10" width="520" height="138" rx="10" fill="none" stroke="rgba(148,163,184,0.5)" stroke-width="1.5"/>
      <line x1="20" y1="42" x2="540" y2="42" stroke="rgba(148,163,184,0.45)" stroke-width="1.2"/>
      <line x1="20" y1="68" x2="540" y2="68" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>
      <line x1="20" y1="94" x2="540" y2="94" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>
      <line x1="20" y1="120" x2="540" y2="120" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>
      <text x="75" y="31" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">姓名</text>
      <text x="175" y="31" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">出生地</text>
      <text x="300" y="31" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">出生時父母國籍</text>
      <text x="455" y="31" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">現況</text>
      <text x="75" y="60" text-anchor="middle" fill="#38bdf8" font-size="12.5" font-weight="700">王大軒</text><text x="175" y="60" text-anchor="middle" fill="currentColor" font-size="12.5">洛杉磯</text><text x="300" y="60" text-anchor="middle" fill="currentColor" font-size="12.5">中華民國</text><text x="455" y="60" text-anchor="middle" fill="currentColor" font-size="12.5">擔任立法委員</text>
      <text x="75" y="86" text-anchor="middle" fill="#f59e0b" font-size="12.5" font-weight="700">李大賢</text><text x="175" y="86" text-anchor="middle" fill="currentColor" font-size="12.5">臺中</text><text x="300" y="86" text-anchor="middle" fill="currentColor" font-size="12.5">美國</text><text x="455" y="86" text-anchor="middle" fill="currentColor" font-size="12.5">在澳洲工作</text>
      <text x="75" y="112" text-anchor="middle" fill="#a855f7" font-size="12.5" font-weight="700">陳小涵</text><text x="175" y="112" text-anchor="middle" fill="currentColor" font-size="12.5">臺北</text><text x="300" y="112" text-anchor="middle" fill="currentColor" font-size="12.5">美國</text><text x="455" y="112" text-anchor="middle" fill="currentColor" font-size="12.5">擔任高雄市市議員</text>
      <text x="75" y="138" text-anchor="middle" fill="#10b981" font-size="12.5" font-weight="700">林小潔</text><text x="175" y="138" text-anchor="middle" fill="currentColor" font-size="12.5">西雅圖</text><text x="300" y="138" text-anchor="middle" fill="currentColor" font-size="12.5">中華民國</text><text x="455" y="138" text-anchor="middle" fill="currentColor" font-size="12.5">在日本留學</text>
    </svg>`
  },
  132: {
    caption: '圖(十二) 核發記者證數量變化 ＋ 表(三) 新聞自由指數排名',
    svg: `<svg viewBox="0 0 560 170" xmlns="http://www.w3.org/2000/svg">
      <line x1="55" y1="20" x2="55" y2="135" stroke="currentColor" stroke-width="1.4"/>
      <line x1="55" y1="135" x2="265" y2="135" stroke="currentColor" stroke-width="1.4"/>
      <text x="20" y="78" text-anchor="middle" fill="currentColor" font-size="10.5" transform="rotate(-90 20 78)">記者證數(萬張)</text>
      <text x="48" y="26" text-anchor="end" fill="currentColor" font-size="10">25</text>
      <text x="48" y="68" text-anchor="end" fill="currentColor" font-size="10">15</text>
      <text x="48" y="112" text-anchor="end" fill="currentColor" font-size="10">5</text>
      <text x="48" y="136" text-anchor="end" fill="currentColor" font-size="10">0</text>
      <polyline points="60,72 98,124 136,126 174,128 212,131 250,36" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
      <text x="155" y="152" text-anchor="middle" fill="currentColor" font-size="10">2015  2016  2017  2018  2019  2020</text>
      <rect x="295" y="14" width="245" height="142" rx="9" fill="rgba(148,163,184,0.08)" stroke="rgba(148,163,184,0.45)" stroke-width="1.2"/>
      <text x="345" y="34" text-anchor="middle" fill="currentColor" font-size="12" font-weight="800">時間(年)</text>
      <text x="460" y="34" text-anchor="middle" fill="currentColor" font-size="12" font-weight="800">新聞自由指數排名</text>
      <line x1="295" y1="42" x2="540" y2="42" stroke="rgba(148,163,184,0.4)" stroke-width="1"/>
      <text x="345" y="60" text-anchor="middle" fill="currentColor" font-size="11.5">2015～2018</text><text x="460" y="60" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="700">全球倒數第 5</text>
      <text x="345" y="96" text-anchor="middle" fill="currentColor" font-size="11.5">2019（換證後）</text><text x="460" y="96" text-anchor="middle" fill="#f43f5e" font-size="11.5" font-weight="700">全球倒數第 4</text>
      <text x="345" y="132" text-anchor="middle" fill="currentColor" font-size="11.5">2020</text><text x="460" y="132" text-anchor="middle" fill="#f43f5e" font-size="11.5" font-weight="700">全球倒數第 4</text>
    </svg>`
  },
  133: {
    caption: '表(四)：阿森近三屆我國總統選舉資格變化',
    svg: `<svg viewBox="0 0 560 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="10" width="480" height="110" rx="10" fill="none" stroke="rgba(148,163,184,0.5)" stroke-width="1.4"/>
      <line x1="40" y1="42" x2="520" y2="42" stroke="rgba(148,163,184,0.4)" stroke-width="1.2"/>
      <line x1="40" y1="68" x2="520" y2="68" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>
      <line x1="40" y1="94" x2="520" y2="94" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>
      <text x="115" y="31" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">屆次</text>
      <text x="275" y="31" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">總統選舉參選資格</text>
      <text x="440" y="31" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">總統選舉投票資格</text>
      <text x="115" y="60" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">第 13 屆</text><text x="275" y="60" text-anchor="middle" fill="currentColor" font-size="12.5">不具備</text><text x="440" y="60" text-anchor="middle" fill="#10b981" font-size="12.5" font-weight="700">具備</text>
      <text x="115" y="86" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">第 14 屆</text><text x="275" y="86" text-anchor="middle" fill="currentColor" font-size="12.5">不具備</text><text x="440" y="86" text-anchor="middle" fill="#10b981" font-size="12.5" font-weight="700">具備</text>
      <text x="115" y="112" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">第 15 屆</text><text x="275" y="112" text-anchor="middle" fill="currentColor" font-size="12.5">不具備</text><text x="440" y="112" text-anchor="middle" fill="#f43f5e" font-size="12.5" font-weight="800">不具備</text>
    </svg>`
  },
  134: {
    caption: '圖(十七)：當日班會部分流程圖',
    svg: `<svg viewBox="0 0 560 175" xmlns="http://www.w3.org/2000/svg">
      <rect x="45" y="16" width="140" height="34" rx="8" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.4"/><text x="115" y="38" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">主席宣布開會</text>
      <text x="115" y="64" text-anchor="middle" fill="currentColor" font-size="13">↓</text>
      <rect x="45" y="68" width="140" height="34" rx="8" fill="rgba(148,163,184,0.16)" stroke="rgba(148,163,184,0.5)" stroke-width="1.4"/><text x="115" y="90" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">班級幹部報告</text>
      <text x="115" y="116" text-anchor="middle" fill="currentColor" font-size="13">↓</text>
      <rect x="45" y="120" width="140" height="34" rx="8" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.4"/><text x="115" y="142" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">(甲) 權宜問題</text>
      <rect x="210" y="130" width="140" height="34" rx="8" fill="rgba(168,85,247,0.18)" stroke="#a855f7" stroke-width="1.4"/><text x="280" y="152" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">(乙) 提案討論</text>
      <rect x="375" y="120" width="140" height="34" rx="8" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.4"/><text x="445" y="142" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">(丙) 秩序問題</text>
      <text x="445" y="116" text-anchor="middle" fill="currentColor" font-size="13">↑</text>
      <rect x="375" y="68" width="140" height="34" rx="8" fill="rgba(148,163,184,0.16)" stroke="rgba(148,163,184,0.5)" stroke-width="1.4"/><text x="445" y="90" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">(丁) 臨時動議</text>
      <text x="445" y="64" text-anchor="middle" fill="currentColor" font-size="13">↑</text>
      <rect x="375" y="16" width="140" height="34" rx="8" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-width="1.4"/><text x="445" y="38" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">宣布散會</text>
    </svg>`
  },
  135: {
    caption: '圖(十八)：大華與小年住家附近街道與商店位置圖',
    svg: `<svg viewBox="0 0 560 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="170" y="20" width="220" height="115" fill="none" stroke="rgba(148,163,184,0.35)" stroke-width="14"/>
      <line x1="140" y1="32" x2="420" y2="32" stroke="rgba(148,163,184,0.35)" stroke-width="12"/>
      <line x1="140" y1="122" x2="420" y2="122" stroke="rgba(148,163,184,0.35)" stroke-width="12"/>
      <rect x="40" y="16" width="95" height="32" rx="8" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.5"/><text x="87" y="37" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">大華家</text>
      <rect x="425" y="16" width="105" height="32" rx="8" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.5"/><text x="477" y="37" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">甲商店 (高價)</text>
      <rect x="35" y="106" width="105" height="32" rx="8" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.5"/><text x="87" y="127" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">乙商店 (低價)</text>
      <rect x="425" y="106" width="95" height="32" rx="8" fill="rgba(168,85,247,0.18)" stroke="#a855f7" stroke-width="1.5"/><text x="472" y="127" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">小年家</text>
      <text x="280" y="82" text-anchor="middle" fill="currentColor" font-size="11.5" opacity="0.75">比例尺：街道寬度約 100m</text>
    </svg>`
  },
  136: {
    caption: '甲國四種不同面向的性別比例統計圖 (%)',
    svg: `<svg viewBox="0 0 560 175" xmlns="http://www.w3.org/2000/svg">
      <!-- (A) -->
      <text x="72" y="20" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800">(A) 大專院校學生</text>
      <line x1="28" y1="30" x2="28" y2="125" stroke="currentColor" stroke-width="1.2"/><line x1="28" y1="125" x2="116" y2="125" stroke="currentColor" stroke-width="1.2"/>
      <rect x="42" y="78" width="24" height="47" fill="#38bdf8"/><text x="54" y="73" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">49%</text>
      <rect x="76" y="76" width="24" height="49" fill="#a855f7"/><text x="88" y="71" text-anchor="middle" fill="#a855f7" font-size="10.5" font-weight="700">51%</text>
      <text x="54" y="140" text-anchor="middle" fill="currentColor" font-size="11">男</text><text x="88" y="140" text-anchor="middle" fill="currentColor" font-size="11">女</text>
      <!-- (B) -->
      <text x="210" y="20" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800">(B) 身心障礙者</text>
      <line x1="166" y1="30" x2="166" y2="125" stroke="currentColor" stroke-width="1.2"/><line x1="166" y1="125" x2="254" y2="125" stroke="currentColor" stroke-width="1.2"/>
      <rect x="180" y="71" width="24" height="54" fill="#38bdf8"/><text x="192" y="66" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">56%</text>
      <rect x="214" y="83" width="24" height="42" fill="#a855f7"/><text x="226" y="78" text-anchor="middle" fill="#a855f7" font-size="10.5" font-weight="700">44%</text>
      <text x="192" y="140" text-anchor="middle" fill="currentColor" font-size="11">男</text><text x="226" y="140" text-anchor="middle" fill="currentColor" font-size="11">女</text>
      <!-- (C) -->
      <text x="348" y="20" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800">(C) 家暴事件被害者</text>
      <line x1="304" y1="30" x2="304" y2="125" stroke="currentColor" stroke-width="1.2"/><line x1="304" y1="125" x2="392" y2="125" stroke="currentColor" stroke-width="1.2"/>
      <rect x="318" y="97" width="24" height="28" fill="#38bdf8"/><text x="330" y="92" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">29%</text>
      <rect x="352" y="57" width="24" height="68" fill="#f43f5e"/><text x="364" y="52" text-anchor="middle" fill="#f43f5e" font-size="10.5" font-weight="700">71%</text>
      <text x="330" y="140" text-anchor="middle" fill="currentColor" font-size="11">男</text><text x="364" y="140" text-anchor="middle" fill="currentColor" font-size="11">女</text>
      <!-- (D) -->
      <text x="486" y="20" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800">(D) 長照服務個案</text>
      <line x1="442" y1="30" x2="442" y2="125" stroke="currentColor" stroke-width="1.2"/><line x1="442" y1="125" x2="530" y2="125" stroke="currentColor" stroke-width="1.2"/>
      <rect x="456" y="83" width="24" height="42" fill="#38bdf8"/><text x="468" y="78" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-weight="700">44%</text>
      <rect x="490" y="71" width="24" height="54" fill="#a855f7"/><text x="502" y="66" text-anchor="middle" fill="#a855f7" font-size="10.5" font-weight="700">56%</text>
      <text x="468" y="140" text-anchor="middle" fill="currentColor" font-size="11">男</text><text x="502" y="140" text-anchor="middle" fill="currentColor" font-size="11">女</text>
      <text x="280" y="164" text-anchor="middle" fill="currentColor" font-size="11" opacity="0.75">（縱軸：人數性別比例 %）</text>
    </svg>`
  },
  137: {
    caption: '圖(二十二)：甲、乙、丙三國產品出口方向示意圖',
    svg: `<svg viewBox="0 0 560 155" xmlns="http://www.w3.org/2000/svg">
      <circle cx="280" cy="36" r="24" fill="rgba(56,189,248,0.2)" stroke="#38bdf8" stroke-width="2"/><text x="280" y="42" text-anchor="middle" fill="currentColor" font-size="16" font-weight="800">甲</text>
      <circle cx="195" cy="118" r="24" fill="rgba(168,85,247,0.2)" stroke="#a855f7" stroke-width="2"/><text x="195" y="124" text-anchor="middle" fill="currentColor" font-size="16" font-weight="800">丙</text>
      <circle cx="365" cy="118" r="24" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="2"/><text x="365" y="124" text-anchor="middle" fill="currentColor" font-size="16" font-weight="800">乙</text>
      <text x="224" y="74" text-anchor="middle" fill="#10b981" font-size="13" font-weight="800">↙ 丙 ← 甲</text>
      <text x="336" y="74" text-anchor="middle" fill="#f59e0b" font-size="13" font-weight="800">甲 ← 乙 ↖</text>
      <text x="280" y="124" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">丙 → 乙</text>
      <text x="450" y="82" text-anchor="middle" fill="currentColor" font-size="11.5" opacity="0.8">甲出口至丙、乙出口至甲、丙出口至乙</text>
    </svg>`
  },

  // === 113年會考圖表題 (ID 141~148) ===
  141: {
    caption: '圖(五)：老師在黑板上解釋某法律的部分內容',
    svg: `<svg viewBox="0 0 560 110" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="12" width="480" height="86" rx="10" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2"/>
      <text x="64" y="42" fill="currentColor" font-size="13.5" font-weight="700">◎ 父母、監護人應禁止他們吸菸、喝酒、嚼檳榔。</text>
      <text x="64" y="74" fill="currentColor" font-size="13.5" font-weight="700">◎ 業者應拒絕他們進入不良場所，違者將處以罰鍰。</text>
    </svg>`
  },
  142: {
    caption: '表(一)：小津整理的交易媒介比較表',
    svg: `<svg viewBox="0 0 560 135" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="8" width="520" height="118" rx="10" fill="none" stroke="rgba(148,163,184,0.5)" stroke-width="1.4"/>
      <line x1="20" y1="38" x2="540" y2="38" stroke="rgba(148,163,184,0.4)" stroke-width="1.2"/>
      <line x1="20" y1="68" x2="540" y2="68" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>
      <line x1="20" y1="98" x2="540" y2="98" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>
      <line x1="100" y1="8" x2="100" y2="126" stroke="rgba(148,163,184,0.4)" stroke-width="1.2"/>
      <line x1="295" y1="8" x2="295" y2="126" stroke="rgba(148,163,184,0.4)" stroke-width="1.2"/>
      <text x="60" y="28" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800">交易媒介</text>
      <text x="197" y="28" text-anchor="middle" fill="#38bdf8" font-size="13.5" font-weight="800">甲</text>
      <text x="417" y="28" text-anchor="middle" fill="#a855f7" font-size="13.5" font-weight="800">乙</text>
      <text x="60" y="57" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">特色一</text><text x="197" y="57" text-anchor="middle" fill="currentColor" font-size="12">可直接支付各項消費</text><text x="417" y="57" text-anchor="middle" fill="currentColor" font-size="11.5">須事先存入足夠金額並搭特定設備</text>
      <text x="60" y="87" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">特色二</text><text x="197" y="87" text-anchor="middle" fill="currentColor" font-size="12">由國家發行並賦予價值</text><text x="417" y="87" text-anchor="middle" fill="currentColor" font-size="12">多由民間企業發行</text>
      <text x="60" y="116" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">特色三</text><text x="197" y="116" text-anchor="middle" fill="currentColor" font-size="12">可能會面臨兌換零錢的困擾</text><text x="417" y="116" text-anchor="middle" fill="currentColor" font-size="12">免去購物找零錢的困擾</text>
    </svg>`
  },
  143: {
    caption: '圖(十三)：交通部臺灣區國道高速公路局 回數票（小型車 40 元）',
    svg: `<svg viewBox="0 0 560 110" xmlns="http://www.w3.org/2000/svg">
      <rect x="130" y="14" width="300" height="82" rx="10" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.6"/>
      <text x="280" y="36" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">交通部臺灣區國道高速公路局</text>
      <text x="280" y="60" text-anchor="middle" fill="#38bdf8" font-size="17" font-weight="800">回 數 票 證</text>
      <text x="280" y="82" text-anchor="middle" fill="#f59e0b" font-size="14" font-weight="800">小型車 新臺幣 40 元</text>
    </svg>`
  },
  144: {
    caption: '表(四)：小惠旅行借宿四位親戚家之行程表',
    svg: `<svg viewBox="0 0 560 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="70" y="10" width="420" height="135" rx="10" fill="none" stroke="rgba(148,163,184,0.5)" stroke-width="1.4"/>
      <line x1="70" y1="40" x2="490" y2="40" stroke="rgba(148,163,184,0.4)" stroke-width="1.2"/>
      <text x="145" y="30" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">行程</text>
      <text x="280" y="30" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">借宿地點</text>
      <text x="415" y="30" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">親戚稱謂</text>
      <text x="145" y="62" text-anchor="middle" fill="currentColor" font-size="12.5">第一天</text><text x="280" y="62" text-anchor="middle" fill="currentColor" font-size="12.5">新北市</text><text x="415" y="62" text-anchor="middle" fill="#38bdf8" font-size="12.5" font-weight="700">姨丈</text>
      <text x="145" y="88" text-anchor="middle" fill="currentColor" font-size="12.5">第二天</text><text x="280" y="88" text-anchor="middle" fill="currentColor" font-size="12.5">花蓮縣</text><text x="415" y="88" text-anchor="middle" fill="#10b981" font-size="12.5" font-weight="700">舅舅</text>
      <text x="145" y="114" text-anchor="middle" fill="currentColor" font-size="12.5">第三天</text><text x="280" y="114" text-anchor="middle" fill="currentColor" font-size="12.5">臺南市</text><text x="415" y="114" text-anchor="middle" fill="#a855f7" font-size="12.5" font-weight="700">姑姑</text>
      <text x="145" y="138" text-anchor="middle" fill="currentColor" font-size="12.5">第四天</text><text x="280" y="138" text-anchor="middle" fill="currentColor" font-size="12.5">彰化縣</text><text x="415" y="138" text-anchor="middle" fill="#f59e0b" font-size="12.5" font-weight="700">伯母</text>
    </svg>`
  },
  145: {
    caption: '圖(十八) 小安貼文 ＋ 圖(十九) 動物之家認養規定',
    svg: `<svg viewBox="0 0 560 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="16" y="10" width="255" height="135" rx="10" fill="rgba(56,189,248,0.1)" stroke="#38bdf8" stroke-width="1.4"/>
      <text x="30" y="32" fill="#38bdf8" font-size="12.5" font-weight="800">圖(十八) 小安的網路貼文</text>
      <text x="30" y="56" fill="currentColor" font-size="11.5">「前年，我投完票後的星期三，我拜託爸爸</text>
      <text x="30" y="74" fill="currentColor" font-size="11.5">跟我們去動物之家辦理認養一隻貓。」</text>
      <text x="30" y="100" fill="currentColor" font-size="11.5">「這次，又是投完票後的星期三，認養規定</text>
      <text x="30" y="118" fill="currentColor" font-size="11.5">沒變，但我已經能自己辦理手續認養第二隻貓。」</text>
      <rect x="288" y="10" width="256" height="135" rx="10" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.4"/>
      <text x="302" y="32" fill="#10b981" font-size="12.5" font-weight="800">圖(十九) 認養規定</text>
      <text x="302" y="56" fill="currentColor" font-size="11.5">一、申請人：年滿20歲且無棄養紀錄之民眾，</text>
      <text x="302" y="74" fill="currentColor" font-size="11.5">並攜帶身分證明文件親自辦理手續。</text>
      <text x="302" y="98" fill="currentColor" font-size="11.5">未滿20歲者，以其法定代理人或法定監護人</text>
      <text x="302" y="116" fill="currentColor" font-size="11.5">為申請人，親自到現場辦理。</text>
    </svg>`
  },
  146: {
    caption: '圖(二十)：甲國近年殺人案件數與網路搜尋結果數變化圖',
    svg: `<svg viewBox="0 0 560 165" xmlns="http://www.w3.org/2000/svg">
      <line x1="55" y1="20" x2="55" y2="132" stroke="currentColor" stroke-width="1.4"/>
      <line x1="55" y1="132" x2="500" y2="132" stroke="currentColor" stroke-width="1.4"/>
      <text x="20" y="76" text-anchor="middle" fill="currentColor" font-size="10.5" transform="rotate(-90 20 76)">殺人案件數(件)</text>
      <rect x="70" y="42" width="18" height="90" fill="rgba(148,163,184,0.45)"/>
      <rect x="114" y="49" width="18" height="83" fill="rgba(148,163,184,0.45)"/>
      <rect x="158" y="56" width="18" height="76" fill="rgba(148,163,184,0.45)"/>
      <rect x="202" y="64" width="18" height="68" fill="rgba(148,163,184,0.45)"/>
      <rect x="246" y="70" width="18" height="62" fill="rgba(148,163,184,0.45)"/>
      <rect x="290" y="76" width="18" height="56" fill="rgba(148,163,184,0.45)"/>
      <rect x="334" y="82" width="18" height="50" fill="rgba(148,163,184,0.45)"/>
      <rect x="378" y="86" width="18" height="46" fill="rgba(148,163,184,0.45)"/>
      <rect x="422" y="92" width="18" height="40" fill="rgba(148,163,184,0.45)"/>
      <rect x="466" y="98" width="18" height="34" fill="rgba(148,163,184,0.45)"/>
      <polyline points="79,124 123,122 167,118 211,115 255,108 299,98 343,88 387,72 431,52 475,26" fill="none" stroke="#f43f5e" stroke-width="2.5"/>
      <text x="275" y="150" text-anchor="middle" fill="currentColor" font-size="10">2011    2013    2015    2017    2019   2020(年)</text>
      <text x="160" y="24" fill="currentColor" font-size="11.5" font-weight="700">灰色長條：殺人案件數（逐年下降）</text>
      <text x="395" y="24" fill="#f43f5e" font-size="11.5" font-weight="800">紅線：網路搜尋結果數（大幅攀升）</text>
    </svg>`
  },
  148: {
    caption: '圖(二十二)：某地方法院刑事案件與非告訴乃論判決件數趨勢圖',
    svg: `<svg viewBox="0 0 560 130" xmlns="http://www.w3.org/2000/svg">
      <line x1="120" y1="20" x2="120" y2="105" stroke="currentColor" stroke-width="1.5"/>
      <line x1="120" y1="105" x2="460" y2="105" stroke="currentColor" stroke-width="1.5"/>
      <text x="108" y="108" text-anchor="end" fill="currentColor" font-size="12">0</text>
      <text x="90" y="62" text-anchor="end" fill="currentColor" font-size="12" font-weight="700">件數(件)</text>
      <text x="290" y="122" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">時間(年)</text>
      <line x1="170" y1="36" x2="400" y2="46" stroke="#38bdf8" stroke-width="2.4"/>
      <circle cx="170" cy="36" r="4" fill="#38bdf8"/><circle cx="400" cy="46" r="4" fill="#38bdf8"/>
      <text x="415" y="50" fill="#38bdf8" font-size="13" font-weight="800">甲線（全部刑事案件）</text>
      <line x1="170" y1="74" x2="400" y2="80" stroke="#f59e0b" stroke-width="2.2" stroke-dasharray="5,4"/>
      <circle cx="170" cy="74" r="4" fill="#f59e0b"/><circle cx="400" cy="80" r="4" fill="#f59e0b"/>
      <text x="415" y="84" fill="#f59e0b" font-size="13" font-weight="800">乙線（非告訴乃論案件）</text>
    </svg>`
  },

  // === 114年會考圖表題 (ID 156~165) ===
  156: {
    caption: '圖(四)：一對姊妹先後結婚之關係示意圖',
    svg: `<svg viewBox="0 0 560 150" xmlns="http://www.w3.org/2000/svg">
      <rect x="60" y="34" width="44" height="44" rx="6" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.8"/><text x="82" y="61" text-anchor="middle" fill="currentColor" font-size="15" font-weight="800">甲</text>
      <line x1="104" y1="56" x2="150" y2="56" stroke="#10b981" stroke-width="2.2"/>
      <circle cx="174" cy="56" r="24" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.8"/><text x="174" y="61" text-anchor="middle" fill="currentColor" font-size="15" font-weight="800">乙</text>
      <line x1="198" y1="56" x2="290" y2="56" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,4"/>
      <text x="244" y="48" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">姊妹（同父母）</text>
      <circle cx="314" cy="56" r="24" fill="rgba(245,158,11,0.18)" stroke="#f59e0b" stroke-width="1.8"/><text x="314" y="61" text-anchor="middle" fill="currentColor" font-size="15" font-weight="800">丙</text>
      <line x1="338" y1="56" x2="384" y2="56" stroke="#10b981" stroke-width="2.2"/>
      <rect x="384" y="34" width="44" height="44" rx="6" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.8"/><text x="406" y="61" text-anchor="middle" fill="currentColor" font-size="15" font-weight="800">丁</text>
      <text x="280" y="122" text-anchor="middle" fill="currentColor" font-size="12" opacity="0.85">□男性　○女性　──婚姻關係</text>
    </svg>`
  },
  157: {
    caption: '表(二)：某候選人新聞在各電視臺占播報時間比例（5/1～5/7 19:00~20:00）',
    svg: `<svg viewBox="0 0 560 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="10" width="480" height="135" rx="10" fill="none" stroke="rgba(148,163,184,0.5)" stroke-width="1.4"/>
      <line x1="40" y1="42" x2="520" y2="42" stroke="rgba(148,163,184,0.4)" stroke-width="1.2"/>
      <text x="105" y="31" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">電視臺</text>
      <text x="225" y="31" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">總比例(%)</text>
      <text x="345" y="31" text-anchor="middle" fill="#10b981" font-size="13" font-weight="800">正面報導(%)</text>
      <text x="460" y="31" text-anchor="middle" fill="#f43f5e" font-size="13" font-weight="800">負面報導(%)</text>
      <text x="105" y="64" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">水果臺</text><text x="225" y="64" text-anchor="middle" fill="currentColor" font-size="12.5">36</text><text x="345" y="64" text-anchor="middle" fill="#10b981" font-size="12.5" font-weight="700">28</text><text x="460" y="64" text-anchor="middle" fill="currentColor" font-size="12.5">4</text>
      <text x="105" y="88" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">F News</text><text x="225" y="88" text-anchor="middle" fill="currentColor" font-size="12.5">12</text><text x="345" y="88" text-anchor="middle" fill="currentColor" font-size="12.5">4</text><text x="460" y="88" text-anchor="middle" fill="currentColor" font-size="12.5">6</text>
      <text x="105" y="112" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">西水新聞</text><text x="225" y="112" text-anchor="middle" fill="currentColor" font-size="12.5">7</text><text x="345" y="112" text-anchor="middle" fill="currentColor" font-size="12.5">3</text><text x="460" y="112" text-anchor="middle" fill="currentColor" font-size="12.5">2</text>
      <text x="105" y="136" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">W 電視</text><text x="225" y="136" text-anchor="middle" fill="currentColor" font-size="12.5">28</text><text x="345" y="136" text-anchor="middle" fill="currentColor" font-size="12.5">4</text><text x="460" y="136" text-anchor="middle" fill="#f43f5e" font-size="12.5" font-weight="700">21</text>
    </svg>`
  },
  158: {
    caption: '表(三)：某國中學生自治組織選舉「實體投票 vs 網路投票」意願調查',
    svg: `<svg viewBox="0 0 560 135" xmlns="http://www.w3.org/2000/svg">
      <text x="16" y="22" fill="currentColor" font-size="12.5" font-weight="700">各年級願意投票比例比較</text>
      <text x="45" y="54" fill="currentColor" font-size="12.5" font-weight="700">七年級</text>
      <rect x="110" y="40" width="120" height="18" rx="4" fill="rgba(148,163,184,0.5)"/><text x="238" y="53" fill="currentColor" font-size="11.5">實體 48%</text>
      <rect x="310" y="40" width="210" height="18" rx="4" fill="#38bdf8"/><text x="526" y="53" fill="#38bdf8" font-size="11.5" font-weight="800">網路 93%</text>
      <text x="45" y="86" fill="currentColor" font-size="12.5" font-weight="700">八年級</text>
      <rect x="110" y="72" width="122" height="18" rx="4" fill="rgba(148,163,184,0.5)"/><text x="240" y="85" fill="currentColor" font-size="11.5">實體 49%</text>
      <rect x="310" y="72" width="214" height="18" rx="4" fill="#38bdf8"/><text x="530" y="85" fill="#38bdf8" font-size="11.5" font-weight="800">網路 95%</text>
      <text x="45" y="118" fill="currentColor" font-size="12.5" font-weight="700">九年級</text>
      <rect x="110" y="104" width="105" height="18" rx="4" fill="rgba(148,163,184,0.5)"/><text x="223" y="117" fill="currentColor" font-size="11.5">實體 42%</text>
      <rect x="310" y="104" width="202" height="18" rx="4" fill="#38bdf8"/><text x="518" y="117" fill="#38bdf8" font-size="11.5" font-weight="800">網路 90%</text>
    </svg>`
  },
  160: {
    caption: '圖(十二)：甲國近三十年三種已婚女性勞動力參與率趨勢',
    svg: `<svg viewBox="0 0 560 165" xmlns="http://www.w3.org/2000/svg">
      <line x1="55" y1="20" x2="55" y2="135" stroke="currentColor" stroke-width="1.4"/>
      <line x1="55" y1="135" x2="490" y2="135" stroke="currentColor" stroke-width="1.4"/>
      <text x="48" y="26" text-anchor="end" fill="currentColor" font-size="10.5">80%</text>
      <text x="48" y="64" text-anchor="end" fill="currentColor" font-size="10.5">50%</text>
      <text x="48" y="100" text-anchor="end" fill="currentColor" font-size="10.5">30%</text>
      <text x="48" y="136" text-anchor="end" fill="currentColor" font-size="10.5">0%</text>
      <polyline points="70,74 140,68 220,56 300,48 380,42 460,34" fill="none" stroke="#38bdf8" stroke-width="2.4"/>
      <text x="466" y="38" fill="#38bdf8" font-size="11.5" font-weight="800">尚無子女 (約75%)</text>
      <polyline points="70,98 140,88 220,84 300,82 380,78 460,76" fill="none" stroke="#10b981" stroke-width="2.2"/>
      <text x="466" y="74" fill="#10b981" font-size="11" font-weight="700">子女均在6歲以上 (約46%)</text>
      <polyline points="70,104 140,94 220,86 300,84 380,82 460,80" fill="none" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4,3"/>
      <text x="466" y="92" fill="#f59e0b" font-size="11" font-weight="700">有未滿6歲子女 (約44%)</text>
      <text x="275" y="154" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">時間(近三十年)</text>
    </svg>`
  },
  161: {
    caption: '圖(十六)：某大學公布欄張貼的演講海報',
    svg: `<svg viewBox="0 0 560 155" xmlns="http://www.w3.org/2000/svg">
      <rect x="70" y="10" width="420" height="135" rx="12" fill="rgba(168,85,247,0.1)" stroke="#a855f7" stroke-width="1.6"/>
      <text x="280" y="36" text-anchor="middle" fill="#a855f7" font-size="15" font-weight="800">【專題演講】演講者經歷</text>
      <line x1="100" y1="46" x2="460" y2="46" stroke="rgba(168,85,247,0.3)" stroke-width="1"/>
      <text x="110" y="70" fill="currentColor" font-size="13" font-weight="700">• 私立大學法學院畢業</text>
      <text x="110" y="94" fill="currentColor" font-size="13" font-weight="700">• 擔任行政院部會首長</text>
      <text x="110" y="118" fill="currentColor" font-size="13" font-weight="700">• 總統提名並經立法院同意之公職人員</text>
      <text x="110" y="138" fill="#38bdf8" font-size="12" font-weight="700">時間：2023年4月21日 14:00～16:00</text>
    </svg>`
  },
  163: {
    caption: '圖(十七)：地方法院模擬法庭角色配置圖',
    svg: `<svg viewBox="0 0 560 165" xmlns="http://www.w3.org/2000/svg">
      <rect x="215" y="14" width="130" height="34" rx="8" fill="rgba(245,158,11,0.2)" stroke="#f59e0b" stroke-width="1.6"/>
      <text x="280" y="36" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="800">丁：法官</text>
      <rect x="225" y="64" width="110" height="30" rx="6" fill="rgba(148,163,184,0.18)" stroke="rgba(148,163,184,0.5)" stroke-width="1.2"/>
      <text x="280" y="84" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">書記官</text>
      <rect x="55" y="64" width="130" height="34" rx="8" fill="rgba(16,185,129,0.18)" stroke="#10b981" stroke-width="1.5"/>
      <text x="120" y="86" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">丙：辯護律師</text>
      <rect x="375" y="64" width="130" height="34" rx="8" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-width="1.5"/>
      <text x="440" y="86" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">甲：檢察官</text>
      <rect x="215" y="114" width="130" height="34" rx="8" fill="rgba(244,63,94,0.18)" stroke="#f43f5e" stroke-width="1.6"/>
      <text x="280" y="136" text-anchor="middle" fill="currentColor" font-size="13.5" font-weight="800">乙：被告</text>
    </svg>`
  },
  165: {
    caption: '表(六)：2020年及2021年法律諮詢服務件數統計（單位：件）',
    svg: `<svg viewBox="0 0 560 135" xmlns="http://www.w3.org/2000/svg">
      <rect x="60" y="10" width="440" height="115" rx="10" fill="none" stroke="rgba(148,163,184,0.5)" stroke-width="1.4"/>
      <line x1="60" y1="42" x2="500" y2="42" stroke="rgba(148,163,184,0.4)" stroke-width="1.2"/>
      <line x1="250" y1="10" x2="250" y2="125" stroke="rgba(148,163,184,0.4)" stroke-width="1.2"/>
      <line x1="375" y1="10" x2="375" y2="125" stroke="rgba(148,163,184,0.4)" stroke-width="1.2"/>
      <text x="155" y="31" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">類型 \ 時間</text>
      <text x="312" y="31" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">2020年</text>
      <text x="437" y="31" text-anchor="middle" fill="#a855f7" font-size="13" font-weight="800">2021年</text>
      <text x="155" y="64" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">民事事件</text><text x="312" y="64" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">200</text><text x="437" y="64" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">230</text>
      <text x="155" y="90" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">刑事案件</text><text x="312" y="90" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">180</text><text x="437" y="90" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">150</text>
      <text x="155" y="116" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800">法律諮詢總數</text><text x="312" y="116" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">380</text><text x="437" y="116" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">380</text>
    </svg>`
  },

  // === 112年會考圖表題 (ID 169~173) ===
  169: {
    caption: '附圖：小強在「知識家」的提問與四位網友回答',
    svg: `<svg viewBox="0 0 560 180" xmlns="http://www.w3.org/2000/svg">
      <rect x="30" y="10" width="500" height="160" rx="12" fill="rgba(148,163,184,0.1)" stroke="rgba(148,163,184,0.45)" stroke-width="1.4"/>
      <text x="48" y="32" fill="#38bdf8" font-size="13" font-weight="800">知識家 ｜ 提問區</text>
      <text x="48" y="54" fill="currentColor" font-size="12.5" font-weight="700">小強：同學在教室裡惡作劇把椅子拉開，害我跌倒手腳擦傷，我該怎麼要求賠償？</text>
      <line x1="48" y1="66" x2="512" y2="66" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>
      <text x="48" y="88" fill="currentColor" font-size="12">小臻：這種事，找消費者保護官就對了！</text>
      <text x="48" y="110" fill="currentColor" font-size="12">小康：若不想上法院，聲請調解就行了！</text>
      <text x="48" y="132" fill="currentColor" font-size="12">小芬：查一下家庭暴力防治法就知道了！</text>
      <text x="48" y="154" fill="currentColor" font-size="12">小俊：向檢察官提起自訴就可以解決了！</text>
    </svg>`
  },
  170: {
    caption: '附圖：《紀念日及節日實施辦法》第4條節錄',
    svg: `<svg viewBox="0 0 560 130" xmlns="http://www.w3.org/2000/svg">
      <rect x="35" y="10" width="490" height="110" rx="10" fill="rgba(16,185,129,0.1)" stroke="#10b981" stroke-width="1.5"/>
      <text x="55" y="34" fill="#10b981" font-size="13" font-weight="800">《紀念日及節日實施辦法》第4條：</text>
      <text x="55" y="56" fill="currentColor" font-size="12.5">下列民俗節日，除春節放假三日外，其餘均放假一日：一、春節……</text>
      <text x="55" y="82" fill="currentColor" font-size="12.5" font-weight="700">六、原住民族歲時祭儀：各該原住民族放假日期，由行政院原住民族</text>
      <text x="80" y="102" fill="currentColor" font-size="12.5" font-weight="700">委員會參酌各該原住民族習俗公告，並刊登政府公報。</text>
    </svg>`
  },
  171: {
    caption: '附圖：1998至2018年我國高低所得家庭可支配所得成長率變化',
    svg: `<svg viewBox="0 0 560 165" xmlns="http://www.w3.org/2000/svg">
      <line x1="55" y1="18" x2="55" y2="132" stroke="currentColor" stroke-width="1.4"/>
      <line x1="55" y1="95" x2="505" y2="95" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3"/>
      <rect x="115" y="18" width="45" height="114" fill="rgba(148,163,184,0.22)"/>
      <text x="137" y="36" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">網路泡沫</text>
      <rect x="275" y="18" width="52" height="114" fill="rgba(148,163,184,0.22)"/>
      <text x="301" y="36" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">金融海嘯</text>
      <text x="48" y="24" text-anchor="end" fill="currentColor" font-size="10">25%</text>
      <text x="48" y="98" text-anchor="end" fill="currentColor" font-size="10">0%</text>
      <text x="48" y="132" text-anchor="end" fill="currentColor" font-size="10">-15%</text>
      <polyline points="65,86 135,105 180,82 260,84 300,104 355,68 485,84" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
      <polyline points="65,92 135,124 180,76 260,86 300,126 355,64 485,78" fill="none" stroke="#f43f5e" stroke-width="2.2" stroke-dasharray="4,3"/>
      <text x="150" y="152" fill="#38bdf8" font-size="11.5" font-weight="700">實線：收入最高20%家庭</text>
      <text x="360" y="152" fill="#f43f5e" font-size="11.5" font-weight="700">虛線：收入最低20%家庭（衰退期跌幅更深）</text>
    </svg>`
  },
  172: {
    caption: '附表：甲、乙兩國匯率變動情形',
    svg: `<svg viewBox="0 0 560 115" xmlns="http://www.w3.org/2000/svg">
      <rect x="80" y="12" width="400" height="90" rx="10" fill="none" stroke="rgba(148,163,184,0.5)" stroke-width="1.4"/>
      <line x1="80" y1="42" x2="480" y2="42" stroke="rgba(148,163,184,0.4)" stroke-width="1.2"/>
      <line x1="80" y1="72" x2="480" y2="72" stroke="rgba(148,163,184,0.3)" stroke-width="1"/>
      <line x1="220" y1="12" x2="220" y2="102" stroke="rgba(148,163,184,0.4)" stroke-width="1.2"/>
      <text x="150" y="32" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">時間</text>
      <text x="350" y="32" text-anchor="middle" fill="currentColor" font-size="13" font-weight="800">1 甲幣可兌換的乙幣</text>
      <text x="150" y="62" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">去年</text><text x="350" y="62" text-anchor="middle" fill="#38bdf8" font-size="14" font-weight="800">10</text>
      <text x="150" y="92" text-anchor="middle" fill="currentColor" font-size="13" font-weight="700">今年</text><text x="350" y="92" text-anchor="middle" fill="#10b981" font-size="14" font-weight="800">20</text>
    </svg>`
  },
  173: {
    caption: '附表：甲國女性勞動人口中未就業者之原因統計（%）',
    svg: `<svg viewBox="0 0 560 165" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="10" width="520" height="145" rx="10" fill="none" stroke="rgba(148,163,184,0.5)" stroke-width="1.4"/>
      <line x1="20" y1="42" x2="540" y2="42" stroke="rgba(148,163,184,0.4)" stroke-width="1.2"/>
      <text x="65" y="31" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="800">年齡</text>
      <text x="160" y="31" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="800">照顧未滿12歲子女</text>
      <text x="265" y="31" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800">照顧65歲以上家屬</text>
      <text x="365" y="31" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="800">負責打理家務</text>
      <text x="445" y="31" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800">健康不佳</text>
      <text x="508" y="31" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800">其他</text>
      <text x="65" y="64" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">30-34</text><text x="160" y="64" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">65.37</text><text x="265" y="64" text-anchor="middle" fill="currentColor" font-size="11.5">0.89</text><text x="365" y="64" text-anchor="middle" fill="currentColor" font-size="11.5">11.43</text><text x="445" y="64" text-anchor="middle" fill="currentColor" font-size="11.5">2.98</text><text x="508" y="64" text-anchor="middle" fill="currentColor" font-size="11.5">19.33</text>
      <text x="65" y="86" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">35-39</text><text x="160" y="86" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">55.35</text><text x="265" y="86" text-anchor="middle" fill="currentColor" font-size="11.5">2.60</text><text x="365" y="86" text-anchor="middle" fill="currentColor" font-size="11.5">21.39</text><text x="445" y="86" text-anchor="middle" fill="currentColor" font-size="11.5">4.26</text><text x="508" y="86" text-anchor="middle" fill="currentColor" font-size="11.5">16.40</text>
      <text x="65" y="108" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">40-44</text><text x="160" y="108" text-anchor="middle" fill="currentColor" font-size="11.5">35.36</text><text x="265" y="108" text-anchor="middle" fill="currentColor" font-size="11.5">5.16</text><text x="365" y="108" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="700">39.70</text><text x="445" y="108" text-anchor="middle" fill="currentColor" font-size="11.5">7.15</text><text x="508" y="108" text-anchor="middle" fill="currentColor" font-size="11.5">12.63</text>
      <text x="65" y="130" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">45-49</text><text x="160" y="130" text-anchor="middle" fill="currentColor" font-size="11.5">7.05</text><text x="265" y="130" text-anchor="middle" fill="currentColor" font-size="11.5">8.10</text><text x="365" y="130" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="700">58.04</text><text x="445" y="130" text-anchor="middle" fill="currentColor" font-size="11.5">5.50</text><text x="508" y="130" text-anchor="middle" fill="currentColor" font-size="11.5">21.31</text>
      <text x="65" y="150" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">50-54</text><text x="160" y="150" text-anchor="middle" fill="currentColor" font-size="11.5">0.53</text><text x="265" y="150" text-anchor="middle" fill="currentColor" font-size="11.5">7.58</text><text x="365" y="150" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="700">56.69</text><text x="445" y="150" text-anchor="middle" fill="currentColor" font-size="11.5">4.69</text><text x="508" y="150" text-anchor="middle" fill="currentColor" font-size="11.5">30.51</text>
    </svg>`
  }
};
