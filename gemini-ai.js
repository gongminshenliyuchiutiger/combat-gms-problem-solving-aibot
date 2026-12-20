/**
 * 公民神 Gemini AI 深度分析與 108 課綱反向複習模組
 * 由使用者自行輸入 Gemini API Key（僅儲存於瀏覽器 localStorage）
 */
(function (global) {
  const STORAGE_KEY_API = 'gongmin_gemini_api_key';
  const STORAGE_KEY_MODEL = 'gongmin_gemini_model';
  const STORAGE_KEY_CACHE = 'gongmin_ai_analysis_cache';
  const STORAGE_KEY_CURRICULUM_CACHE = 'gongmin_ai_curriculum_cache';
  const DEFAULT_MODEL = 'gemini-2.5-flash';

  function getApiKey() {
    return (localStorage.getItem(STORAGE_KEY_API) || '').trim();
  }

  function setApiKey(key) {
    const clean = (key || '').trim();
    if (clean) {
      localStorage.setItem(STORAGE_KEY_API, clean);
    } else {
      localStorage.removeItem(STORAGE_KEY_API);
    }
  }

  function getModel() {
    return localStorage.getItem(STORAGE_KEY_MODEL) || DEFAULT_MODEL;
  }

  function setModel(model) {
    localStorage.setItem(STORAGE_KEY_MODEL, (model || DEFAULT_MODEL).trim());
  }

  function loadJsonStorage(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || '{}');
    } catch {
      return {};
    }
  }

  function getCachedAnalysis(questionId) {
    const cache = loadJsonStorage(STORAGE_KEY_CACHE);
    return cache[String(questionId)] || null;
  }

  function saveCachedAnalysis(questionId, text, model) {
    const cache = loadJsonStorage(STORAGE_KEY_CACHE);
    cache[String(questionId)] = {
      text,
      model,
      updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(STORAGE_KEY_CACHE, JSON.stringify(cache));
    } catch (e) {
      console.warn('無法寫入 AI 解析快取', e);
    }
  }

  function getCachedCurriculumReview(stdKey) {
    const cache = loadJsonStorage(STORAGE_KEY_CURRICULUM_CACHE);
    return cache[String(stdKey)] || null;
  }

  function saveCachedCurriculumReview(stdKey, text, model) {
    const cache = loadJsonStorage(STORAGE_KEY_CURRICULUM_CACHE);
    cache[String(stdKey)] = {
      text,
      model,
      updatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem(STORAGE_KEY_CURRICULUM_CACHE, JSON.stringify(cache));
    } catch (e) {
      console.warn('無法寫入課綱複習快取', e);
    }
  }

  function clearAnalysisCache() {
    localStorage.removeItem(STORAGE_KEY_CACHE);
    localStorage.removeItem(STORAGE_KEY_CURRICULUM_CACHE);
  }

  /**
   * 將 108 課綱條目陣列格式化為精簡對照清單
   */
  function formatCurriculumReference() {
    const list = global.CIVICS_CURRICULUM_STANDARDS || [];
    return list
      .map(row => `- ${row.theme} | ${row.item} | ${row.code}：${row.content}`)
      .join('\n');
  }

  /**
   * 呼叫 Gemini generateContent API
   */
  async function callGeminiAPI({ apiKey, model, contents, systemInstruction }) {
    const key = (apiKey || getApiKey()).trim();
    if (!key) {
      throw new Error('尚未設定 Gemini API Key，請先點擊右上角「Gemini AI」設定您的金鑰。');
    }

    const targetModel = (model || getModel()).trim();
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(targetModel)}:generateContent?key=${encodeURIComponent(key)}`;

    const payload = {
      contents,
      generationConfig: {
        temperature: 0.35,
        maxOutputTokens: 2048
      }
    };

    if (systemInstruction) {
      payload.systemInstruction = {
        parts: [{ text: systemInstruction }]
      };
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const apiMsg = data?.error?.message || `HTTP ${response.status}`;
      if (response.status === 400 && /API_KEY_INVALID|API key not valid/i.test(apiMsg)) {
        throw new Error('API Key 無效，請檢查是否複製完整或有多餘空白。');
      }
      if (response.status === 429) {
        throw new Error('API 呼叫次數已達目前上限（429），請稍候再試或檢查配額。');
      }
      throw new Error(`Gemini API 錯誤：${apiMsg}`);
    }

    const text = data?.candidates?.[0]?.content?.parts
      ?.map(p => p.text || '')
      .join('\n')
      .trim();

    if (!text) {
      const reason = data?.candidates?.[0]?.finishReason;
      throw new Error(reason ? `AI 未能產生內容（原因：${reason}）` : 'AI 回傳內容為空，請重試。');
    }

    return text;
  }

  /**
   * 測試 API Key 連線
   */
  async function testConnection(apiKey, model) {
    return await callGeminiAPI({
      apiKey,
      model,
      contents: [{ role: 'user', parts: [{ text: '請用繁體中文簡短回覆「連線成功」。' }] }]
    });
  }

  /**
   * 分析指定的會考公民題目（適合國中生：白話、簡單易懂、抓關鍵）
   */
  async function analyzeQuestion(questionObj) {
    const curriculumRef = formatCurriculumReference();

    const systemInstruction = `你是專為台灣「國中生（國七到國九）」講解會考公民題目的「公民神AI老師」。
請嚴格遵守以下風格與規則：
1. 全程使用台灣繁體中文，嚴禁簡體字，也不要使用任何 Emoji 表情符號。
2. 語言必須「簡單、白話、抓關鍵」，像在對國中生面對面聊天教學一樣清楚好懂！不要寫得像大學教科書或長篇大論，遇到專有名詞時請馬上用括號白話說明。
3. 從下方【108課綱公民學習內容條目表】選出最貼近本題的 1～2 個學習內容條目（以第四學習階段「公XX-IV-X」為主）。
4. 請固定使用以下四個 Markdown 標題輸出：

### 108課綱學習內容對應
- **主題**：...
- **項目**：...
- **學習內容條目**：...（附上條目代碼與文字）

### 國中生秒懂破題關鍵
（用 2～3 句話直接點出題目在考什麼、看到題目中的哪幾個關鍵字就能瞬間選出答案）

### 選項一個一個看
- **(A)** ...
- **(B)** ...
- **(C)** ...
- **(D)** ...
（每個選項只用 1～2 句白話說明：正解為何對，其他三個錯在哪個關鍵地方或常見陷阱）

### 會考加分小叮嚀
（給國中生 1 個好記的口訣、比較表或生活例子，幫助下次遇到類似題目不失分）

【108課綱公民學習內容條目表】
${curriculumRef}`;

    const optA = questionObj.options?.A || questionObj.optA || '';
    const optB = questionObj.options?.B || questionObj.optB || '';
    const optC = questionObj.options?.C || questionObj.optC || '';
    const optD = questionObj.options?.D || questionObj.optD || '';

    const userPrompt = `請幫國中生解析這道會考公民題：

【題號與年份】第 ${questionObj.id} 題（${questionObj.year || '會考題'}）
【題目內容】
${questionObj.question}

【選項】
(A) ${optA}
(B) ${optB}
(C) ${optC}
(D) ${optD}

【標準答案】(${questionObj.answer})`;

    const model = getModel();
    const text = await callGeminiAPI({
      model,
      systemInstruction,
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }]
    });

    saveCachedAnalysis(questionObj.id, text, model);
    return { text, model };
  }

  /**
   * 針對當前題目進行追問對話（國中生白話版）
   */
  async function askFollowUp(questionObj, baseAnalysis, chatHistory, userQuestion) {
    const optA = questionObj.options?.A || questionObj.optA || '';
    const optB = questionObj.options?.B || questionObj.optB || '';
    const optC = questionObj.options?.C || questionObj.optC || '';
    const optD = questionObj.options?.D || questionObj.optD || '';

    const systemInstruction = `你是「公民神AI老師」，正在用簡單、白話、生活化的方式回答台灣國中生對會考公民題目的追問。請全程使用繁體中文，不要使用任何 Emoji 表情符號，盡量用簡短重點與生活例子讓國中生一聽就懂。`;

    const contextPrompt = `目前討論的題目：
第 ${questionObj.id} 題（${questionObj.year || '會考題'}）
題目：${questionObj.question}
(A) ${optA}
(B) ${optB}
(C) ${optC}
(D) ${optD}
標準答案：(${questionObj.answer})

先前的解析重點：
${baseAnalysis || '（尚未產生解析）'}`;

    const contents = [
      { role: 'user', parts: [{ text: contextPrompt }] },
      { role: 'model', parts: [{ text: '好的，我了解這題的內容了，請問同學想問哪個部分呢？' }] }
    ];

    (chatHistory || []).forEach(turn => {
      contents.push({
        role: turn.role === 'user' ? 'user' : 'model',
        parts: [{ text: turn.text }]
      });
    });

    contents.push({ role: 'user', parts: [{ text: userQuestion }] });

    const model = getModel();
    return await callGeminiAPI({ model, systemInstruction, contents });
  }

  /**
   * 從「108 課綱學習內容條目」反向複習分析
   */
  async function reviewCurriculumStandard(stdObj, stdKey, relatedQuestions) {
    const systemInstruction = `你是專為台灣「國中生（國七到國九）」複習會考公民科的「公民神AI老師」。
現在學生想從「108 課綱學習內容條目」進行**反向複習**，請幫學生把這個條目拆解成會考衝刺懶人包！
請嚴格遵守：
1. 全程使用台灣繁體中文，嚴禁簡體字，也不要使用任何 Emoji 表情符號。
2. 用國中生聽得懂的白話文寫作，抓出最關鍵的考點與生活例子。
3. 請固定使用以下四個 Markdown 標題輸出：

### 一句話搞懂這個條目
（用最白話的一兩句話說明這個課綱條目在講什麼核心概念）

### 會考關鍵字與生活舉例
- **必背關鍵字**：列出 3～5 個題目常出現的關鍵詞
- **生活中的例子**：舉 1～2 個國中生日常看得到的例子

### 常見陷阱與記憶口訣
（點出國中生寫題目最常搞混的地方，並給一個好記的分辨方法或口訣）

### 歷屆題目實戰建議
（根據系統提供的相關歷屆題目摘要，告訴學生這幾題分別從什麼角度考這個條目，建議怎麼練習）`;

    const relatedSummary = (relatedQuestions && relatedQuestions.length > 0)
      ? relatedQuestions.slice(0, 6).map(q => `- 第 ${q.id} 題（${q.year}）：${q.question.slice(0, 75)}...`).join('\n')
      : '（系統關鍵字初步未直接比對到完全同字詞題目，請直接說明此條目在會考通常如何出題。）';

    const userPrompt = `請幫我針對以下 108 課綱學習內容條目做「反向複習分析」：

- **主題**：${stdObj.theme}
- **項目**：${stdObj.item}
- **條目代碼**：${stdObj.code}
- **學習內容條目**：${stdObj.content}

【系統初步比對到的相關歷屆會考題】
${relatedSummary}`;

    const model = getModel();
    const text = await callGeminiAPI({
      model,
      systemInstruction,
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }]
    });

    saveCachedCurriculumReview(stdKey, text, model);
    return { text, model };
  }

  /**
   * 針對學生的錯題紀錄進行整體弱點診斷（適合學生與家長閱讀）
   */
  async function diagnoseWeaknesses(wrongQuestions) {
    const curriculumRef = formatCurriculumReference();
    const systemInstruction = `你是「公民神AI老師」，正在為台灣國中會考考生與家長進行「錯題弱點總診斷」。
請嚴格遵守：
1. 全程使用台灣繁體中文，嚴禁簡體字，也不要使用任何 Emoji 表情符號。
2. 語氣溫暖鼓勵、條理分明，讓考生與家長都能看懂問題核心與具體改善方法。
3. 請固定使用以下四個 Markdown 標題輸出：

### 目前最需要加強的三大觀念
（根據錯題內容，找出最常出錯的 2～3 個核心主題，並對應到【108課綱公民學習內容條目表】的代碼，如 公Bl-IV-2）

### 常見失分原因分析
（分析這些錯題背後的共同盲點，例如：專有名詞混淆、沒有抓到題幹轉折詞、因果關係搞反等）

### 給考生與家長的考前衝刺建議
（提供 3 個具體、馬上就能做的複習行動，以及家長可以如何陪伴複習）

### 錯題複習優先順序
（依重要性排出建議重練的題號順序與理由）

【108課綱公民學習內容條目表】
${curriculumRef}`;

    const summary = wrongQuestions
      .slice(0, 20)
      .map(q => `- 第 ${q.id} 題（${q.year}｜${q.category} - ${q.topic}）：${q.question.slice(0, 90)}...`)
      .join('\n');

    const userPrompt = `這位學生目前共答錯 ${wrongQuestions.length} 題（以下列出最多前 20 題錯題摘要），請協助進行弱點總診斷：\n\n${summary}`;

    const model = getModel();
    const text = await callGeminiAPI({
      model,
      systemInstruction,
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }]
    });
    return { text, model };
  }

  /**
   * 輕量級安全 Markdown 轉 HTML（防 XSS，並自動替換標題為 Font Awesome 圖示）
   */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function pickHeadingIcon(headingText) {
    if (/課綱|觀念/.test(headingText)) return 'fa-book-open';
    if (/破題|關鍵|搞懂|核心/.test(headingText)) return 'fa-bullseye';
    if (/選項|原因|失分/.test(headingText)) return 'fa-magnifying-glass';
    if (/叮嚀|口訣|陷阱|建議|衝刺/.test(headingText)) return 'fa-lightbulb';
    if (/生活|舉例/.test(headingText)) return 'fa-earth-asia';
    if (/實戰|題目|順序/.test(headingText)) return 'fa-pen-to-square';
    return 'fa-bookmark';
  }

  function renderMarkdownToHtml(mdText) {
    if (!mdText) return '';
    // 徹底清除任何可能由舊快取或 AI 回應帶入的 Emoji 與變體選擇符，統一只保留 Font Awesome 圖示
    const cleanedText = String(mdText).replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '');
    const lines = escapeHtml(cleanedText).split(/\r?\n/);
    const htmlParts = [];
    let inList = false;

    const formatInline = (line) => {
      return line
        .replace(/`([^`]+)`/g, '<code class="ai-inline-code">$1</code>')
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        .replace(/(公[A-Za-z]{2}-(?:IV|V)-\d+)/g, '<span class="ai-code-pill">$1</span>');
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        if (inList) {
          htmlParts.push('</ul>');
          inList = false;
        }
        continue;
      }

      if (/^-{3,}$/.test(line)) {
        if (inList) { htmlParts.push('</ul>'); inList = false; }
        htmlParts.push('<hr class="ai-divider">');
      } else if (line.startsWith('### ') || line.startsWith('## ')) {
        if (inList) { htmlParts.push('</ul>'); inList = false; }
        const headingText = line.replace(/^#{2,3}\s+/, '').trim();
        const iconClass = pickHeadingIcon(headingText);
        htmlParts.push(`<h4 class="ai-section-title"><i class="fa-solid ${iconClass}"></i> ${formatInline(headingText)}</h4>`);
      } else if (/^[-*]\s+/.test(line)) {
        if (!inList) {
          htmlParts.push('<ul class="ai-list">');
          inList = true;
        }
        htmlParts.push(`<li>${formatInline(line.replace(/^[-*]\s+/, ''))}</li>`);
      } else {
        if (inList) { htmlParts.push('</ul>'); inList = false; }
        htmlParts.push(`<p class="ai-para">${formatInline(line)}</p>`);
      }
    }

    if (inList) htmlParts.push('</ul>');
    return htmlParts.join('');
  }

  global.GeminiAI = {
    DEFAULT_MODEL,
    getApiKey,
    setApiKey,
    getModel,
    setModel,
    getCachedAnalysis,
    getCachedCurriculumReview,
    clearAnalysisCache,
    testConnection,
    analyzeQuestion,
    askFollowUp,
    reviewCurriculumStandard,
    diagnoseWeaknesses,
    escapeHtml,
    renderMarkdownToHtml
  };
})(window);
