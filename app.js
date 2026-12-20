/**
 * 會考神實戰之成為公民神不再只是夢想解題系統 - 專業 UI/UX 與電子白板系統
 * 專為國中教育會考衝刺特訓打造
 */

// ==========================================
// 1. 公民考點智慧分析器 (Knowledge Classifier & Generator)
// ==========================================
function enrichQuestionData(q) {
  const qText = (q.question || "");
  const oText = ((q.options?.A || q.optA || "") + " " + (q.options?.B || q.optB || "") + " " + (q.options?.C || q.optC || "") + " " + (q.options?.D || q.optD || "")).trim();
  const fullText = (qText + " " + oText).trim();

  // 加權評分制：避免單純出現「法律」二字就把政治、經濟、社會題吞進法律篇
  const categoryRules = {
    "法律與生活篇": [
      [/刑法|罪刑法定|告訴乃論|非告訴乃論|檢察官|公訴|起訴|拘役|徒刑|罰金|沒收|上訴|高等法院|地方法院|最高法院|三級三審/, 4],
      [/民法|行為能力|限制行為能力|法定代理人|監護宣告|侵權行為|損害賠償|契約|違約|調解|和解|仲裁|著作權|智慧財產權/, 4],
      [/行政處分|行政救濟|訴願|行政訴訟|罰鍰|依法行政|少年事件處理法|保護令|憲法法庭|釋憲|違憲/, 4],
      [/犯罪|訴訟|法院|法官|律師|原告|被告|繼承|遺產|法律責任|刑事|民事/, 2],
      [/法律|法規|憲法/, 1]
    ],
    "民主政治與政府篇": [
      [/行政院|立法院|司法院|監察院|考試院|五權分立|權力分立|分權制衡|覆議|不信任案|質詢|彈劾|糾正|同意權/, 4],
      [/地方自治|縣長|市長|議員|議會|自治條例|市民代表|地方政府|中央政府|內閣制|總統制/, 4],
      [/選舉|公投|公民投票|政黨|投票|罷免|政治參與|候選人|得票|席次/, 4],
      [/國家組成|主權|領海|領空|經濟海域|邦交|國際組織|外交|聯合國/, 4],
      [/政府|總統|國會|民主|陳情|遊行|請願|公聽會|學生自治/, 2]
    ],
    "經濟與生活篇": [
      [/機會成本|稀少性|需求法則|供給法則|市場機能|價格管制|外部成本|外部效益|公共財/, 4],
      [/匯率|升值|貶值|出超|入超|貿易|出口|進口|關稅|比較利益|專業分工/, 4],
      [/貨幣|儲值卡|信用卡|電子支付|外幣|基本工資|勞動基準法|失業|就業|勞動力/, 4],
      [/需求|供給|成本|利潤|價格|誘因|消費|生產|廠商|企業|行銷|經濟|薪資|工資/, 2]
    ],
    "個人與社會文化篇": [
      [/家庭型態|核心家庭|單親|隔代|重組家庭|繼親|高齡化|少子化|再婚|結婚|離婚|血親|姻親/, 4],
      [/多元文化|新住民|移工|原住民族|部落|文化差異|文化位階|我族中心|刻板印象|性別平等|性傾向|身心障礙/, 4],
      [/志願結社|非營利組織|基金會|社區意識|社區營造|媒體識讀|假訊息|社群網路|傳播媒體/, 4],
      [/社會規範|風俗習慣|倫理道德|宗教信仰|家庭|性別|文化|族群|社區|媒體|網路/, 2]
    ]
  };

  let category = "個人與社會文化篇";
  let bestScore = -1;
  for (const [cat, patterns] of Object.entries(categoryRules)) {
    let score = 0;
    for (const [re, w] of patterns) {
      if (re.test(qText)) score += w * 1.5;
      if (re.test(oText)) score += w;
    }
    if (score > bestScore) {
      bestScore = score;
      category = cat;
    }
  }

  let topic = "現代社會規範與生活教育";
  if (category === "法律與生活篇") {
    if (/行為能力|監護宣告|契約|侵權|消保|民事|調解|和解|著作權|智慧財產權/.test(fullText)) {
      topic = "民法權利義務與民事紛爭解決";
    } else if (/刑法|罪刑法定|告訴乃論|非告訴乃論|檢察官|法官|起訴|犯罪|拘役|徒刑|上訴|高等法院/.test(fullText)) {
      topic = "刑法犯罪偵查與刑事審判";
    } else if (/罰鍰|行政處分|訴願|行政救濟|行政訴訟/.test(fullText)) {
      topic = "行政法規與人民權利救濟";
    } else if (/憲法|基本人權|平等權|自由權|釋憲|違憲/.test(fullText)) {
      topic = "憲法位階與基本人權保障";
    } else {
      topic = "少年法與權益維護";
    }
  } else if (category === "民主政治與政府篇") {
    if (/地方自治|縣長|市長|議員|代表|自治條例/.test(fullText)) {
      topic = "地方自治與地方政府組織";
    } else if (/權力分立|制衡|行政院|立法院|司法院|監察院|考試院|總統|彈劾|覆議|不信任案|質詢|同意權/.test(fullText)) {
      topic = "中央政府組織與權力分立制衡";
    } else if (/選舉|公投|公民投票|政黨|政治參與|投票/.test(fullText)) {
      topic = "民主選舉制度與政黨政治";
    } else if (/主權|領海|經濟海域|國家組成|外交|國際組織/.test(fullText)) {
      topic = "國家組成要素與國際互動";
    } else {
      topic = "公民素養與政治參與";
    }
  } else if (category === "經濟與生活篇") {
    if (/匯率|升值|貶值|貿易|出口|進口|全球化|出超|入超/.test(fullText)) {
      topic = "國際貿易、匯率與全球經濟";
    } else if (/需求|價格|誘因|消費|行銷|機會成本|稀少性/.test(fullText)) {
      topic = "市場價格機能與消費選擇";
    } else if (/外部成本|外部效益|公共財|政府介入/.test(fullText)) {
      topic = "外部效果與市場競爭機制";
    } else {
      topic = "勞動參與、生產與企業責任";
    }
  } else {
    if (/性別|平權|刻板印象/.test(fullText)) {
      topic = "性別平等與多元尊重";
    } else if (/家庭|高齡化|少子化|婚姻|再婚|繼親|親屬/.test(fullText)) {
      topic = "家庭型態與人口結構變遷";
    } else if (/多元文化|新住民|移工|文化交流|習俗|部落|原住民/.test(fullText)) {
      topic = "多元文化並存與文化交流";
    } else if (/社區|活動中心|社區意識|志願結社/.test(fullText)) {
      topic = "社區營造與志願結社";
    } else if (/媒體|傳播|資訊倫理|網路/.test(fullText)) {
      topic = "傳播媒體影響與資訊倫理";
    } else {
      topic = "現代社會規範與生活教育";
    }
  }

  // 統一補齊遺漏年份（如 ［111.會考補考修訂］）並移除多餘空格、將「.」轉為「年」
  let rawYear = (q.year || "").trim();
  if (!rawYear || rawYear === "未知") {
    const m = (q.question || "").match(/[【\[［](\d{3}[\s\u3000]*[\.年][^】\]］]+)[】\]］]/);
    rawYear = m ? m[1] : "會考精選";
  }
  const cleanYear = rawYear
    .replace(/(\d+)[\s\u3000]*\./g, "$1年")
    .replace(/(\d+)[\s\u3000]+年/g, "$1年");
  const cleanQuestion = (q.question || "").replace(/(\d+)[\s\u3000]+年/g, "$1年");

  const optA = (q.options && q.options.A) || q.optA || "";
  const optB = (q.options && q.options.B) || q.optB || "";
  const optC = (q.options && q.options.C) || q.optC || "";
  const optD = (q.options && q.options.D) || q.optD || "";
  const options = { A: optA, B: optB, C: optC, D: optD };

  const ansLetter = q.answer || "A";
  const correctText = options[ansLetter] || "";

  // 依據題幹與正解動態匹配具體公民考點解題思維（取代原本空泛的罐頭文字）
  const insightRules = [
    {
      pattern: /上訴|高等法院|地方法院|最高法院|三級三審|再議/,
      tip: "我國一般民事、刑事訴訟採「三級三審制」，不服第一審地方法院判決，應向第二審「高等法院」提起上訴；注意區分訴訟審級與行政救濟（訴願→行政訴訟）。"
    },
    {
      pattern: /告訴乃論|非告訴乃論|檢察官|公訴|起訴|偵查/,
      tip: "區分「檢察官（負責偵查、提起公訴）」與「法官（負責審判、裁定刑罰）」；「告訴乃論」可撤回告訴，「非告訴乃論（如竊盜、殺人）」一經報案偵辦即不可撤告。"
    },
    {
      pattern: /罪刑法定|刑罰|徒刑|拘役|罰金|沒收|保安處分/,
      tip: "刑法核心為「罪刑法定原則」（行為時法律有明文規定才處罰）。注意「罰金」屬於刑罰（法院判處），「罰鍰」屬於行政罰（行政機關開罰），兩者性質不同！"
    },
    {
      pattern: /罰鍰|行政處分|訴願|行政救濟|行政訴訟|依法行政/,
      tip: "人民不服政府機關的「行政處分（如開立罰鍰、吊銷執照）」，救濟順序原則為：先向原處分機關的上級機關提起「訴願」，不服再向法院提起「行政訴訟」。"
    },
    {
      pattern: /行為能力|監護宣告|法定代理人|契約|未成年|滿18歲|七歲|7歲/,
      tip: "民法成年年齡為 18 歲。7 歲以上未滿 18 歲為「限制行為能力人」，原則上訂立契約須經法定代理人同意才有效（純獲法律上利益或日常生活必需除外）。"
    },
    {
      pattern: /親屬|血親|姻親|直系|旁系|婚姻|繼承|配偶/,
      tip: "先畫出親屬關係圖判斷：直系血親（父母、子女、祖孫）與旁系血親（兄弟姊妹、叔伯姑姨）；「姻親」是因婚姻產生的關係（如公婆、岳父母、嫂嫂），但「配偶本人」不是姻親。"
    },
    {
      pattern: /著作權|智慧財產權|專利|商標|侵權|合理使用/,
      tip: "著作權採「創作保護主義」（完成即受保護，不須申請登記）；在「合理範圍」內註明出處、非營利教學引用才屬合理使用，否則須負民事損害賠償甚至刑事責任。"
    },
    {
      pattern: /權力分立|制衡|行政院|立法院|司法院|監察院|考試院|總統|覆議|不信任案|彈劾|糾正/,
      tip: "掌握五院職權與制衡機制：立法院（立法、審預算、對行政院提不信任案）、行政院（施政、可提覆議）、司法院（審判與憲法審查）、監察院（彈劾、糾舉、糾正）、考試院（考選銓敘）。"
    },
    {
      pattern: /地方自治|縣長|市長|議員|議會|自治條例|市民代表/,
      tip: "地方政府分「行政機關（縣市政府／鄉鎮市公所）」與「立法機關（縣市議會／鄉鎮市民代表會）」，兩者互相監督制衡；地方自治法規不得牴觸中央憲法與法律。"
    },
    {
      pattern: /選舉|公投|公民投票|政黨|投票|秘密|普通|平等|直接/,
      tip: "公平投票四大原則：普通（滿一定年齡即可，不限財產性別）、平等（一人一票、票票等值）、直接（親自投票不假手他人）、無記名／秘密（不公開投給誰）。"
    },
    {
      pattern: /主權|領海|領空|經濟海域|國家組成|外交|國際組織|邦交/,
      tip: "國家組成四要素：人民、領土、政府、主權（對內最高、對外獨立）。主權不及於「經濟海域」（僅享有經濟資源開發權，領海才屬於領土範圍）。"
    },
    {
      pattern: /機會成本|稀少性|選擇|取捨/,
      tip: "「機會成本」＝做了某項選擇後，所放棄的選項中「價值最高的那一個」。記得題目常考：除了直接花費的金額，還要加上放棄打工／原本可賺到的薪資！"
    },
    {
      pattern: /需求|供給|價格|誘因|消費|行銷/,
      tip: "價格上升→需求量減少（需求法則）、供給量增加（供給法則）；影響消費者或生產者改變行為的條件就是「誘因」（正向獎勵或負向處罰）。"
    },
    {
      pattern: /匯率|升值|貶值|貿易|出口|進口|出超|入超|全球化/,
      tip: "臺幣「升值」（1美元換更少臺幣）：有利「進口」與出國旅遊（買外國貨變便宜），不利「出口」；臺幣「貶值」則相反，有利「出口」賺外匯。出超＝出口＞進口。"
    },
    {
      pattern: /外部成本|外部效益|公共財|環境|汙染/,
      tip: "「外部成本」是生產或消費行為把壞處轉嫁給第三人（如工廠排廢水），政府常透過課稅、罰款或立法管制讓外部成本內部化。"
    },
    {
      pattern: /貨幣|儲值卡|信用卡|外幣|銀行/,
      tip: "貨幣三大功能：交易媒介、計價單位、價值儲存。「信用卡」是先消費後付款（延後支付／信用貸款工具），本身不是貨幣；「儲值卡」是預先儲值扣款。"
    },
    {
      pattern: /憲法|基本人權|平等權|自由權|受益權|參政權|釋憲|違憲/,
      tip: "憲法是國家根本大法（位階最高，法律與命令皆不可牴觸），也是「人民權利的保障書」。國家限制基本人權時，須符合法律保留原則與比例原則。"
    },
    {
      pattern: /性別|平權|刻板印象|多元文化|新住民|移工|文化/,
      tip: "面對文化與性別差異，應先覺察背後的「刻板印象」或「文化位階（我族中心主義）」，秉持尊重、包容與實質平等（因差異給予合理協助）的態度。"
    },
    {
      pattern: /媒體|傳播|社群網路|資訊倫理|假訊息|公共意見/,
      tip: "媒體與社群網路在形成公共意見時，可能因立場或演算法產生偏頗；閱聽人應具備「媒體識讀」能力，多方查證、不輕信轉傳未經證實的訊息。"
    }
  ];

  const matchedRule = insightRules.find(r => r.pattern.test(fullText));
  const specificTip = matchedRule
    ? matchedRule.tip
    : `請抓住題幹情境的核心關鍵字，對照「${topic}」的基本定義，並確認選項「(${ansLetter}) ${correctText}」最符合題意要求。`;

  // 從 108 課綱對照庫找出最相關的條目
  let stdLine = '';
  const standards = window.CIVICS_CURRICULUM_STANDARDS || [];
  if (standards.length > 0) {
    let bestStd = null;
    let bestScore = 0;
    standards.forEach(s => {
      const itemText = (s.item || '').replace(/^[a-z]\./, '');
      const words = itemText.split(/[、，\s]+/).filter(w => w.length >= 2);
      let sc = 0;
      words.forEach(w => { if (fullText.includes(w)) sc += 2; });
      if (sc > bestScore) {
        bestScore = sc;
        bestStd = s;
      }
    });
    if (bestStd && bestScore > 0) {
      stdLine = `\n◆ 課綱對照：${bestStd.code}（${bestStd.item}）─ ${bestStd.content}`;
    }
  }

  let explanation = q.explanation;
  if (!explanation) {
    explanation = `本題正確答案為【(${ansLetter}) ${correctText}】。
◆ 核心領域：${category} ─ ${topic}${stdLine}
◆ 破題關鍵：${specificTip}`;
  }

  return {
    ...q,
    options,
    optA,
    optB,
    optC,
    optD,
    year: cleanYear,
    question: cleanQuestion,
    category,
    topic,
    explanation
  };
}

// ==========================================
// 2. 系統狀態管理 (System State)
// ==========================================
const state = {
  allQuestions: [],
  filteredQuestions: [],
  currentIndex: 0,
  userAnswers: JSON.parse(localStorage.getItem('gongmin_user_answers') || '{}'), // { [questionId]: { chosen: 'A', isCorrect: true/false } }
  bookmarks: new Set(JSON.parse(localStorage.getItem('gongmin_bookmarks') || '[]')),
  theme: localStorage.getItem('gongmin_theme') === 'light' ? 'light' : 'dark', // 僅明暗兩種
  soundEnabled: localStorage.getItem('gongmin_sound') !== 'false',
  fontSizeLevel: parseInt(localStorage.getItem('gongmin_fontsize') || '2', 10),
  hideOptions: false,
  keyword: '',
  selectedYear: 'all',
  selectedCategory: 'all',
  selectedStatus: 'all', // 'all' | 'wrong' | 'bookmarked'
  
  // 小畫家狀態
  isDrawingMode: false,
  penColor: '#ef4444',
  penWidth: 4,
  isEraser: false
};

// ==========================================
// 3. Web Audio 音效合成器 (可靜音)
// ==========================================
class SoundFX {
  constructor() {
    this.ctx = null;
  }
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
  }
  playCorrect() {
    if (!state.soundEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc1.type = 'sine';
      osc2.type = 'triangle';
      
      osc1.frequency.setValueAtTime(523.25, now);
      osc1.frequency.exponentialRampToValueAtTime(783.99, now + 0.12);
      osc1.frequency.exponentialRampToValueAtTime(1046.50, now + 0.25);
      
      osc2.frequency.setValueAtTime(659.25, now);
      osc2.frequency.exponentialRampToValueAtTime(987.77, now + 0.2);
      
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.45);
      osc2.stop(now + 0.45);
    } catch (e) {
      console.warn("Audio play blocked", e);
    }
  }
  playWrong() {
    if (!state.soundEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.setValueAtTime(196, now + 0.1);
      
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.3);
    } catch (e) {
      console.warn("Audio play blocked", e);
    }
  }
  playClick() {
    if (!state.soundEnabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(400, now + 0.05);
      
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.05);
    } catch (e) {
      console.warn("Audio play blocked", e);
    }
  }
}
const sound = new SoundFX();

// ==========================================
// 4. 小畫家電子筆記系統 (Whiteboard Canvas Engine with Undo/Redo)
// ==========================================
class DrawingBoard {
  constructor() {
    this.canvas = document.getElementById('paint-canvas');
    this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
    this.isDrawing = false;
    this.history = [];
    this.historyIndex = -1;
    this.maxHistory = 30;
  }

  init() {
    if (!this.canvas) return;
    this.resize();
    window.addEventListener('resize', () => this.resize());

    // 滑鼠繪製事件
    this.canvas.addEventListener('mousedown', (e) => this.startDraw(e));
    this.canvas.addEventListener('mousemove', (e) => this.draw(e));
    this.canvas.addEventListener('mouseup', () => this.stopDraw());
    this.canvas.addEventListener('mouseleave', () => this.stopDraw());

    // 觸控繪製事件 (iPad / 觸控螢幕)
    this.canvas.addEventListener('touchstart', (e) => this.startDraw(e), { passive: false });
    this.canvas.addEventListener('touchmove', (e) => this.draw(e), { passive: false });
    this.canvas.addEventListener('touchend', () => this.stopDraw());
  }

  resize() {
    if (!this.canvas) return;
    const parent = this.canvas.parentElement;
    if (!parent) return;

    // 保存現有繪製內容
    let tempCanvas = null;
    if (this.canvas.width > 0 && this.canvas.height > 0) {
      tempCanvas = document.createElement('canvas');
      tempCanvas.width = this.canvas.width;
      tempCanvas.height = this.canvas.height;
      tempCanvas.getContext('2d').drawImage(this.canvas, 0, 0);
    }

    this.canvas.width = parent.clientWidth;
    this.canvas.height = parent.clientHeight;

    if (tempCanvas && this.ctx) {
      this.ctx.drawImage(tempCanvas, 0, 0);
    }
  }

  getPos(e) {
    const rect = this.canvas.getBoundingClientRect();
    const clientX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  startDraw(e) {
    if (!state.isDrawingMode) return;
    this.isDrawing = true;
    const pos = this.getPos(e);
    
    this.ctx.beginPath();
    this.ctx.moveTo(pos.x, pos.y);
    this.ctx.lineCap = 'round';
    this.ctx.lineJoin = 'round';
    
    if (state.isEraser) {
      this.ctx.globalCompositeOperation = 'destination-out';
      this.ctx.lineWidth = state.penWidth * 4;
    } else {
      this.ctx.globalCompositeOperation = 'source-over';
      this.ctx.strokeStyle = state.penColor;
      this.ctx.lineWidth = state.penWidth;
    }

    e.preventDefault();
  }

  draw(e) {
    if (!this.isDrawing || !state.isDrawingMode) return;
    const pos = this.getPos(e);
    this.ctx.lineTo(pos.x, pos.y);
    this.ctx.stroke();
    e.preventDefault();
  }

  stopDraw() {
    if (!this.isDrawing) return;
    this.isDrawing = false;
    this.ctx.closePath();
    this.saveState();
  }

  saveState() {
    if (!this.ctx) return;
    // 截斷 redo 歷史
    if (this.historyIndex < this.history.length - 1) {
      this.history = this.history.slice(0, this.historyIndex + 1);
    }
    
    const snapshot = this.ctx.getImageData(0, 0, this.canvas.width, this.canvas.height);
    this.history.push(snapshot);
    if (this.history.length > this.maxHistory) {
      this.history.shift();
    } else {
      this.historyIndex++;
    }
  }

  undo() {
    if (this.historyIndex > 0) {
      this.historyIndex--;
      this.ctx.putImageData(this.history[this.historyIndex], 0, 0);
      sound.playClick();
    } else if (this.historyIndex === 0) {
      this.clear();
      this.historyIndex = -1;
      sound.playClick();
    }
  }

  redo() {
    if (this.historyIndex < this.history.length - 1) {
      this.historyIndex++;
      this.ctx.putImageData(this.history[this.historyIndex], 0, 0);
      sound.playClick();
    }
  }

  clear() {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.saveState();
  }
}

const whiteboard = new DrawingBoard();

// ==========================================
// 5. 吉祥物互動與智慧拖曳引擎 (LiyuChillGuy)
// ==========================================
function initMascot() {
  const container = document.getElementById('mascot-container');
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let initialLeft = 0;
  let initialTop = 0;
  let hasMoved = false;

  container.addEventListener('click', () => {
    if (!hasMoved) {
      sound.playClick();
    }
  });

  function onPointerDown(e) {
    isDragging = true;
    hasMoved = false;
    const clientX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
    
    startX = clientX;
    startY = clientY;
    
    const rect = container.getBoundingClientRect();
    initialLeft = rect.left;
    initialTop = rect.top;
    
    container.style.right = 'auto';
    container.style.bottom = 'auto';
    container.style.left = `${initialLeft}px`;
    container.style.top = `${initialTop}px`;
    
    document.addEventListener('mousemove', onPointerMove, { passive: false });
    document.addEventListener('mouseup', onPointerUp);
    document.addEventListener('touchmove', onPointerMove, { passive: false });
    document.addEventListener('touchend', onPointerUp);
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    const clientX = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const clientY = e.clientY ?? e.touches?.[0]?.clientY ?? 0;
    
    const dx = clientX - startX;
    const dy = clientY - startY;
    
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      hasMoved = true;
    }
    
    let newLeft = initialLeft + dx;
    let newTop = initialTop + dy;
    
    const maxLeft = window.innerWidth - container.offsetWidth;
    const maxTop = window.innerHeight - container.offsetHeight;
    
    newLeft = Math.max(6, Math.min(newLeft, maxLeft - 6));
    newTop = Math.max(6, Math.min(newTop, maxTop - 6));
    
    container.style.left = `${newLeft}px`;
    container.style.top = `${newTop}px`;
    e.preventDefault();
  }

  function onPointerUp() {
    isDragging = false;
    document.removeEventListener('mousemove', onPointerMove);
    document.removeEventListener('mouseup', onPointerUp);
    document.removeEventListener('touchmove', onPointerMove);
    document.removeEventListener('touchend', onPointerUp);
  }

  container.addEventListener('mousedown', onPointerDown);
  container.addEventListener('touchstart', onPointerDown, { passive: false });

  window.addEventListener('resize', () => {
    const rect = container.getBoundingClientRect();
    const maxLeft = window.innerWidth - container.offsetWidth - 10;
    const maxTop = window.innerHeight - container.offsetHeight - 10;
    
    if (rect.left > maxLeft) container.style.left = `${Math.max(10, maxLeft)}px`;
    if (rect.top > maxTop) container.style.top = `${Math.max(10, maxTop)}px`;
  });
}

// ==========================================
// 6. 渲染與頁面控制 (Render & Display)
// ==========================================
function renderQuestion() {
  const q = state.filteredQuestions[state.currentIndex];
  const totalFiltered = state.filteredQuestions.length;
  const totalAll = state.allQuestions.length;

  if (!q) {
    document.getElementById('question-text').innerHTML = '<i class="fa-solid fa-triangle-exclamation" style="color: var(--accent-gold);"></i> 查無符合條件的會考試題，請嘗試清除篩選條件！';
    document.getElementById('options-container').innerHTML = '';
    return;
  }

  // 換題時重設小畫家白板
  whiteboard.clear();

  // 更新導覽與計數
  const idBadge = document.getElementById('current-id-badge');
  if (totalFiltered === totalAll) {
    idBadge.innerHTML = `<i class="fa-solid fa-graduation-cap"></i> 第 ${q.id} 題 / 共 ${totalAll} 題`;
  } else {
    idBadge.innerHTML = `<i class="fa-solid fa-graduation-cap"></i> 第 ${state.currentIndex + 1} / ${totalFiltered} 題 (會考原第 ${q.id} 題)`;
  }
  
  document.getElementById('year-badge').innerHTML = `<i class="fa-solid fa-calendar-check"></i> ${q.year || '會考題'}`;
  document.getElementById('category-badge').innerHTML = `<i class="fa-solid fa-layer-group"></i> ${q.category}`;
  
  const jumpInput = document.getElementById('jump-input');
  if (jumpInput) {
    jumpInput.value = q.id;
    jumpInput.max = totalAll;
  }

  // 題幹文字
  const questionTextBox = document.getElementById('question-text');
  questionTextBox.textContent = q.question;

  // 若為適合視覺化圖表輔助的情境題，使用程式繪製 SVG 圖表
  renderQuestionChart(q);

  // 選項按鈕
  const optionsBox = document.getElementById('options-container');
  optionsBox.innerHTML = '';
  optionsBox.className = state.hideOptions ? 'options-container hidden-options' : 'options-container';

  const letters = ['A', 'B', 'C', 'D'];
  const userAns = state.userAnswers[q.id];

  letters.forEach(letter => {
    const optText = (q.options && q.options[letter]) || q['opt' + letter] || '';
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.dataset.letter = letter;

    let iconHtml = '<i class="fa-regular fa-circle option-status-icon"></i>';
    
    // 如果之前做過這題，呈現作答歷史
    if (userAns) {
      if (userAns.isCorrect && letter === q.answer) {
        btn.classList.add('is-correct');
        iconHtml = '<i class="fa-solid fa-circle-check option-status-icon"></i>';
      } else if (!userAns.isCorrect && userAns.chosen === letter) {
        btn.classList.add('is-wrong');
        iconHtml = '<i class="fa-solid fa-circle-xmark option-status-icon"></i>';
      }
    }

    btn.innerHTML = `
      <div class="option-letter">${letter}</div>
      <div class="option-content">${optText}</div>
      ${iconHtml}
    `;

    btn.addEventListener('click', () => handleOptionSelect(letter));
    optionsBox.appendChild(btn);
  });

  // 解析卡片 (預設關閉)
  const expCard = document.getElementById('explanation-card');
  const expBody = document.getElementById('exp-body');
  const expCorrectPill = document.getElementById('exp-correct-pill');
  
  expCorrectPill.innerHTML = `<i class="fa-solid fa-check"></i> 標準正解：(${q.answer})`;
  expBody.textContent = q.explanation;
  
  expCard.classList.remove('active');
  document.getElementById('btn-toggle-answer').innerHTML = '<i class="fa-solid fa-lightbulb"></i> 揭曉正解與解析';

  // 收藏狀態
  const bookmarkBtn = document.getElementById('btn-bookmark');
  if (bookmarkBtn) {
    if (state.bookmarks.has(q.id)) {
      bookmarkBtn.innerHTML = '<i class="fa-solid fa-bookmark" style="color: var(--accent-gold);"></i>';
      bookmarkBtn.title = '取消收藏此題';
    } else {
      bookmarkBtn.innerHTML = '<i class="fa-regular fa-bookmark"></i>';
      bookmarkBtn.title = '加入錯題/重點收藏本';
    }
  }

  // 重測按鈕
  const resetBtn = document.getElementById('btn-reset-q');
  if (resetBtn) {
    resetBtn.style.display = userAns ? 'inline-flex' : 'none';
  }

  document.getElementById('btn-prev').disabled = state.currentIndex === 0;
  document.getElementById('btn-next').disabled = state.currentIndex === state.filteredQuestions.length - 1;

  localStorage.setItem('gongmin_last_question_id', String(q.id));

  updateDrawerGrid();
  updateStats();
  updateFilterBar();
  if (typeof resetAICardForQuestion === 'function') {
    resetAICardForQuestion(q);
  }
}

/**
 * 關鍵需求實作：不要一點錯就跑出正確答案！
 * 點錯時只將該選項標紅並抖動，不揭露正確答案與解析，讓學生繼續思考或重選。
 */
function handleOptionSelect(chosenLetter) {
  const q = state.filteredQuestions[state.currentIndex];
  if (!q) return;

  const isCorrect = (chosenLetter === q.answer);
  state.userAnswers[q.id] = { chosen: chosenLetter, isCorrect };

  const clickedBtn = document.querySelector(`.option-btn[data-letter="${chosenLetter}"]`);
  const icon = clickedBtn ? clickedBtn.querySelector('.option-status-icon') : null;

  if (isCorrect) {
    // 答對：標綠、音效、彩帶、自動揭曉解析
    sound.playCorrect();
    createConfetti();
    if (clickedBtn) {
      clickedBtn.classList.remove('is-wrong');
      clickedBtn.classList.add('is-correct');
      if (icon) icon.className = 'fa-solid fa-circle-check option-status-icon';
    }
    toggleAnswer(true); // 答對了才揭曉解析
  } else {
    // 答錯：標紅抖動，絕不偷看正解，讓學生再想想
    sound.playWrong();
    if (clickedBtn) {
      clickedBtn.classList.remove('is-correct');
      clickedBtn.classList.add('is-wrong');
      if (icon) icon.className = 'fa-solid fa-circle-xmark option-status-icon';
    }
  }

  // 顯示重測本題按鈕
  const resetBtn = document.getElementById('btn-reset-q');
  if (resetBtn) resetBtn.style.display = 'inline-flex';

  // 儲存至本機
  localStorage.setItem('gongmin_user_answers', JSON.stringify(state.userAnswers));

  updateStats();
  updateDrawerGrid();
}

// 重測本題 (Reset Current Question)
function resetCurrentQuestion() {
  const q = state.filteredQuestions[state.currentIndex];
  if (!q) return;

  delete state.userAnswers[q.id];
  localStorage.setItem('gongmin_user_answers', JSON.stringify(state.userAnswers));
  renderQuestion();
  sound.playClick();
}

// 一鍵清除所有設定與紀錄 (Reset All Settings & Records)
function resetAllRecords() {
  const confirmed = confirm(
    "確定要一鍵清除「全部」本機設定與紀錄嗎？\n（包含：作答紀錄、重點收藏、Gemini API Key、AI 快取、明暗主題、字體大小與音效設定）"
  );
  if (!confirmed) return;

  const keysToClear = [
    'gongmin_user_answers',
    'gongmin_bookmarks',
    'gongmin_theme',
    'gongmin_sound',
    'gongmin_fontsize',
    'gongmin_last_question_id',
    'gongmin_gemini_api_key',
    'gongmin_gemini_model',
    'gongmin_ai_analysis_cache',
    'gongmin_ai_curriculum_cache'
  ];
  keysToClear.forEach(k => localStorage.removeItem(k));

  state.userAnswers = {};
  state.bookmarks.clear();
  state.theme = 'dark';
  state.soundEnabled = true;
  state.fontSizeLevel = 2;
  state.currentIndex = 0;

  applyTheme();
  applyFontSize(2);
  const soundBtn = document.getElementById('btn-sound');
  if (soundBtn) soundBtn.innerHTML = '<i class="fa-solid fa-volume-high"></i>';

  clearFilters();
  renderQuestion();
  buildDrawerGrid();
  updateStats();
  if (typeof updateAIStatusIndicator === 'function') updateAIStatusIndicator();
  if (typeof renderDataSummary === 'function') renderDataSummary();
  document.getElementById('data-modal-overlay')?.classList.remove('open');
  sound.playClick();
  showToast('已一鍵清除所有本機設定與練習紀錄！', 'success');
}

// 主動點擊「揭曉正解與解析」時才全面公佈
function toggleAnswer(forceOpen = false) {
  const expCard = document.getElementById('explanation-card');
  const btn = document.getElementById('btn-toggle-answer');
  if (!expCard) return;

  if (forceOpen || !expCard.classList.contains('active')) {
    expCard.classList.add('active');
    btn.innerHTML = '<i class="fa-solid fa-eye-slash"></i> 隱藏答案與解析';
    
    // 將正解選項點亮
    const q = state.filteredQuestions[state.currentIndex];
    const correctBtn = document.querySelector(`.option-btn[data-letter="${q.answer}"]`);
    if (correctBtn) {
      correctBtn.classList.add('is-correct');
      const icon = correctBtn.querySelector('.option-status-icon');
      if (icon) icon.className = 'fa-solid fa-circle-check option-status-icon';
    }
  } else {
    expCard.classList.remove('active');
    btn.innerHTML = '<i class="fa-solid fa-lightbulb"></i> 揭曉正解與解析';
  }
}

function goToQuestion(index) {
  if (index >= 0 && index < state.filteredQuestions.length) {
    state.currentIndex = index;
    renderQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    sound.playClick();
  }
}

function nextQuestion() {
  if (state.currentIndex < state.filteredQuestions.length - 1) {
    goToQuestion(state.currentIndex + 1);
  }
}

function prevQuestion() {
  if (state.currentIndex > 0) {
    goToQuestion(state.currentIndex - 1);
  }
}

function randomQuestion() {
  if (state.filteredQuestions.length === 0) return;
  const rand = Math.floor(Math.random() * state.filteredQuestions.length);
  goToQuestion(rand);
}

function updateStats() {
  const totalAnswered = Object.keys(state.userAnswers).length;
  let correctCount = 0;
  for (const id in state.userAnswers) {
    if (state.userAnswers[id].isCorrect) correctCount++;
  }
  const accuracy = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

  const answeredEl = document.getElementById('stat-answered');
  const correctEl = document.getElementById('stat-correct');
  const accuracyEl = document.getElementById('stat-accuracy');
  const progressFill = document.getElementById('progress-fill');

  if (answeredEl) answeredEl.textContent = `${totalAnswered} / ${state.allQuestions.length}`;
  if (correctEl) correctEl.textContent = `${correctCount} 題`;
  if (accuracyEl) accuracyEl.textContent = `${accuracy}%`;
  
  if (progressFill) {
    const progress = (totalAnswered / state.allQuestions.length) * 100;
    progressFill.style.width = `${progress}%`;
  }
}

function updateFilterBar() {
  const bar = document.getElementById('active-filter-bar');
  const textEl = document.getElementById('filter-desc-text');
  if (!bar || !textEl) return;

  const parts = [];
  if (state.selectedYear !== 'all') parts.push(`${state.selectedYear}年會考`);
  if (state.selectedCategory !== 'all') parts.push(state.selectedCategory);
  if (state.selectedStatus === 'wrong') parts.push('我的錯題');
  if (state.selectedStatus === 'bookmarked') parts.push('重點收藏');
  if (state.keyword) parts.push(`關鍵字"${state.keyword}"`);

  if (parts.length > 0) {
    bar.classList.add('show');
    textEl.textContent = `篩選：${parts.join(' ‧ ')} (${state.filteredQuestions.length} 題)`;
  } else {
    bar.classList.remove('show');
  }
}

function clearFilters() {
  state.selectedYear = 'all';
  state.selectedCategory = 'all';
  state.selectedStatus = 'all';
  state.keyword = '';
  
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';

  document.querySelectorAll('.chip-btn').forEach(c => c.classList.remove('active'));
  document.querySelector('.year-chip[data-year="all"]')?.classList.add('active');
  document.querySelector('.cat-chip[data-cat="all"]')?.classList.add('active');
  document.querySelector('.status-chip[data-status="all"]')?.classList.add('active');

  applyFilters();
}

// ==========================================
// 7. 抽屜導航 (Drawer & Filter)
// ==========================================
function buildDrawerGrid() {
  const container = document.getElementById('drawer-grid');
  const countBadge = document.getElementById('drawer-count-badge');
  if (countBadge) {
    countBadge.textContent = `共 ${state.filteredQuestions.length} 題`;
  }
  if (!container) return;
  container.innerHTML = '';

  state.filteredQuestions.forEach((q, idx) => {
    const item = document.createElement('div');
    item.className = 'grid-item';
    const shortYear = (q.year || '').replace(/[^\d]/g, '') || '會考';
    item.innerHTML = `<span class="grid-item-year">${shortYear}</span><span class="grid-item-num">${q.id}</span>`;
    item.dataset.index = idx;

    const userAns = state.userAnswers[q.id];
    if (userAns) {
      if (userAns.isCorrect) item.classList.add('correct');
      else item.classList.add('wrong');
    }
    if (state.bookmarks.has(q.id)) {
      item.classList.add('bookmarked');
    }
    if (idx === state.currentIndex) {
      item.classList.add('active');
    }

    item.addEventListener('click', () => {
      goToQuestion(idx);
      closeDrawer();
    });

    container.appendChild(item);
  });
}

function updateDrawerGrid() {
  const items = document.querySelectorAll('.grid-item');
  items.forEach(item => {
    const idx = parseInt(item.dataset.index, 10);
    const q = state.filteredQuestions[idx];
    if (!q) return;

    item.className = 'grid-item';
    if (idx === state.currentIndex) item.classList.add('active');
    
    const userAns = state.userAnswers[q.id];
    if (userAns) {
      if (userAns.isCorrect) item.classList.add('correct');
      else item.classList.add('wrong');
    }
    if (state.bookmarks.has(q.id)) item.classList.add('bookmarked');
  });
}

function openDrawer() {
  document.getElementById('drawer-panel')?.classList.add('active');
  document.getElementById('drawer-overlay')?.classList.add('active');
  sound.playClick();
}

function closeDrawer() {
  document.getElementById('drawer-panel')?.classList.remove('active');
  document.getElementById('drawer-overlay')?.classList.remove('active');
}

function applyFilters() {
  const kw = state.keyword.toLowerCase().trim();
  const year = state.selectedYear;
  const cat = state.selectedCategory;
  const status = state.selectedStatus;

  state.filteredQuestions = state.allQuestions.filter(q => {
    const matchKw = !kw || 
      q.question.toLowerCase().includes(kw) || 
      (q.options?.A || '').toLowerCase().includes(kw) ||
      (q.options?.B || '').toLowerCase().includes(kw) ||
      (q.options?.C || '').toLowerCase().includes(kw) ||
      (q.options?.D || '').toLowerCase().includes(kw) ||
      q.id.toString() === kw;

    const matchYear = (year === 'all') || (q.year && q.year.includes(year));
    const matchCat = (cat === 'all') || (q.category && q.category.includes(cat));

    let matchStatus = true;
    if (status === 'wrong') {
      matchStatus = state.userAnswers[q.id] && !state.userAnswers[q.id].isCorrect;
    } else if (status === 'bookmarked') {
      matchStatus = state.bookmarks.has(q.id);
    }

    return matchKw && matchYear && matchCat && matchStatus;
  });

  state.currentIndex = 0;
  renderQuestion();
  buildDrawerGrid();
}

// ==========================================
// 8. 答對彩帶慶祝特效
// ==========================================
function createConfetti() {
  const canvas = document.createElement('canvas');
  canvas.style.position = 'fixed';
  canvas.style.inset = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '99999';
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ['#f59e0b', '#10b981', '#06b6d4', '#ec4899', '#8b5cf6', '#3b82f6'];

  for (let i = 0; i < 70; i++) {
    particles.push({
      x: canvas.width / 2 + (Math.random() - 0.5) * 200,
      y: canvas.height * 0.4,
      vx: (Math.random() - 0.5) * 14,
      vy: Math.random() * -12 - 4,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vRot: (Math.random() - 0.5) * 10
    });
  }

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.4;
      p.rotation += p.vRot;

      if (p.y < canvas.height) alive = true;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });

    frame++;
    if (alive && frame < 120) {
      requestAnimationFrame(animate);
    } else {
      canvas.remove();
    }
  }
  requestAnimationFrame(animate);
}

// ==========================================
// 9. 鍵盤快捷鍵與觸控翻題
// ==========================================
function initKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const dataOverlay = document.getElementById('data-modal-overlay');
      if (dataOverlay && dataOverlay.classList.contains('open')) {
        dataOverlay.classList.remove('open');
        return;
      }
      const diagnoseOverlay = document.getElementById('diagnose-modal-overlay');
      if (diagnoseOverlay && diagnoseOverlay.classList.contains('open')) {
        diagnoseOverlay.classList.remove('open');
        return;
      }
      const currOverlay = document.getElementById('curriculum-modal-overlay');
      if (currOverlay && currOverlay.classList.contains('open')) {
        closeCurriculumModal();
        return;
      }
      const aiOverlay = document.getElementById('ai-modal-overlay');
      if (aiOverlay && aiOverlay.classList.contains('open')) {
        closeAIModal();
        return;
      }
    }
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;

    // Ctrl+Z (Undo) / Ctrl+Y (Redo)
    if (e.ctrlKey && (e.key === 'z' || e.key === 'Z')) {
      e.preventDefault();
      whiteboard.undo();
      return;
    }
    if (e.ctrlKey && (e.key === 'y' || e.key === 'Y')) {
      e.preventDefault();
      whiteboard.redo();
      return;
    }

    switch (e.key) {
      case 'ArrowRight':
      case 'PageDown':
        nextQuestion();
        break;
      case 'ArrowLeft':
      case 'PageUp':
        prevQuestion();
        break;
      case ' ':
      case 'Enter':
        e.preventDefault();
        toggleAnswer();
        break;
      case 'a':
      case 'A':
      case '1':
        handleOptionSelect('A');
        break;
      case 'b':
      case 'B':
      case '2':
        handleOptionSelect('B');
        break;
      case 'c':
      case 'C':
      case '3':
        handleOptionSelect('C');
        break;
      case 'd':
      case 'D':
      case '4':
        handleOptionSelect('D');
        break;
      case 'f':
      case 'F':
        toggleFullscreen();
        break;
      case 'h':
      case 'H':
        toggleHideOptions();
        break;
      case 'p':
      case 'P':
        toggleDrawingMode();
        break;
      case 'r':
      case 'R':
        randomQuestion();
        break;
      case 'Escape':
        if (document.body.classList.contains('fullscreen-mode')) {
          toggleFullscreen();
        } else {
          closeDrawer();
        }
        break;
    }
  });

  // 手勢滑動翻題
  let touchStartX = 0;
  let touchStartY = 0;

  document.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  document.addEventListener('touchend', (e) => {
    // 如果正在小畫家畫筆模式，不觸發翻題
    if (state.isDrawingMode) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;

    if (Math.abs(diffX) > 60 && Math.abs(diffY) < 50) {
      if (diffX < 0) nextQuestion();
      else prevQuestion();
    }
  }, { passive: true });
}

function toggleFullscreen() {
  const isCurrentlyFs = document.body.classList.contains('fullscreen-mode');
  
  if (!isCurrentlyFs) {
    document.body.classList.add('fullscreen-mode');
    if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    }
  } else {
    document.body.classList.remove('fullscreen-mode');
    if (document.exitFullscreen && document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
  }

  const btn = document.getElementById('btn-fullscreen');
  if (document.body.classList.contains('fullscreen-mode')) {
    if (btn) btn.innerHTML = '<i class="fa-solid fa-compress"></i>';
  } else {
    if (btn) btn.innerHTML = '<i class="fa-solid fa-expand"></i>';
  }
  sound.playClick();
}

// 監聽瀏覽器原生全螢幕變化 (例如按了 F11 或 Esc)
document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && document.body.classList.contains('fullscreen-mode')) {
    document.body.classList.remove('fullscreen-mode');
    const btn = document.getElementById('btn-fullscreen');
    if (btn) btn.innerHTML = '<i class="fa-solid fa-expand"></i>';
  }
});

function toggleHideOptions() {
  state.hideOptions = !state.hideOptions;
  const optionsBox = document.getElementById('options-container');
  if (optionsBox) {
    optionsBox.className = state.hideOptions ? 'options-container hidden-options' : 'options-container';
  }
}

// 小畫家畫筆切換
function toggleDrawingMode(forceState = null) {
  state.isDrawingMode = (forceState !== null) ? forceState : !state.isDrawingMode;
  const toolbar = document.getElementById('drawing-toolbar');
  const canvas = document.getElementById('paint-canvas');
  const btn = document.getElementById('btn-draw-toggle');

  if (state.isDrawingMode) {
    toolbar?.classList.add('active');
    canvas?.classList.add('drawing-mode');
    btn?.classList.add('active');
    whiteboard.resize();
  } else {
    toolbar?.classList.remove('active');
    canvas?.classList.remove('drawing-mode');
    btn?.classList.remove('active');
  }
}

// ==========================================
// 10. 明暗兩種主題切換 (僅明暗模式)
// ==========================================
function toggleTheme() {
  state.theme = (state.theme === 'light') ? 'dark' : 'light';
  applyTheme();
  sound.playClick();
}

function applyTheme() {
  if (state.theme === 'light') {
    document.documentElement.setAttribute('data-theme', 'light');
    document.getElementById('theme-toggle').innerHTML = '<i class="fa-solid fa-moon"></i>';
    document.getElementById('theme-toggle').title = '切換為暗色黑板模式';
  } else {
    document.documentElement.removeAttribute('data-theme');
    document.getElementById('theme-toggle').innerHTML = '<i class="fa-solid fa-sun"></i>';
    document.getElementById('theme-toggle').title = '切換為明亮白板模式';
  }
  localStorage.setItem('gongmin_theme', state.theme);
}

function applyFontSize(level) {
  state.fontSizeLevel = Math.max(1, Math.min(level, 4));
  const sizes = { 1: '1.15rem', 2: '1.3rem', 3: '1.5rem', 4: '1.75rem' };
  document.documentElement.style.setProperty('--slide-font-size', sizes[state.fontSizeLevel]);
  localStorage.setItem('gongmin_fontsize', state.fontSizeLevel);
}

// ==========================================
// 11. 初始化啟動 (Application Entry)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const rawData = window.QUESTIONS_DATA || [];
  state.allQuestions = rawData.map(enrichQuestionData);
  state.filteredQuestions = [...state.allQuestions];

  // 自動還原上次停留題號
  const lastQId = parseInt(localStorage.getItem('gongmin_last_question_id') || '', 10);
  if (!Number.isNaN(lastQId)) {
    const savedIdx = state.filteredQuestions.findIndex(q => q.id === lastQId);
    if (savedIdx !== -1) state.currentIndex = savedIdx;
  }

  applyTheme();
  applyFontSize(state.fontSizeLevel);

  const soundBtn = document.getElementById('btn-sound');
  if (soundBtn) {
    soundBtn.innerHTML = state.soundEnabled ? '<i class="fa-solid fa-volume-high"></i>' : '<i class="fa-solid fa-volume-xmark"></i>';
  }

  renderQuestion();
  buildDrawerGrid();
  initMascot();
  initKeyboardShortcuts();
  whiteboard.init();

  // 明暗主題切換按鈕
  document.getElementById('theme-toggle')?.addEventListener('click', toggleTheme);

  // 導覽按鈕
  document.getElementById('btn-prev')?.addEventListener('click', prevQuestion);
  document.getElementById('btn-next')?.addEventListener('click', nextQuestion);
  document.getElementById('btn-random')?.addEventListener('click', randomQuestion);
  document.getElementById('btn-toggle-answer')?.addEventListener('click', () => toggleAnswer());
  document.getElementById('btn-reset-q')?.addEventListener('click', resetCurrentQuestion);
  document.getElementById('btn-clear-filter')?.addEventListener('click', clearFilters);

  // 抽屜控制
  document.getElementById('btn-drawer')?.addEventListener('click', openDrawer);
  document.getElementById('btn-close-drawer')?.addEventListener('click', closeDrawer);
  document.getElementById('drawer-overlay')?.addEventListener('click', closeDrawer);
  document.getElementById('btn-fullscreen')?.addEventListener('click', toggleFullscreen);
  document.getElementById('btn-exit-fullscreen')?.addEventListener('click', toggleFullscreen);
  document.getElementById('btn-reset-all')?.addEventListener('click', resetAllRecords);

  // 小畫家控制
  document.getElementById('btn-draw-toggle')?.addEventListener('click', () => toggleDrawingMode());
  document.getElementById('btn-undo')?.addEventListener('click', () => whiteboard.undo());
  document.getElementById('btn-redo')?.addEventListener('click', () => whiteboard.redo());
  document.getElementById('btn-clear-canvas')?.addEventListener('click', () => {
    whiteboard.clear();
    sound.playClick();
  });
  document.getElementById('btn-close-draw')?.addEventListener('click', () => toggleDrawingMode(false));

  // 筆刷顏色切換
  document.querySelectorAll('.color-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
      document.getElementById('btn-eraser')?.classList.remove('active');
      dot.classList.add('active');
      state.penColor = dot.dataset.color;
      state.isEraser = false;
      sound.playClick();
    });
  });

  // 橡皮擦
  document.getElementById('btn-eraser')?.addEventListener('click', (e) => {
    document.querySelectorAll('.color-dot').forEach(d => d.classList.remove('active'));
    e.currentTarget.classList.add('active');
    state.isEraser = true;
    sound.playClick();
  });

  // 音效開關切換
  soundBtn?.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    localStorage.setItem('gongmin_sound', state.soundEnabled);
    soundBtn.innerHTML = state.soundEnabled ? '<i class="fa-solid fa-volume-high"></i>' : '<i class="fa-solid fa-volume-xmark"></i>';
    if (state.soundEnabled) sound.playClick();
  });

  // 字體大小控制
  document.getElementById('btn-font-decrease')?.addEventListener('click', () => {
    applyFontSize(state.fontSizeLevel - 1);
    sound.playClick();
  });
  document.getElementById('btn-font-increase')?.addEventListener('click', () => {
    applyFontSize(state.fontSizeLevel + 1);
    sound.playClick();
  });
  document.getElementById('btn-font-reset')?.addEventListener('click', () => {
    applyFontSize(2);
    sound.playClick();
  });

  // 收藏按鈕
  document.getElementById('btn-bookmark')?.addEventListener('click', () => {
    const q = state.filteredQuestions[state.currentIndex];
    if (!q) return;
    if (state.bookmarks.has(q.id)) {
      state.bookmarks.delete(q.id);
    } else {
      state.bookmarks.add(q.id);
    }
    localStorage.setItem('gongmin_bookmarks', JSON.stringify([...state.bookmarks]));
    renderQuestion();
    sound.playClick();
  });

  // 跳題輸入框
  const jumpInput = document.getElementById('jump-input');
  if (jumpInput) {
    const doJump = () => {
      const targetId = parseInt(jumpInput.value, 10);
      const targetIdx = state.filteredQuestions.findIndex(q => q.id === targetId);
      if (targetIdx !== -1) {
        goToQuestion(targetIdx);
      } else {
        alert(`目前篩選範圍內無第 ${targetId} 題！請檢查題號或清除篩選。`);
      }
    };
    jumpInput.addEventListener('change', doJump);
    jumpInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        doJump();
        jumpInput.blur();
      }
    });
  }

  // 搜尋框
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.keyword = e.target.value;
      applyFilters();
    });
  }

  // 年份棋盤格篩選
  document.querySelectorAll('.year-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.year-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.selectedYear = chip.dataset.year;
      applyFilters();
    });
  });

  // 領域分類棋盤格篩選
  document.querySelectorAll('.cat-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.selectedCategory = chip.dataset.cat;
      applyFilters();
    });
  });

  // 作答狀態篩選
  document.querySelectorAll('.status-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.status-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      state.selectedStatus = chip.dataset.status;
      applyFilters();
    });
  });

  // 初始化 Gemini AI 助教功能
  initGeminiAIFeatures();
});

// ==========================================
// 11. Gemini AI 深度解析與設定介面邏輯
// ==========================================
let aiCurrentChatHistory = [];
let aiCurrentBaseAnalysis = '';
let aiIsRequesting = false;

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const iconMap = {
    success: 'fa-circle-check',
    warning: 'fa-triangle-exclamation',
    error: 'fa-circle-xmark',
    info: 'fa-circle-info'
  };
  const toast = document.createElement('div');
  toast.className = `toast-item ${type}`;
  toast.innerHTML = `<i class="fa-solid ${iconMap[type] || iconMap.info}"></i><span></span>`;
  toast.querySelector('span').textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    toast.style.transition = 'all 0.2s ease';
    setTimeout(() => toast.remove(), 220);
  }, 2600);
}

function updateAIStatusIndicator() {
  const dot = document.getElementById('ai-status-dot');
  const btn = document.getElementById('btn-ai-settings');
  if (!dot || !window.GeminiAI) return;
  const hasKey = Boolean(window.GeminiAI.getApiKey());
  dot.classList.toggle('connected', hasKey);
  dot.title = hasKey ? '已設定 Gemini API Key' : '尚未設定 API Key';
  if (btn) {
    btn.title = hasKey
      ? `Gemini AI 已就緒（目前模型：${window.GeminiAI.getModel()}）`
      : '點擊設定 Gemini AI API Key';
  }
}

function showAIModalStatus(message, type = 'info') {
  const box = document.getElementById('ai-modal-status');
  if (!box) return;
  box.textContent = message;
  box.className = `ai-modal-status ${type}`;
  box.style.display = 'block';
}

function openAIModal(hintMessage) {
  const overlay = document.getElementById('ai-modal-overlay');
  const keyInput = document.getElementById('ai-api-key-input');
  const modelSelect = document.getElementById('ai-model-select');
  const statusBox = document.getElementById('ai-modal-status');
  if (!overlay || !window.GeminiAI) return;

  if (keyInput) {
    keyInput.value = window.GeminiAI.getApiKey();
    keyInput.type = 'password';
    const eyeIcon = document.querySelector('#btn-toggle-key-vis i');
    if (eyeIcon) eyeIcon.className = 'fa-regular fa-eye';
  }
  if (modelSelect) {
    modelSelect.value = window.GeminiAI.getModel();
  }
  if (statusBox) {
    if (hintMessage) {
      showAIModalStatus(hintMessage, 'info');
    } else {
      statusBox.style.display = 'none';
    }
  }
  overlay.classList.add('open');
}

function closeAIModal() {
  document.getElementById('ai-modal-overlay')?.classList.remove('open');
}

function resetAICardForQuestion(q) {
  aiCurrentChatHistory = [];
  aiCurrentBaseAnalysis = '';

  const card = document.getElementById('ai-analysis-card');
  const body = document.getElementById('ai-analysis-body');
  const followupSec = document.getElementById('ai-followup-section');
  const chatHistoryEl = document.getElementById('ai-chat-history');
  const analyzeBtn = document.getElementById('btn-ai-analyze');

  if (card) card.classList.remove('active');
  if (body) body.innerHTML = '';
  if (followupSec) followupSec.style.display = 'none';
  if (chatHistoryEl) chatHistoryEl.innerHTML = '';

  if (analyzeBtn && q && window.GeminiAI) {
    const cached = window.GeminiAI.getCachedAnalysis(q.id);
    analyzeBtn.innerHTML = cached
      ? '<i class="fa-solid fa-wand-magic-sparkles"></i><span>查看 AI 深度解析</span>'
      : '<i class="fa-solid fa-wand-magic-sparkles"></i><span>Gemini AI 深度解析</span>';
  }
}

async function handleAIAnalyze(forceRefresh = false, bypassSpoilerGuard = false) {
  if (!window.GeminiAI) return;
  const q = state.filteredQuestions[state.currentIndex];
  if (!q) return;

  if (!window.GeminiAI.getApiKey()) {
    openAIModal('請先輸入您的 Google Gemini API Key 並儲存，即可開始進行 AI 深度解析。');
    return;
  }

  const card = document.getElementById('ai-analysis-card');
  const body = document.getElementById('ai-analysis-body');
  const modelBadge = document.getElementById('ai-model-badge');
  const followupSec = document.getElementById('ai-followup-section');
  const analyzeBtn = document.getElementById('btn-ai-analyze');

  if (!card || !body) return;

  // 若非強制重新分析且卡片已開啟且已有內容，則收合
  if (!forceRefresh && !bypassSpoilerGuard && card.classList.contains('active') && aiCurrentBaseAnalysis) {
    card.classList.remove('active');
    return;
  }

  card.classList.add('active');
  sound.playClick();

  // 專業教學防爆雷機制：尚未答對且未揭曉正解時，先提醒是否確定看解析
  const userAns = state.userAnswers[q.id];
  const expOpened = document.getElementById('explanation-card')?.classList.contains('active');
  if (!forceRefresh && !bypassSpoilerGuard && !(userAns && userAns.isCorrect) && !expOpened) {
    if (followupSec) followupSec.style.display = 'none';
    body.innerHTML = `
      <div class="ai-spoiler-guard">
        <div class="ai-spoiler-text">
          <i class="fa-solid fa-shield-halved"></i>
          <span>您還沒答對或揭曉本題答案喔！AI 解析會包含標準正解，確定要直接觀看嗎？</span>
        </div>
        <div class="ai-spoiler-actions">
          <button type="button" id="btn-spoiler-think" class="btn-ai-secondary">
            <i class="fa-solid fa-pen"></i> 先自己作答
          </button>
          <button type="button" id="btn-spoiler-reveal" class="btn-ai-primary">
            <i class="fa-solid fa-eye"></i> 直接看 AI 解析
          </button>
        </div>
      </div>
    `;
    document.getElementById('btn-spoiler-think')?.addEventListener('click', () => {
      card.classList.remove('active');
    });
    document.getElementById('btn-spoiler-reveal')?.addEventListener('click', () => {
      handleAIAnalyze(forceRefresh, true);
    });
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }

  const cached = !forceRefresh ? window.GeminiAI.getCachedAnalysis(q.id) : null;
  if (cached && cached.text) {
    aiCurrentBaseAnalysis = cached.text;
    if (modelBadge) modelBadge.textContent = `${cached.model || window.GeminiAI.getModel()} · 已快取`;
    body.innerHTML = window.GeminiAI.renderMarkdownToHtml(cached.text);
    if (followupSec) followupSec.style.display = 'block';
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }

  if (aiIsRequesting) return;
  aiIsRequesting = true;
  if (analyzeBtn) analyzeBtn.disabled = true;
  if (followupSec) followupSec.style.display = 'none';
  if (modelBadge) modelBadge.textContent = window.GeminiAI.getModel();

  body.innerHTML = `
    <div class="ai-loading-box">
      <i class="fa-solid fa-spinner fa-spin"></i>
      <span>公民神AI正在比對 108 課綱條目與整理國中生白話解析，請稍候...</span>
    </div>
  `;
  card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  try {
    const { text, model } = await window.GeminiAI.analyzeQuestion(q);
    aiCurrentBaseAnalysis = text;
    if (modelBadge) modelBadge.textContent = model;
    body.innerHTML = window.GeminiAI.renderMarkdownToHtml(text);
    if (followupSec) followupSec.style.display = 'block';
    if (analyzeBtn) {
      analyzeBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i><span>查看 AI 深度解析</span>';
    }
  } catch (err) {
    const safeMsg = window.GeminiAI.escapeHtml(err.message || '發生未知錯誤');
    body.innerHTML = `
      <div class="ai-error-box">
        <div><i class="fa-solid fa-triangle-exclamation"></i> <strong>無法取得 AI 解析：</strong>${safeMsg}</div>
        <div>
          <button type="button" class="ai-mini-btn" onclick="openAIModal()">
            <i class="fa-solid fa-gear"></i> 檢查 API Key 設定
          </button>
        </div>
      </div>
    `;
  } finally {
    aiIsRequesting = false;
    if (analyzeBtn) analyzeBtn.disabled = false;
  }
}

async function handleAIFollowUp() {
  if (!window.GeminiAI || aiIsRequesting) return;
  const q = state.filteredQuestions[state.currentIndex];
  const input = document.getElementById('ai-followup-input');
  const sendBtn = document.getElementById('btn-ai-followup-send');
  const historyEl = document.getElementById('ai-chat-history');
  if (!q || !input || !historyEl) return;

  const userText = input.value.trim();
  if (!userText) return;

  input.value = '';
  aiCurrentChatHistory.push({ role: 'user', text: userText });

  const userMsgEl = document.createElement('div');
  userMsgEl.className = 'ai-chat-msg user';
  userMsgEl.textContent = userText;
  historyEl.appendChild(userMsgEl);

  const loadingEl = document.createElement('div');
  loadingEl.className = 'ai-chat-msg model';
  loadingEl.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Gemini 老師思考中...';
  historyEl.appendChild(loadingEl);
  historyEl.scrollTop = historyEl.scrollHeight;

  aiIsRequesting = true;
  if (sendBtn) sendBtn.disabled = true;

  try {
    const reply = await window.GeminiAI.askFollowUp(
      q,
      aiCurrentBaseAnalysis,
      aiCurrentChatHistory.slice(0, -1),
      userText
    );
    aiCurrentChatHistory.push({ role: 'model', text: reply });
    loadingEl.innerHTML = window.GeminiAI.renderMarkdownToHtml(reply);
  } catch (err) {
    const safeErr = window.GeminiAI.escapeHtml(err.message || '回覆失敗');
    loadingEl.innerHTML = `<span style="color: var(--accent-red);"><i class="fa-solid fa-triangle-exclamation"></i> ${safeErr}</span>`;
  } finally {
    aiIsRequesting = false;
    if (sendBtn) sendBtn.disabled = false;
    historyEl.scrollTop = historyEl.scrollHeight;
  }
}

function initGeminiAIFeatures() {
  updateAIStatusIndicator();

  document.getElementById('btn-ai-settings')?.addEventListener('click', () => {
    sound.playClick();
    openAIModal();
  });

  document.getElementById('btn-close-ai-modal')?.addEventListener('click', closeAIModal);
  document.getElementById('ai-modal-overlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'ai-modal-overlay') closeAIModal();
  });

  // 顯示 / 隱藏 API Key
  document.getElementById('btn-toggle-key-vis')?.addEventListener('click', (e) => {
    const input = document.getElementById('ai-api-key-input');
    const icon = e.currentTarget.querySelector('i');
    if (!input) return;
    if (input.type === 'password') {
      input.type = 'text';
      if (icon) icon.className = 'fa-regular fa-eye-slash';
    } else {
      input.type = 'password';
      if (icon) icon.className = 'fa-regular fa-eye';
    }
  });

  // 儲存設定
  document.getElementById('btn-ai-save')?.addEventListener('click', () => {
    const key = document.getElementById('ai-api-key-input')?.value || '';
    const model = document.getElementById('ai-model-select')?.value || window.GeminiAI.DEFAULT_MODEL;
    window.GeminiAI.setApiKey(key);
    window.GeminiAI.setModel(model);
    updateAIStatusIndicator();
    sound.playClick();
    if (key.trim()) {
      showAIModalStatus('已儲存 Gemini API Key 與模型設定！', 'success');
      setTimeout(closeAIModal, 700);
    } else {
      showAIModalStatus('已清除 API Key（目前未啟用 AI 解析）。', 'info');
    }
  });

  // 測試連線
  document.getElementById('btn-ai-test')?.addEventListener('click', async () => {
    const key = (document.getElementById('ai-api-key-input')?.value || '').trim();
    const model = document.getElementById('ai-model-select')?.value || window.GeminiAI.DEFAULT_MODEL;
    if (!key) {
      showAIModalStatus('請先輸入 Gemini API Key 再進行連線測試。', 'error');
      return;
    }
    showAIModalStatus('正在測試 Gemini API 連線，請稍候...', 'info');
    try {
      const reply = await window.GeminiAI.testConnection(key, model);
      showAIModalStatus(`連線成功！模型 ${model} 回應：${reply.slice(0, 40)}`, 'success');
    } catch (err) {
      showAIModalStatus(err.message || '連線失敗', 'error');
    }
  });

  // 清除金鑰
  document.getElementById('btn-ai-clear-key')?.addEventListener('click', () => {
    window.GeminiAI.setApiKey('');
    const keyInput = document.getElementById('ai-api-key-input');
    if (keyInput) keyInput.value = '';
    updateAIStatusIndicator();
    showAIModalStatus('已從本機瀏覽器移除 Gemini API Key。', 'info');
  });

  // 清除快取
  document.getElementById('btn-ai-clear-cache')?.addEventListener('click', () => {
    window.GeminiAI.clearAnalysisCache();
    const q = state.filteredQuestions[state.currentIndex];
    resetAICardForQuestion(q);
    showAIModalStatus('已清除所有題目的 AI 解析快取。', 'info');
  });

  // 觸發 AI 分析
  document.getElementById('btn-ai-analyze')?.addEventListener('click', () => handleAIAnalyze(false));
  document.getElementById('btn-ai-reanalyze')?.addEventListener('click', () => handleAIAnalyze(true, true));
  document.getElementById('btn-ai-close')?.addEventListener('click', () => {
    document.getElementById('ai-analysis-card')?.classList.remove('active');
  });
  document.getElementById('btn-ai-copy')?.addEventListener('click', async () => {
    if (!aiCurrentBaseAnalysis) {
      showToast('目前尚無可複製的 AI 解析內容', 'warning');
      return;
    }
    try {
      await navigator.clipboard.writeText(aiCurrentBaseAnalysis);
      showToast('已複製 AI 解析內容到剪貼簿！', 'success');
    } catch {
      showToast('瀏覽器不支援自動複製，請手動選取文字', 'error');
    }
  });

  // 錯題弱點總診斷
  document.getElementById('btn-ai-diagnose')?.addEventListener('click', handleAIDiagnoseWeaknesses);
  document.getElementById('btn-close-diagnose-modal')?.addEventListener('click', () => {
    document.getElementById('diagnose-modal-overlay')?.classList.remove('open');
  });
  document.getElementById('diagnose-modal-overlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'diagnose-modal-overlay') {
      document.getElementById('diagnose-modal-overlay')?.classList.remove('open');
    }
  });

  // 追問送出
  document.getElementById('btn-ai-followup-send')?.addEventListener('click', handleAIFollowUp);
  document.getElementById('ai-followup-input')?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      handleAIFollowUp();
    }
  });

  // 初始化 108 課綱反向複習面板
  initCurriculumReviewModal();

  // 初始化本機設定管理（自動儲存 / 匯入 / 匯出 / 一鍵清除）
  initDataManagerModal();
}

// ==========================================
// 14. 程式動態繪製題目情境 SVG 圖表 (Data & Relation Visualizer)
// ==========================================
function renderQuestionChart(q) {
  const box = document.getElementById('question-chart-box');
  if (!box || !q) return;

  const charts = {
    // 第 4 題：小蔓家庭關係圖
    4: {
      caption: '情境結構圖：小蔓的家庭成員關係（未進行收養程序）',
      svg: `
        <svg viewBox="0 0 560 175" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
            </marker>
          </defs>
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
        </svg>
      `
    },
    // 第 13 題：維謝格拉德集團出口德國佔比統計圖
    13: {
      caption: '統計條形圖：維謝格拉德集團對德國出口比例',
      svg: `
        <svg viewBox="0 0 560 120" xmlns="http://www.w3.org/2000/svg">
          <text x="16" y="24" fill="currentColor" font-size="13" font-weight="700">出口目的地佔總出口比例（%）</text>
          <rect x="140" y="42" width="380" height="24" rx="6" fill="rgba(148,163,184,0.18)"/>
          <rect x="140" y="42" width="106" height="24" rx="6" fill="#38bdf8"/>
          <text x="16" y="59" fill="currentColor" font-size="13" font-weight="700">出口至德國</text>
          <text x="256" y="59" fill="#38bdf8" font-size="13" font-weight="800">約 20% ～ 30%</text>

          <rect x="140" y="78" width="380" height="24" rx="6" fill="rgba(148,163,184,0.18)"/>
          <rect x="140" y="78" width="274" height="24" rx="6" fill="rgba(148,163,184,0.45)"/>
          <text x="16" y="95" fill="currentColor" font-size="13" font-weight="700">出口至其他國家</text>
          <text x="424" y="95" fill="currentColor" font-size="13" font-weight="700" opacity="0.8">約 70% ～ 80%</text>
        </svg>
      `
    },
    // 第 15 題：無酬勞動壯年人口統計圖
    15: {
      caption: '人力運用調查示意：壯年人口因「無酬勞動」退出勞動市場規模',
      svg: `
        <svg viewBox="0 0 560 110" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="16" width="245" height="78" rx="12" fill="rgba(245,158,11,0.14)" stroke="#f59e0b" stroke-width="1.5"/>
          <text x="142" y="44" text-anchor="middle" fill="#f59e0b" font-size="22" font-weight="800">約 150 萬人</text>
          <text x="142" y="70" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="600">2018年因無酬勞動無法就業之壯年人口</text>

          <rect x="290" y="16" width="250" height="78" rx="12" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="415" y="44" text-anchor="middle" fill="#38bdf8" font-size="15" font-weight="800">主要原因：家務 / 照顧家人</text>
          <text x="415" y="70" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="600">少子化＋高齡化 → 勞動力缺口擴大</text>
        </svg>
      `
    },
    // 第 38 題：乳牛業者家庭成員結構圖
    38: {
      caption: '關係結構圖：乳牛業者可放寬計入本國籍勞工之親屬範圍',
      svg: `
        <svg viewBox="0 0 560 165" xmlns="http://www.w3.org/2000/svg">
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
        </svg>
      `
    },
    // 第 67 題：國會席次比例與政黨制演變圖
    67: {
      caption: '國會席次分佈與政黨制度演變示意圖',
      svg: `
        <svg viewBox="0 0 560 135" xmlns="http://www.w3.org/2000/svg">
          <text x="16" y="22" fill="currentColor" font-size="13" font-weight="700">前三大政黨合計國會席次比例（98% 以上）</text>
          <rect x="16" y="34" width="528" height="28" rx="7" fill="rgba(148,163,184,0.2)"/>
          <rect x="16" y="34" width="516" height="28" rx="7" fill="url(#partyGrad)"/>
          <defs>
            <linearGradient id="partyGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#38bdf8"/>
              <stop offset="55%" stop-color="#a855f7"/>
              <stop offset="100%" stop-color="#f59e0b"/>
            </linearGradient>
          </defs>
          <text x="274" y="53" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">前三大政黨總席次 ≧ 98%（其餘政黨 &lt; 2%）</text>

          <rect x="16" y="80" width="250" height="42" rx="9" fill="rgba(56,189,248,0.14)" stroke="#38bdf8" stroke-width="1.4"/>
          <text x="141" y="106" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">第 3～8 屆：偏向「兩黨制」</text>

          <text x="280" y="106" text-anchor="middle" fill="currentColor" font-size="16" font-weight="800">→</text>

          <rect x="294" y="80" width="250" height="42" rx="9" fill="rgba(168,85,247,0.14)" stroke="#a855f7" stroke-width="1.4"/>
          <text x="419" y="106" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="700">第 14 屆以後：制度型態轉變</text>
        </svg>
      `
    }
  };

  const chart = charts[q.id];
  if (!chart) {
    box.style.display = 'none';
    box.innerHTML = '';
    return;
  }

  box.innerHTML = `
    <div class="chart-caption"><i class="fa-solid fa-chart-column"></i><span>${chart.caption}</span></div>
    ${chart.svg}
  `;
  box.style.display = 'flex';
}

// ==========================================
// 13. 本機設定管理：自動儲存、匯入/匯出、一鍵清除
// ==========================================
function renderDataSummary() {
  const grid = document.getElementById('data-summary-grid');
  if (!grid) return;

  const answeredCount = Object.keys(state.userAnswers || {}).length;
  const bookmarkCount = state.bookmarks ? state.bookmarks.size : 0;
  let aiCacheCount = 0;
  try {
    aiCacheCount = Object.keys(JSON.parse(localStorage.getItem('gongmin_ai_analysis_cache') || '{}')).length;
  } catch { aiCacheCount = 0; }
  const hasKey = Boolean(window.GeminiAI && window.GeminiAI.getApiKey());

  grid.innerHTML = `
    <div class="data-stat-card">
      <span class="data-stat-label"><i class="fa-solid fa-pen-nib"></i> 已作答紀錄</span>
      <span class="data-stat-value">${answeredCount} 題</span>
    </div>
    <div class="data-stat-card">
      <span class="data-stat-label"><i class="fa-solid fa-bookmark"></i> 重點收藏</span>
      <span class="data-stat-value">${bookmarkCount} 題</span>
    </div>
    <div class="data-stat-card">
      <span class="data-stat-label"><i class="fa-solid fa-robot"></i> AI 解析快取</span>
      <span class="data-stat-value">${aiCacheCount} 題</span>
    </div>
    <div class="data-stat-card">
      <span class="data-stat-label"><i class="fa-solid fa-key"></i> Gemini API Key</span>
      <span class="data-stat-value">${hasKey ? '已儲存於本機' : '未設定'}</span>
    </div>
  `;
}

function exportSettingsToJson() {
  const includeApiKey = Boolean(document.getElementById('chk-export-apikey')?.checked);
  let aiAnalysisCache = {};
  let aiCurriculumCache = {};
  try {
    aiAnalysisCache = JSON.parse(localStorage.getItem('gongmin_ai_analysis_cache') || '{}');
  } catch { aiAnalysisCache = {}; }
  try {
    aiCurriculumCache = JSON.parse(localStorage.getItem('gongmin_ai_curriculum_cache') || '{}');
  } catch { aiCurriculumCache = {}; }

  const payload = {
    app: 'gongmin-aibot',
    version: 1,
    exportedAt: new Date().toISOString(),
    settings: {
      theme: state.theme,
      soundEnabled: state.soundEnabled,
      fontSizeLevel: state.fontSizeLevel,
      lastQuestionId: state.filteredQuestions[state.currentIndex]?.id || 1,
      geminiModel: window.GeminiAI ? window.GeminiAI.getModel() : 'gemini-2.5-flash'
    },
    progress: {
      userAnswers: state.userAnswers,
      bookmarks: [...state.bookmarks]
    },
    aiCache: {
      analysis: aiAnalysisCache,
      curriculum: aiCurriculumCache
    }
  };

  if (includeApiKey && window.GeminiAI && window.GeminiAI.getApiKey()) {
    payload.settings.geminiApiKey = window.GeminiAI.getApiKey();
  }

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  a.href = url;
  a.download = `gongmin-backup-${dateStr}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast('已匯出本機設定與學習進度檔！', 'success');
}

function importSettingsFromJson(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const data = JSON.parse(e.target.result);
      if (!data || data.app !== 'gongmin-aibot' || !data.settings || !data.progress) {
        throw new Error('檔案格式不符，請選擇由本系統匯出的 .json 備份檔。');
      }

      // 還原介面設定
      state.theme = data.settings.theme === 'light' ? 'light' : 'dark';
      state.soundEnabled = data.settings.soundEnabled !== false;
      state.fontSizeLevel = parseInt(data.settings.fontSizeLevel || '2', 10);
      localStorage.setItem('gongmin_sound', state.soundEnabled);
      applyTheme();
      applyFontSize(state.fontSizeLevel);

      const soundBtn = document.getElementById('btn-sound');
      if (soundBtn) {
        soundBtn.innerHTML = state.soundEnabled ? '<i class="fa-solid fa-volume-high"></i>' : '<i class="fa-solid fa-volume-xmark"></i>';
      }

      // 還原 AI 設定
      if (window.GeminiAI) {
        if (data.settings.geminiModel) window.GeminiAI.setModel(data.settings.geminiModel);
        if (typeof data.settings.geminiApiKey === 'string' && data.settings.geminiApiKey.trim()) {
          window.GeminiAI.setApiKey(data.settings.geminiApiKey.trim());
        }
        updateAIStatusIndicator();
      }

      // 還原進度與收藏
      state.userAnswers = (data.progress.userAnswers && typeof data.progress.userAnswers === 'object')
        ? data.progress.userAnswers
        : {};
      state.bookmarks = new Set(Array.isArray(data.progress.bookmarks) ? data.progress.bookmarks : []);
      localStorage.setItem('gongmin_user_answers', JSON.stringify(state.userAnswers));
      localStorage.setItem('gongmin_bookmarks', JSON.stringify([...state.bookmarks]));

      // 還原 AI 快取
      if (data.aiCache) {
        if (data.aiCache.analysis) {
          localStorage.setItem('gongmin_ai_analysis_cache', JSON.stringify(data.aiCache.analysis));
        }
        if (data.aiCache.curriculum) {
          localStorage.setItem('gongmin_ai_curriculum_cache', JSON.stringify(data.aiCache.curriculum));
        }
      }

      // 跳轉回上次題號
      clearFilters();
      const targetId = parseInt(data.settings.lastQuestionId || '1', 10);
      const targetIdx = state.filteredQuestions.findIndex(q => q.id === targetId);
      state.currentIndex = targetIdx !== -1 ? targetIdx : 0;

      renderQuestion();
      buildDrawerGrid();
      updateStats();
      renderDataSummary();
      document.getElementById('data-modal-overlay')?.classList.remove('open');
      showToast('設定與練習進度已成功匯入還原！', 'success');
    } catch (err) {
      showToast(err.message || '匯入失敗，請確認檔案內容是否正確', 'error');
    }
  };
  reader.readAsText(file, 'utf-8');
}

function initDataManagerModal() {
  const overlay = document.getElementById('data-modal-overlay');
  document.getElementById('btn-data-manager')?.addEventListener('click', () => {
    sound.playClick();
    renderDataSummary();
    overlay?.classList.add('open');
  });

  document.getElementById('btn-close-data-modal')?.addEventListener('click', () => {
    overlay?.classList.remove('open');
  });

  overlay?.addEventListener('click', (e) => {
    if (e.target.id === 'data-modal-overlay') {
      overlay.classList.remove('open');
    }
  });

  document.getElementById('btn-export-settings')?.addEventListener('click', exportSettingsToJson);

  const fileInput = document.getElementById('input-import-file');
  document.getElementById('btn-import-settings')?.addEventListener('click', () => {
    if (fileInput) {
      fileInput.value = '';
      fileInput.click();
    }
  });
  fileInput?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (file) importSettingsFromJson(file);
  });
}

// ==========================================
// 12. 108 課綱學習內容條目反向複習與考點分析
// ==========================================
let currSelectedTheme = 'all';
let currSearchKeyword = '';
let currSelectedIndex = -1;

const CURRICULUM_BROAD_TERMS = new Set([
  '法律', '民主', '政府', '國家', '權利', '責任', '文化', '社會',
  '選擇', '價格', '交易', '家庭', '個人', '市場', '科技', '資源'
]);

const CURRICULUM_EXACT_KEYWORDS = {
  '公Aa-IV-1': ['公民', '國籍', '歸化'],
  '公Aa-IV-2': ['公民德性', '公德心', '公民素養', '志工', '公共利益'],
  '公Ab-IV-1': ['權力', '公權力', '權利'],
  '公Ab-IV-2': ['校園', '學生', '校規', '受教權', '服儀'],
  '公Ad-IV-1': ['人性尊嚴', '基本人權', '人權'],
  '公Ad-IV-2': ['普世人權', '國籍', '種族', '族群', '性別', '性傾向', '身心障礙', '歧視'],
  '公Ba-IV-1': ['家庭', '親屬', '家人', '父母'],
  '公Ba-IV-2': ['部落', '原住民族', '原住民'],
  '公Ba-IV-3': ['親屬', '血親', '姻親', '親子', '直系', '旁系', '繼承', '扶養'],
  '公Ba-IV-4': ['高齡化', '少子化', '單親', '隔代', '新住民', '重組家庭', '核心家庭', '家庭型態'],
  '公Ba-IV-5': ['平權', '家暴', '保護令', '家務', '性別平等'],
  '公Bb-IV-1': ['社團', '團體', '志願結社', '公益'],
  '公Bb-IV-2': ['志願結社', '非營利', '公益團體', '基金會', '協會', '社區'],
  '公Bc-IV-1': ['社會規範', '風俗習慣', '倫理道德', '宗教信仰', '法律'],
  '公Bc-IV-2': ['日常生活規範', '習俗', '禮儀', '風俗', '文化'],
  '公Bc-IV-3': ['族群', '性別', '性傾向', '身心障礙', '同性婚姻', '平權', '變動'],
  '公Bd-IV-1': ['主權', '領土', '領海', '經濟海域', '國家', '政府'],
  '公Be-IV-1': ['權力分立', '制衡', '行政院', '立法院', '司法院', '監察院', '考試院', '覆議', '不信任案'],
  '公Be-IV-2': ['憲法', '職權', '彈劾', '大法官'],
  '公Be-IV-3': ['中央政府', '地方政府', '地方自治', '縣長', '市長', '議員', '議會', '市民代表'],
  '公Bf-IV-1': ['法治', '人治', '依法行政'],
  '公Bf-IV-2': ['位階', '憲法', '命令', '牴觸', '無效'],
  '公Bg-IV-1': ['憲法', '人民權利的保障書', '基本人權', '平等權', '自由權', '釋憲'],
  '公Bh-IV-1': ['行政法', '依法行政', '行政處分'],
  '公Bh-IV-2': ['行政處分', '行政救濟', '訴願', '行政訴訟', '罰鍰'],
  '公Bi-IV-1': ['刑法', '罪刑法定', '明文規定'],
  '公Bi-IV-2': ['刑罰', '徒刑', '拘役', '罰金', '沒收', '教化'],
  '公Bi-IV-3': ['警察', '檢察官', '法官', '公訴', '起訴', '偵查', '上訴'],
  '公Bj-IV-1': ['契約', '登記', '違約', '不履行'],
  '公Bj-IV-2': ['行為能力', '限制行為能力', '法定代理人', '未成年', '監護宣告'],
  '公Bj-IV-3': ['侵權行為', '損害賠償', '過失'],
  '公Bj-IV-4': ['智慧財產權', '著作權', '合理使用', '專利', '商標'],
  '公Bj-IV-5': ['民事', '和解', '調解', '訴訟', '仲裁'],
  '公Bk-IV-1': ['兒童', '少年', '兒少', '保護', '少年事件'],
  '公Bl-IV-1': ['稀少性', '資源有限', '選擇'],
  '公Bl-IV-2': ['機會成本'],
  '公Bl-IV-3': ['機會成本', '選擇'],
  '公Bl-IV-4': ['價格', '資源分配', '供給', '需求'],
  '公Bl-IV-5': ['分配', '抽籤', '排隊', '價格'],
  '公Bm-IV-1': ['誘因', '獎勵', '處罰', '補貼'],
  '公Bm-IV-2': ['誘因', '優惠', '折扣', '行銷'],
  '公Bn-IV-1': ['食衣住行', '消費', '生產'],
  '公Bn-IV-2': ['自給自足', '交易', '專業分工'],
  '公Bn-IV-3': ['自願', '交易', '專業分工', '比較利益'],
  '公Bn-IV-4': ['進口', '出口', '外國商品', '關稅', '貿易'],
  '公Bp-IV-1': ['貨幣', '以物易物', '交易媒介', '價值儲存'],
  '公Bp-IV-2': ['儲值卡', '電子支付', '悠遊卡', '一卡通'],
  '公Bp-IV-3': ['信用卡', '儲值卡'],
  '公Bp-IV-4': ['外幣', '匯率', '升值', '貶值', '銀行'],
  '公Ca-IV-1': ['非暴力', '和平', '抗議', '陳情', '集會遊行'],
  '公Ca-IV-2': ['公聽會', '政策', '公民參與', '表達意見'],
  '公Ca-IV-3': ['校園', '班會', '學生自治', '中學生'],
  '公Cb-IV-1': ['公共意見', '民意'],
  '公Cb-IV-2': ['媒體', '社群網路', '新聞', '假訊息', '媒體識讀', '傳播'],
  '公Cc-IV-1': ['政治參與', '公民投票', '公投', '選舉', '政黨'],
  '公Cc-IV-2': ['投票', '選舉', '罷免', '公投'],
  '公Cc-IV-3': ['普通', '平等', '直接', '無記名', '秘密', '投票'],
  '公Cd-IV-1': ['勞動', '勞工', '就業', '失業', '職業'],
  '公Cd-IV-2': ['家務勞動', '家務', '性別'],
  '公Cd-IV-3': ['基本工資', '勞基法', '工資', '勞動', '加班'],
  '公Cf-IV-1': ['競爭', '消費者', '廠商', '價格'],
  '公Cf-IV-2': ['競爭', '促銷', '品質', '廠商', '行銷'],
  '公Cf-IV-3': ['市場', '廠商', '競爭', '獨占'],
  '公Da-IV-1': ['公平', '正義', '原則'],
  '公Da-IV-2': ['弱勢', '不公平', '歧視', '偏見'],
  '公Da-IV-3': ['行善', '公益', '政府', '社會福利', '公平正義'],
  '公Db-IV-1': ['基本生活', '社會安全', '人性尊嚴'],
  '公Db-IV-2': ['社會安全', '社會福利', '社會救助', '社會保險', '健保', '低收入戶', '補助'],
  '公Dc-IV-1': ['文化差異', '習俗', '多元文化', '新住民', '移工'],
  '公Dc-IV-2': ['位階', '不平等', '語言', '文化'],
  '公Dc-IV-3': ['尊重', '包容', '多元文化', '文化交流'],
  '公Dd-IV-1': ['全球化', '跨國', '國際'],
  '公Dd-IV-2': ['全球化', '國際', '跨國企業'],
  '公Dd-IV-3': ['兩岸', '國際參與', '邦交', '國際組織', '外交'],
  '公De-IV-1': ['科技', '網路', '智慧型手機', 'AI', '數位'],
  '公De-IV-2': ['科技', '網路', '社群', '公共事務']
};

function extractCurriculumKeywords(std) {
  if (std.code && CURRICULUM_EXACT_KEYWORDS[std.code]) {
    return CURRICULUM_EXACT_KEYWORDS[std.code];
  }
  const itemClean = (std.item || '').replace(/^[a-z]\./, '');
  const stopWords = new Set(['什麼', '如何', '哪些', '我國', '基本', '延伸', '探究']);
  const tokens = new Set();
  itemClean.split(/[、，。？；：\s]+/).forEach(part => {
    const t = part.trim();
    if (t.length >= 2 && !stopWords.has(t)) tokens.add(t);
  });
  return [...tokens];
}

function findRelatedQuestionsForStandard(std) {
  const keywords = extractCurriculumKeywords(std);
  if (keywords.length === 0 || !Array.isArray(state.allQuestions)) return [];

  const scored = [];
  state.allQuestions.forEach(q => {
    const haystack = `${q.question} ${q.optA || ''} ${q.optB || ''} ${q.optC || ''} ${q.optD || ''}`;
    let score = 0;
    const hitTerms = [];
    keywords.forEach(kw => {
      if (haystack.includes(kw)) {
        score += CURRICULUM_BROAD_TERMS.has(kw) ? 1 : (kw.length >= 3 ? 3 : 2);
        hitTerms.push(kw);
      }
    });
    if (score >= 3 || hitTerms.length >= 2) {
      scored.push({ q, score, hitTerms });
    }
  });

  scored.sort((a, b) => b.score - a.score || a.q.id - b.q.id);
  return scored;
}

async function handleAIDiagnoseWeaknesses() {
  if (!window.GeminiAI) return;
  if (!window.GeminiAI.getApiKey()) {
    openAIModal('請先輸入您的 Google Gemini API Key，即可使用錯題弱點總診斷功能。');
    return;
  }

  const wrongQs = state.allQuestions.filter(q => state.userAnswers[q.id]?.isCorrect === false);
  if (wrongQs.length === 0) {
    showToast('目前還沒有答錯的題目紀錄喔！先去練習題目，有錯題時就能啟動弱點診斷。', 'warning');
    return;
  }

  const overlay = document.getElementById('diagnose-modal-overlay');
  const body = document.getElementById('diagnose-modal-body');
  if (!overlay || !body) return;

  overlay.classList.add('open');
  body.innerHTML = `
    <div class="ai-loading-box">
      <i class="fa-solid fa-spinner fa-spin"></i>
      <span>公民神AI正在分析您的 ${wrongQs.length} 題錯題紀錄，產出考前衝刺診斷報告中...</span>
    </div>
  `;

  try {
    const { text } = await window.GeminiAI.diagnoseWeaknesses(wrongQs);
    body.innerHTML = window.GeminiAI.renderMarkdownToHtml(text);
  } catch (err) {
    const safeErr = window.GeminiAI.escapeHtml(err.message || '診斷失敗');
    body.innerHTML = `
      <div class="ai-error-box">
        <div><i class="fa-solid fa-triangle-exclamation"></i> <strong>無法產生診斷報告：</strong>${safeErr}</div>
      </div>
    `;
  }
}

function getCurriculumStdKey(std, idx) {
  return `${std.code}_${idx}`;
}

function openCurriculumModal() {
  const overlay = document.getElementById('curriculum-modal-overlay');
  if (!overlay) return;
  renderCurriculumList();
  overlay.classList.add('open');
}

function closeCurriculumModal() {
  document.getElementById('curriculum-modal-overlay')?.classList.remove('open');
}

function jumpToQuestionFromCurriculum(questionId) {
  // 若目前有篩選導致找不到該題，先重設篩選確保能跳轉
  let idx = state.filteredQuestions.findIndex(q => q.id === questionId);
  if (idx === -1) {
    state.keyword = '';
    state.selectedYear = 'all';
    state.selectedCategory = 'all';
    state.selectedStatus = 'all';
    const searchInput = document.getElementById('search-input');
    if (searchInput) searchInput.value = '';
    document.querySelectorAll('.year-chip, .cat-chip, .status-chip').forEach(c => c.classList.remove('active'));
    document.querySelector('.year-chip[data-year="all"]')?.classList.add('active');
    document.querySelector('.cat-chip[data-cat="all"]')?.classList.add('active');
    document.querySelector('.status-chip[data-status="all"]')?.classList.add('active');
    applyFilters();
    idx = state.filteredQuestions.findIndex(q => q.id === questionId);
  }
  closeCurriculumModal();
  if (idx !== -1) {
    goToQuestion(idx);
  }
}

function renderCurriculumList() {
  const listEl = document.getElementById('curr-list');
  const standards = window.CIVICS_CURRICULUM_STANDARDS || [];
  if (!listEl) return;

  listEl.innerHTML = '';
  const kw = currSearchKeyword.trim().toLowerCase();

  let matchCount = 0;
  standards.forEach((std, idx) => {
    if (currSelectedTheme !== 'all' && !std.theme.startsWith(currSelectedTheme)) return;
    const searchable = `${std.theme} ${std.item} ${std.code} ${std.content}`.toLowerCase();
    if (kw && !searchable.includes(kw)) return;

    matchCount++;
    const related = findRelatedQuestionsForStandard(std);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `curr-item-card${currSelectedIndex === idx ? ' active' : ''}`;

    const badgeClass = related.length > 0 ? 'curr-match-badge' : 'curr-match-badge empty';
    const badgeText = related.length > 0 ? `相關 ${related.length} 題` : '概念延伸';

    btn.innerHTML = `
      <div class="curr-item-top">
        <span class="ai-code-pill">${std.code}</span>
        <span class="${badgeClass}"><i class="fa-solid fa-link"></i> ${badgeText}</span>
      </div>
      <div class="curr-item-meta">${std.theme} · ${std.item}</div>
      <div class="curr-item-content">${std.content}</div>
    `;

    btn.addEventListener('click', () => {
      currSelectedIndex = idx;
      renderCurriculumList();
      renderCurriculumDetail(std, idx, related);
    });

    listEl.appendChild(btn);
  });

  if (matchCount === 0) {
    listEl.innerHTML = `
      <div class="curr-empty-state">
        <i class="fa-solid fa-circle-info"></i>
        <p>找不到符合條件的課綱條目，請嘗試其他關鍵字。</p>
      </div>
    `;
  }
}

function renderCurriculumDetail(std, idx, related) {
  const panel = document.getElementById('curr-detail-panel');
  if (!panel) return;

  const stdKey = getCurriculumStdKey(std, idx);
  const cached = window.GeminiAI?.getCachedCurriculumReview(stdKey);

  panel.innerHTML = `
    <div class="curr-detail-head">
      <div class="curr-detail-path">${std.theme} &gt; ${std.item}</div>
      <div class="curr-detail-title">
        <span class="ai-code-pill">${std.code}</span> ${std.content}
      </div>
      <div class="curr-detail-actions">
        <button type="button" id="btn-curr-ai-review" class="btn-ai-primary">
          <i class="fa-solid fa-wand-magic-sparkles"></i>
          <span>${cached ? '查看公民神AI 條目複習' : '啟動公民神AI 條目重點複習'}</span>
        </button>
        <button type="button" id="btn-curr-ai-refresh" class="ai-mini-btn" style="${cached ? '' : 'display:none;'}" title="重新請 AI 產生條目複習">
          <i class="fa-solid fa-arrows-rotate"></i>
          <span>重新複習</span>
        </button>
      </div>
    </div>

    <div id="curr-ai-result-box" class="curr-ai-box" style="${cached ? '' : 'display:none;'}"></div>

    <div class="curr-section-box">
      <div class="curr-section-label">
        <i class="fa-solid fa-list-ol"></i>
        <span>對應歷屆會考題（共 ${related.length} 題，點擊可直接跳題練習）</span>
      </div>
      <div id="curr-related-list" class="curr-related-list"></div>
    </div>
  `;

  const relatedListEl = document.getElementById('curr-related-list');
  if (relatedListEl) {
    if (related.length === 0) {
      relatedListEl.innerHTML = `
        <div class="ai-para" style="color: var(--text-secondary);">
          <i class="fa-solid fa-circle-info"></i> 此條目在題庫中無直接同詞題目（可能為延伸探究或跨概念情境題），可直接點擊上方「啟動公民神AI 條目重點複習」了解考點！
        </div>
      `;
    } else {
      related.slice(0, 12).forEach(({ q, hitTerms }) => {
        const userAns = state.userAnswers[q.id];
        let statusTag = '<i class="fa-regular fa-circle"></i> 未作答';
        if (userAns) {
          statusTag = userAns.isCorrect
            ? '<i class="fa-solid fa-circle-check" style="color:var(--accent-green)"></i> 已答對'
            : '<i class="fa-solid fa-circle-xmark" style="color:var(--accent-red)"></i> 曾答錯';
        }
        const itemBtn = document.createElement('button');
        itemBtn.type = 'button';
        itemBtn.className = 'curr-q-link';
        itemBtn.innerHTML = `
          <div class="curr-q-link-top">
            <span><i class="fa-solid fa-graduation-cap"></i> 第 ${q.id} 題（${q.year}） · 關鍵字：${hitTerms.slice(0, 3).join('、')}</span>
            <span>${statusTag}</span>
          </div>
          <div class="curr-q-link-text">${q.question.slice(0, 95)}${q.question.length > 95 ? '...' : ''}</div>
        `;
        itemBtn.addEventListener('click', () => jumpToQuestionFromCurriculum(q.id));
        relatedListEl.appendChild(itemBtn);
      });
    }
  }

  const aiResultBox = document.getElementById('curr-ai-result-box');
  if (cached && aiResultBox && window.GeminiAI) {
    aiResultBox.innerHTML = window.GeminiAI.renderMarkdownToHtml(cached.text);
  }

  const runReview = async (forceRefresh) => {
    if (!window.GeminiAI) return;
    if (!window.GeminiAI.getApiKey()) {
      openAIModal('請先輸入您的 Google Gemini API Key，即可使用課綱條目 AI 反向複習分析。');
      return;
    }
    if (!aiResultBox) return;

    const existing = !forceRefresh ? window.GeminiAI.getCachedCurriculumReview(stdKey) : null;
    if (existing) {
      aiResultBox.style.display = 'block';
      aiResultBox.innerHTML = window.GeminiAI.renderMarkdownToHtml(existing.text);
      return;
    }

    aiResultBox.style.display = 'block';
    aiResultBox.innerHTML = `
      <div class="ai-loading-box">
        <i class="fa-solid fa-spinner fa-spin"></i>
        <span>公民神AI老師正在幫你整理「${std.code}」的國中生秒懂複習懶人包...</span>
      </div>
    `;

    try {
      const relatedQs = related.map(r => r.q);
      const { text } = await window.GeminiAI.reviewCurriculumStandard(std, stdKey, relatedQs);
      aiResultBox.innerHTML = window.GeminiAI.renderMarkdownToHtml(text);
      const refreshBtn = document.getElementById('btn-curr-ai-refresh');
      if (refreshBtn) refreshBtn.style.display = 'inline-flex';
    } catch (err) {
      aiResultBox.innerHTML = `
        <div class="ai-error-box">
          <div><i class="fa-solid fa-triangle-exclamation"></i> <strong>無法取得 AI 複習分析：</strong>${err.message || '發生未知錯誤'}</div>
        </div>
      `;
    }
  };

  document.getElementById('btn-curr-ai-review')?.addEventListener('click', () => runReview(false));
  document.getElementById('btn-curr-ai-refresh')?.addEventListener('click', () => runReview(true));
}

function initCurriculumReviewModal() {
  document.getElementById('btn-curriculum-review')?.addEventListener('click', () => {
    sound.playClick();
    openCurriculumModal();
  });

  document.getElementById('btn-close-curr-modal')?.addEventListener('click', closeCurriculumModal);
  document.getElementById('curriculum-modal-overlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'curriculum-modal-overlay') closeCurriculumModal();
  });

  document.getElementById('curr-search-input')?.addEventListener('input', (e) => {
    currSearchKeyword = e.target.value || '';
    renderCurriculumList();
  });

  document.querySelectorAll('.curr-theme-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.curr-theme-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      currSelectedTheme = chip.dataset.theme || 'all';
      renderCurriculumList();
    });
  });
}
