/**
 * app.js — UI controller for BaminiConvert
 * Includes: theme toggle, Tamil/English language switching (i18n)
 */
(function () {
  'use strict';

  // ============================================================
  //  i18n — Translation strings
  // ============================================================
  const TRANSLATIONS = {
    en: {
      logo_sub:             'Bamini → Unicode Tamil',
      nav_how:              'How it works',
      nav_about:            'About',
      hero_badge:           'Open Source · Browser-Based · Privacy Friendly',
      hero_title_1:         'Convert ',
      hero_title_2:         'to',
      hero_title_3:         'Unicode ',
      hero_title_4:         '',
      hero_desc:            'Paste your Bamini-encoded Tamil text and instantly get proper Unicode Tamil — English words are automatically detected and preserved as-is.',
      stat_input_chars:     'Input chars',
      stat_words:           'Words',
      stat_english:         'English kept',
      stat_tamil:           'Tamil converted',
      panel_input_label:    'Bamini Input',
      btn_sample:           'Sample',
      btn_clear:            'Clear',
      btn_paste:            'Paste',
      characters:           'characters',
      live_mode:            'Live mode',
      btn_convert:          'Convert',
      or_press:             'or press',
      panel_output_label:   'Unicode Tamil Output',
      btn_copy:             'Copy',
      btn_download:         'Download',
      output_placeholder:   'Converted Unicode Tamil will appear here',
      output_placeholder_sub: 'Type or paste Bamini text on the left',
      eng_detection_label:  'English detection:',
      eng_smart:            'Smart (recommended)',
      eng_dictionary:       'Dictionary words only',
      eng_none:             'No detection',
      how_title:            'How it works',
      card1_title:          'Word-by-word analysis',
      card1_desc:           'Each word in the input is analysed individually to determine whether it is Bamini-encoded Tamil or a genuine English word.',
      card2_title:          'Smart English detection',
      card2_desc:           'The "Smart" mode checks if a word contains Bamini-specific character patterns. Words that look like real English (e.g., Diploma, Surgery) are left untouched.',
      card3_title:          'Instant conversion',
      card3_desc:           'The entire Bamini → Unicode mapping runs inside your browser using JavaScript — no server, no upload, complete privacy.',
      card4_title:          'Mixed-script support',
      card4_desc:           'Handles real-world documents that freely mix Bamini Tamil with English terms, numerals, and punctuation.',
      about_title:          'About Bamini',
      about_p1:             '<strong>Bamini</strong> is one of the oldest and most widely used legacy Tamil font encoding systems. Before Unicode became universal, Bamini (and similar encodings like TSCII, TAM, TAB) were used to type Tamil by mapping Tamil syllables onto ASCII characters.',
      about_p2:             'The problem is that these ASCII representations look like English letters, so when a document truly mixes Bamini Tamil with English words (e.g., medical or legal documents), a naïve conversion will corrupt the English words into junk Tamil characters.',
      about_p3:             'This tool solves that by detecting which words should be converted and which should be kept as English.',
      example_input_label:  'Bamini input (mixed)',
      example_output_label: 'Unicode output (correct)',
      footer_based:         'Based on',
      footer_runs:          'Runs entirely in your browser.',
      theme_light:          'Light',
      theme_dark:           'Dark',
      copied:               '✓ Copied!',
      input_placeholder:    'Paste your Bamini text here…\n\nExample: nfhOk;gpYs;s MAu; Ntj kUj;Jtf; fy;Y}upapNy fw;W Diploma in Medicine',
      char_singular:        'character',
      char_plural:          'characters',
    },
    ta: {
      logo_sub:             'பாமினி → யூனிகோட் தமிழ்',
      nav_how:              'எவ்வாறு செயல்படுகிறது',
      nav_about:            'பற்றி',
      hero_badge:           'திறந்த மூலம் · உலாவி அடிப்படையிலானது · தனியுரிமை நட்பு',
      hero_title_1:         '',
      hero_title_2:         '→',
      hero_title_3:         'Unicode ',
      hero_title_4:         ' மாற்றி',
      hero_desc:            'உங்கள் பாமினி தமிழ் உரையை ஒட்டவும், உடனடியாக சரியான யூனிகோட் தமிழ் கிடைக்கும் — ஆங்கில வார்த்தைகள் தானாகவே கண்டறியப்பட்டு அப்படியே வைக்கப்படும்.',
      stat_input_chars:     'உள்ளீட்டு எழுத்துகள்',
      stat_words:           'வார்த்தைகள்',
      stat_english:         'ஆங்கிலம் வைக்கப்பட்டது',
      stat_tamil:           'தமிழ் மாற்றப்பட்டது',
      panel_input_label:    'பாமினி உள்ளீடு',
      btn_sample:           'மாதிரி',
      btn_clear:            'அழி',
      btn_paste:            'ஒட்டு',
      characters:           'எழுத்துகள்',
      live_mode:            'நேரடி முறை',
      btn_convert:          'மாற்று',
      or_press:             'அல்லது அழுத்தவும்',
      panel_output_label:   'யூனிகோட் தமிழ் வெளியீடு',
      btn_copy:             'நகலெடு',
      btn_download:         'பதிவிறக்கு',
      output_placeholder:   'மாற்றப்பட்ட யூனிகோட் தமிழ் இங்கே தோன்றும்',
      output_placeholder_sub: 'இடதுபுறம் பாமினி உரையை தட்டச்சு செய்யவும் அல்லது ஒட்டவும்',
      eng_detection_label:  'ஆங்கில கண்டறிதல்:',
      eng_smart:            'புத்திசாலி (பரிந்துரைக்கப்படும்)',
      eng_dictionary:       'அகராதி வார்த்தைகள் மட்டும்',
      eng_none:             'கண்டறிதல் இல்லை',
      how_title:            'எவ்வாறு செயல்படுகிறது',
      card1_title:          'வார்த்தை வார்த்தையாக பகுப்பாய்வு',
      card1_desc:           'உள்ளீட்டில் உள்ள ஒவ்வொரு வார்த்தையும் தனித்தனியாக பாமினி தமிழா அல்லது ஆங்கில வார்த்தையா என்று கண்டறியப்படுகிறது.',
      card2_title:          'புத்திசாலி ஆங்கில கண்டறிதல்',
      card2_desc:           '"புத்திசாலி" முறை பாமினி-குறிப்பிட்ட எழுத்துருக்களைக் கொண்டிருக்கிறதா என்று சரிபார்க்கிறது. Diploma, Surgery போன்ற உண்மையான ஆங்கில வார்த்தைகள் மாறாமல் விடப்படும்.',
      card3_title:          'உடனடி மாற்றம்',
      card3_desc:           'முழு பாமினி → யூனிகோட் மாப்பிங் உங்கள் உலாவியில் JavaScript மூலம் இயங்குகிறது — சேவையகம் இல்லை, பதிவேற்றம் இல்லை, முழு தனியுரிமை.',
      card4_title:          'கலந்த எழுத்துரு ஆதரவு',
      card4_desc:           'பாமினி தமிழுடன் ஆங்கில சொற்கள், எண்கள், நிறுத்தக்குறிகள் கலந்த உண்மையான ஆவணங்களை கையாளுகிறது.',
      about_title:          'பாமினி பற்றி',
      about_p1:             '<strong>பாமினி</strong> என்பது மிகவும் பழமையான மற்றும் பரவலாகப் பயன்படுத்தப்படும் தமிழ் எழுத்துரு குறியாக்க முறைமைகளில் ஒன்றாகும். யூனிகோட் பொதுவானதாக வருவதற்கு முன்பு, பாமினி (மற்றும் TSCII, TAM, TAB போன்ற குறியாக்கங்கள்) தமிழ் எழுத்துக்களை ASCII எழுத்துக்களில் வரைபடமாக்கி தமிழ் தட்டச்சு செய்யப் பயன்படுத்தப்பட்டன.',
      about_p2:             'இந்த ASCII குறிப்பீடுகள் ஆங்கில எழுத்துக்களைப் போல் தெரிவதால், ஒரு ஆவணம் பாமினி தமிழுடன் ஆங்கில வார்த்தைகளை (மருத்துவ அல்லது சட்ட ஆவணங்கள்) கலக்கும்போது, எளிமையான மாற்றம் ஆங்கில வார்த்தைகளை குப்பை தமிழ் எழுத்துக்களாக மாற்றிவிடும்.',
      about_p3:             'இந்த கருவி எந்த வார்த்தைகளை மாற்ற வேண்டும், எந்தவற்றை ஆங்கிலமாக வைக்க வேண்டும் என்று கண்டறிவதன் மூலம் இந்த சிக்கலை தீர்க்கிறது.',
      example_input_label:  'பாமினி உள்ளீடு (கலந்தது)',
      example_output_label: 'யூனிகோட் வெளியீடு (சரியானது)',
      footer_based:         'அடிப்படையாகக் கொண்டது',
      footer_runs:          'உங்கள் உலாவியில் முழுவதுமாக இயங்குகிறது.',
      theme_light:          'வெளிர்',
      theme_dark:           'இருள்',
      copied:               '✓ நகலெடுக்கப்பட்டது!',
      input_placeholder:    'உங்கள் பாமினி உரையை இங்கே ஒட்டவும்…\n\nமாதிரி: nfhOk;gpYs;s MAu; Ntj kUj;Jtf; fy;Y}upapNy fw;W Diploma in Medicine',
      char_singular:        'எழுத்து',
      char_plural:          'எழுத்துகள்',
    }
  };

  // ============================================================
  //  State
  // ============================================================
  let currentLang  = 'en';  // default: English
  let currentTheme = 'dark';

  // ============================================================
  //  DOM refs
  // ============================================================
  const inputEl        = document.getElementById('input-text');
  const outputEl       = document.getElementById('output-text');
  const btnConvert     = document.getElementById('btn-convert');
  const btnCopy        = document.getElementById('btn-copy');
  const btnDownload    = document.getElementById('btn-download');
  const btnSample      = document.getElementById('btn-sample');
  const btnClearIn     = document.getElementById('btn-clear-input');
  const btnClearOut    = document.getElementById('btn-clear-output');
  const btnPaste       = document.getElementById('btn-paste');
  const liveMode       = document.getElementById('live-mode');
  const copyStatus     = document.getElementById('copy-status');
  const inputCount     = document.getElementById('input-char-count');
  const outputCount    = document.getElementById('output-char-count');
  const statInputChars = document.getElementById('stat-input-chars');
  const statWords      = document.getElementById('stat-words');
  const statEnglish    = document.getElementById('stat-english');
  const statTamil      = document.getElementById('stat-tamil');

  const btnTheme       = document.getElementById('btn-theme-toggle');
  const btnLang        = document.getElementById('btn-lang-toggle');
  const themeLabel     = document.getElementById('theme-toggle-label');
  const langLabel      = document.getElementById('lang-toggle-label');
  const iconSun        = document.getElementById('theme-icon-sun');
  const iconMoon       = document.getElementById('theme-icon-moon');

  // ============================================================
  //  i18n — Apply translations
  // ============================================================
  function applyTranslations(lang) {
    const T = TRANSLATIONS[lang];
    // Elements with data-i18n attributes
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (T[key] !== undefined) {
        // Use innerHTML for keys that may contain HTML tags (about_p1 etc.)
        if (key.startsWith('about_p') || key.startsWith('card') && key.endsWith('_desc')) {
          el.innerHTML = T[key];
        } else {
          el.textContent = T[key];
        }
      }
    });

    // Textarea placeholder
    inputEl.placeholder = T.input_placeholder;

    // html lang attribute
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';

    // Update char counts with new language
    updateInputCount();
    updateOutputCount();
  }

  // ============================================================
  //  Theme toggle
  // ============================================================
  function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    const T = TRANSLATIONS[currentLang];
    if (theme === 'light') {
      iconSun.style.display  = 'none';
      iconMoon.style.display = '';
      themeLabel.textContent = T.theme_dark;
    } else {
      iconSun.style.display  = '';
      iconMoon.style.display = 'none';
      themeLabel.textContent = T.theme_light;
    }
    try { localStorage.setItem('bc-theme', theme); } catch(e) {}
  }

  btnTheme.addEventListener('click', () => {
    applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });

  // ============================================================
  //  Language toggle
  // ============================================================
  function applyLanguage(lang) {
    currentLang = lang;
    // Update the toggle button label to show the OTHER language
    langLabel.textContent = lang === 'en' ? 'தமிழ்' : 'English';
    applyTranslations(lang);
    // Re-apply theme label after language change
    applyTheme(currentTheme);
    try { localStorage.setItem('bc-lang', lang); } catch(e) {}
  }

  btnLang.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'ta' : 'en');
  });

  // ============================================================
  //  Sample texts
  // ============================================================
  const SAMPLES = [
    `nfhOk;gpYs;s MAu; Ntj kUj;Jtf; fy;Y}upapNy fw;W Diploma in Indigendus Medicine and Surgery gl;lk; ngw;W itj;jpa fyhepjpahshu;. ,q;F fy;tp fw;Fk; fhyj;jpy; tpupTiuahsu;fs; Nguhrpupau;fs; rf khztu;fs; KjypNahupd; ed;kjpg;ig ngw;wpUe;jhu;. Nguhrpupau; gzpf;fu; lhf;lu; ey;yehjd; lhf;lu; rghgjpg;gps;is KjypNahupd; ed;kjpg;Gg; ngw;w cj;jkhd khztdhf tpsq;fpdhu;.`,
    `jkpOf;F tho;f! jkpopy; vOJq;fs;. Tamil is a great language.`,
    `Dr. nguhrpupau; fhk;uhd; B.A., M.A., Ph.D.,`,
  ];
  let sampleIdx = 0;

  // ============================================================
  //  Utility
  // ============================================================
  function getEngMode() {
    const checked = document.querySelector('input[name="eng-mode"]:checked');
    return checked ? checked.value : 'smart';
  }

  // ============================================================
  //  Convert
  // ============================================================
  function convert() {
    const raw = inputEl.value;
    if (!raw.trim()) { setOutput('', null); return; }

    btnConvert.classList.add('converting');
    setTimeout(() => btnConvert.classList.remove('converting'), 800);

    const mode = getEngMode();
    const { output, stats } = BaminiConverter.bamini2unicode(raw, mode);
    setOutput(output, stats);
  }

  function setOutput(text, stats) {
    const T = TRANSLATIONS[currentLang];
    if (!text) {
      outputEl.innerHTML = `
        <div class="output-placeholder">
          <div class="placeholder-icon">அ</div>
          <p>${T.output_placeholder}</p>
          <p class="placeholder-sub">${T.output_placeholder_sub}</p>
        </div>`;
      outputEl.classList.remove('has-content');
    } else {
      outputEl.innerHTML = escapeHtml(text);
      outputEl.classList.add('has-content');
    }
    updateOutputCount(text ? text.length : 0);

    const inputLen = inputEl.value.length;
    statInputChars.textContent = inputLen.toLocaleString();
    statWords.textContent      = stats ? stats.words.toLocaleString()   : '0';
    statEnglish.textContent    = stats ? stats.english.toLocaleString() : '0';
    statTamil.textContent      = stats ? stats.tamil.toLocaleString()   : '0';
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g,  '&amp;')
      .replace(/</g,  '&lt;')
      .replace(/>/g,  '&gt;')
      .replace(/"/g,  '&quot;')
      .replace(/'/g,  '&#039;')
      .replace(/\n/g, '<br/>');
  }

  // ============================================================
  //  Char counts
  // ============================================================
  function charLabel(len) {
    const T = TRANSLATIONS[currentLang];
    return `${len.toLocaleString()} ${len === 1 ? T.char_singular : T.char_plural}`;
  }

  function updateInputCount() {
    const len = inputEl.value.length;
    inputCount.textContent = charLabel(len);
    statInputChars.textContent = len.toLocaleString();
  }

  function updateOutputCount(len) {
    if (len === undefined) {
      const text = outputEl.innerText || outputEl.textContent;
      len = outputEl.classList.contains('has-content') ? text.length : 0;
    }
    outputCount.textContent = charLabel(len);
  }

  // ============================================================
  //  Events
  // ============================================================
  let liveDebounce = null;
  inputEl.addEventListener('input', () => {
    updateInputCount();
    if (liveMode.checked) {
      clearTimeout(liveDebounce);
      liveDebounce = setTimeout(convert, 250);
    }
  });

  btnConvert.addEventListener('click', convert);

  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      convert();
    }
  });

  btnCopy.addEventListener('click', async () => {
    const text = outputEl.innerText || outputEl.textContent;
    if (!text || !outputEl.classList.contains('has-content')) return;
    try {
      await navigator.clipboard.writeText(text);
      showCopyStatus(TRANSLATIONS[currentLang].copied);
    } catch {
      const range = document.createRange();
      range.selectNode(outputEl);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      document.execCommand('copy');
      window.getSelection().removeAllRanges();
      showCopyStatus(TRANSLATIONS[currentLang].copied);
    }
  });

  function showCopyStatus(msg) {
    copyStatus.textContent = msg;
    copyStatus.classList.add('visible');
    setTimeout(() => copyStatus.classList.remove('visible'), 2500);
  }

  btnDownload.addEventListener('click', () => {
    const text = outputEl.innerText || outputEl.textContent;
    if (!text) return;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = 'bamini-converted.txt'; a.click();
    URL.revokeObjectURL(url);
  });

  btnSample.addEventListener('click', () => {
    inputEl.value = SAMPLES[sampleIdx % SAMPLES.length];
    sampleIdx++;
    updateInputCount();
    convert();
  });

  btnClearIn.addEventListener('click', () => {
    inputEl.value = '';
    updateInputCount();
    setOutput('', null);
  });

  btnClearOut.addEventListener('click', () => setOutput('', null));

  btnPaste.addEventListener('click', async () => {
    try {
      const text = await navigator.clipboard.readText();
      inputEl.value = text;
      updateInputCount();
      if (liveMode.checked) convert();
    } catch {
      inputEl.focus();
      document.execCommand('paste');
    }
  });

  document.querySelectorAll('input[name="eng-mode"]').forEach(r => {
    r.addEventListener('change', () => {
      if (inputEl.value.trim()) convert();
    });
  });

  // ============================================================
  //  Init — restore saved preferences, then apply defaults
  // ============================================================
  (function init() {
    // Restore theme (default: dark)
    let savedTheme = 'dark';
    try { savedTheme = localStorage.getItem('bc-theme') || 'dark'; } catch(e) {}
    applyTheme(savedTheme);

    // Language default is English; restore saved if any
    let savedLang = 'en';
    try { savedLang = localStorage.getItem('bc-lang') || 'en'; } catch(e) {}
    applyLanguage(savedLang);

    updateInputCount();
  })();

})();
