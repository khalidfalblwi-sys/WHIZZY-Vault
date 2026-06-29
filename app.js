/* © 2026 by the Goat Khalid Alblwi · WHIZZY VAULT — Password Strength Check. All rights reserved. */
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const pw          = $('pw');
  const toggleVis   = $('toggleVis');
  const toggleIcon  = $('toggleIcon');
  const genBtn      = $('genBtn');
  const copyBtn     = $('copyBtn');
  const charCount   = $('charCount');
  const langBtn     = $('langBtn');

  const statusLine  = $('statusLine');
  const statusText  = $('statusText');

  const meterFill   = $('meterFill');
  const meterTrack  = $('meterTrack');
  const verdict     = $('verdict');

  const entropyVal  = $('entropyVal');
  const entropySub  = $('entropySub');
  const zEntropyVal = $('zEntropyVal');
  const zGuessSub   = $('zGuessSub');
  const crackVal    = $('crackVal');
  const crackSub    = $('crackSub');

  const checklist   = $('checklist');
  const findingsEl  = $('findings');
  const suggestionsEl = $('suggestions');

  const I18N = {
    en: {
      htmlDir: 'ltr', htmlLang: 'en', langBtn: 'العربية',
      subtitle: 'password strength check',
      fieldLabel: 'ENTER PASSWORD TO ANALYZE',
      placeholder: 'type or paste a password…',
      gen: '⟳ GENERATE STRONG', copy: '⧉ COPY', copied: '✓ COPIED',
      chars: (n) => n + (n === 1 ? ' char' : ' chars'),
      strength: 'STRENGTH',
      scale: ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'],
      verdicts: ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'],
      mCharset: 'CHARSET ENTROPY', mZ: 'zxcvbn ENTROPY',
      mCrack: 'EST. CRACK TIME', mCrackEm: '(offline, 1e10/s)',
      bits: 'bits',
      entropySub: (p, l, c) => 'pool ' + p + ' · len ' + l + (c && c.length ? ' · ' + c.join('+') : ''),
      zGuess: (lg, capped) => 'guesses 1e' + lg + (capped ? ' · (first 100 chars)' : ''),
      zNa: 'n/a', zNotLoaded: 'zxcvbn not loaded',
      crackSubPrefix: 'zxcvbn online throttled: ',
      crackFromCharset: 'estimated from charset entropy (zxcvbn offline)',
      reqTitle: 'REQUIREMENTS', findTitle: 'SCANNER FINDINGS',
      reqs: {
        length: 'Length ≥ 12 characters', lower: 'Lowercase letter (a–z)',
        upper: 'Uppercase letter (A–Z)', number: 'Number (0–9)',
        symbol: 'Symbol (!@#$…)', nopattern: 'No common patterns',
      },
      tags: { common: 'COMMON', keyboard: 'KEYBOARD', sequence: 'SEQUENCE', repeat: 'REPEAT', dict: 'DICT', zxcvbn: 'zxcvbn', clean: 'CLEAN' },
      f: {
        noPw: 'No password loaded.',
        common: 'This is one of the most common passwords ever leaked. Cracked instantly.',
        keyboard: (x) => 'Keyboard run detected: “' + x + '”.',
        sequence: (x) => 'Sequential characters: “' + x + '”.',
        repeat: (x) => 'Repeated characters: “' + x + '”.',
        dict: (t, d) => 'Contains a known word/token “' + t + '” (' + d + ').',
        clean: 'No obvious patterns detected by the scanner.',
      },
      heuristicSuggestion: 'Add length and mix character types — aim for 12+ unpredictable characters.',
      note: '🔒 100% local. Your password is analyzed entirely in this browser tab using JavaScript — it is never sent over the network, logged, or stored. Reload and it\'s gone.',
      brandPrefix: 'secured by',
      statusStandby: 'WHIZZY VAULT // STANDBY',
      statusAnalyzing: 'WHIZZY VAULT // ANALYZING…',
      statusOffline: 'WHIZZY VAULT // zxcvbn OFFLINE — heuristic mode',
      statusVerdict: (v) => 'WHIZZY VAULT // ' + v.toUpperCase(),
    },
    ar: {
      htmlDir: 'rtl', htmlLang: 'ar', langBtn: 'English',
      subtitle: 'فاحص قوة كلمات المرور',
      fieldLabel: 'أدخل كلمة المرور للتحليل',
      placeholder: 'اكتب أو الصق كلمة المرور…',
      gen: '⟳ توليد قوية', copy: '⧉ نسخ', copied: '✓ تم النسخ',
      chars: (n) => n + ' حرف',
      strength: 'القوة',
      scale: ['ضعيفة جدًا', 'ضعيفة', 'متوسطة', 'جيدة', 'قوية'],
      verdicts: ['ضعيفة جدًا', 'ضعيفة', 'متوسطة', 'جيدة', 'قوية'],
      mCharset: 'إنتروبيا مجموعة الأحرف', mZ: 'إنتروبيا zxcvbn',
      mCrack: 'زمن الكسر التقديري', mCrackEm: '(دون اتصال، 1e10/ث)',
      bits: 'بت',
      entropySub: (p, l, c) => 'المجموعة ' + p + ' · الطول ' + l + (c && c.length ? ' · ' + c.join('+') : ''),
      zGuess: (lg, capped) => 'تخمينات 1e' + lg + (capped ? ' · (أول 100 حرف)' : ''),
      zNa: 'غير متاح', zNotLoaded: 'zxcvbn غير محمّل',
      crackSubPrefix: 'zxcvbn (مُقيّد عبر الإنترنت): ',
      crackFromCharset: 'تقدير من إنتروبيا الأحرف (zxcvbn غير متصل)',
      reqTitle: 'المتطلبات', findTitle: 'نتائج الفحص',
      reqs: {
        length: 'الطول ≥ 12 حرفًا', lower: 'حرف صغير (a–z)',
        upper: 'حرف كبير (A–Z)', number: 'رقم (0–9)',
        symbol: 'رمز (!@#$…)', nopattern: 'لا أنماط شائعة',
      },
      tags: { common: 'شائعة', keyboard: 'لوحة', sequence: 'تسلسل', repeat: 'تكرار', dict: 'قاموس', zxcvbn: 'zxcvbn', clean: 'نظيف' },
      f: {
        noPw: 'لا توجد كلمة مرور.',
        common: 'إحدى أكثر كلمات المرور تسريبًا وشيوعًا — تُكسَر فورًا.',
        keyboard: (x) => 'تسلسل لوحة مفاتيح: «' + x + '».',
        sequence: (x) => 'أحرف متتالية: «' + x + '».',
        repeat: (x) => 'أحرف مكرّرة: «' + x + '».',
        dict: (t, d) => 'يحتوي على كلمة/رمز معروف «' + t + '» (' + d + ').',
        clean: 'لم يكتشف الفاحص أي أنماط واضحة.',
      },
      heuristicSuggestion: 'زِد الطول وامزج أنواع الأحرف — استهدف 12 حرفًا فأكثر يصعب توقّعها.',
      note: '🔒 محلي 100%. تتم معالجة كلمة المرور بالكامل داخل هذا المتصفح باستخدام JavaScript — لا تُرسل عبر الشبكة ولا تُسجَّل ولا تُخزَّن. أعد تحميل الصفحة وتختفي.',
      brandPrefix: 'محمي بواسطة',
      statusStandby: 'WHIZZY VAULT // وضع الاستعداد',
      statusAnalyzing: 'WHIZZY VAULT // جارٍ التحليل…',
      statusOffline: 'WHIZZY VAULT // zxcvbn غير متصل — الوضع التقديري',
      statusVerdict: (v) => 'WHIZZY VAULT // ' + v,
    },
  };

  const CRACK_AR = [
    [/less than a second/gi, 'أقل من ثانية'], [/instant/gi, 'فوري'],
    [/\bcenturies\b/g, 'قرون'],
    [/\bseconds\b/g, 'ثوانٍ'], [/\bsecond\b/g, 'ثانية'],
    [/\bminutes\b/g, 'دقائق'], [/\bminute\b/g, 'دقيقة'],
    [/\bhours\b/g, 'ساعات'], [/\bhour\b/g, 'ساعة'],
    [/\bdays\b/g, 'أيام'], [/\bday\b/g, 'يوم'],
    [/\bmonths\b/g, 'أشهر'], [/\bmonth\b/g, 'شهر'],
    [/\byears\b/g, 'سنوات'], [/\byear\b/g, 'سنة'],
  ];

  let lang = 'en';
  try { const s = localStorage.getItem('wv_lang'); if (s === 'ar' || s === 'en') lang = s; } catch (e) {}
  const T = () => I18N[lang];

  const META = [
    { w: 8,   grad: 'linear-gradient(90deg,#FF3864,#FF3864)' },
    { w: 28,  grad: 'linear-gradient(90deg,#FF3864,#FF6b4a)' },
    { w: 52,  grad: 'linear-gradient(90deg,#FF6b4a,#FFB627)' },
    { w: 76,  grad: 'linear-gradient(90deg,#FFB627,#9BE564)' },
    { w: 100, grad: 'linear-gradient(90deg,#9BE564,#2DE2E6)' },
  ];

  const COMMON = new Set([
    'password','password1','password123','passw0rd','123456','12345678','123456789',
    '1234567890','qwerty','qwerty123','111111','000000','letmein','admin','admin123',
    'welcome','welcome1','iloveyou','monkey','dragon','sunshine','princess','football',
    'abc123','azerty','login','starwars','master','superman','trustno1','666666'
  ]);

  const KEYBOARD_ROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm', '1234567890', '!@#$%^&*()'];

  const log2 = (x) => Math.log(x) / Math.LN2;

  function charsetEntropy(s) {
    if (!s) return { bits: 0, pool: 0, len: 0 };
    let pool = 0;
    const classes = [];
    if (/[a-z]/.test(s)) { pool += 26; classes.push('a-z'); }
    if (/[A-Z]/.test(s)) { pool += 26; classes.push('A-Z'); }
    if (/[0-9]/.test(s)) { pool += 10; classes.push('0-9'); }
    if (/[ -\/:-@\[-`{-~]/.test(s)) { pool += 33; classes.push('sym'); }
    if (/[^\x00-\x7F]/.test(s)) { pool += 100; classes.push('ext'); }
    const len = Array.from(s).length;
    const bits = pool > 0 ? len * log2(pool) : 0;
    return { bits, pool, len, classes };
  }

  function translateCrack(s) {
    if (lang !== 'ar' || !s) return s;
    let r = s;
    for (const [re, ar] of CRACK_AR) r = r.replace(re, ar);
    return r;
  }

  function humanTime(seconds) {
    if (!isFinite(seconds)) return 'centuries';
    if (seconds < 1)         return 'instant';
    const units = [
      ['second', 60], ['minute', 60], ['hour', 24], ['day', 30],
      ['month', 12], ['year', 100], ['century', Infinity],
    ];
    let val = seconds, name = 'second';
    for (let i = 0; i < units.length; i++) {
      name = units[i][0];
      const div = units[i][1];
      if (val < div) break;
      val = val / div;
    }
    const rounded = val < 10 ? Math.round(val * 10) / 10 : Math.round(val);
    return rounded + ' ' + name + (rounded === 1 ? '' : 's');
  }

  function detectRepeats(s) {
    const m = s.match(/(.)\1{2,}/);
    return m ? m[0] : null;
  }

  function detectSequential(s) {
    let best = '';
    const cps = Array.from(s);
    let run = cps[0] || '', dir = 0;
    for (let i = 1; i < cps.length; i++) {
      const d = cps[i].codePointAt(0) - cps[i - 1].codePointAt(0);
      if (d === 1 || d === -1) {
        if (run.length === 1) { dir = d; run += cps[i]; }
        else if (d === dir)   { run += cps[i]; }
        else                  { if (run.length > best.length) best = run; run = cps[i - 1] + cps[i]; dir = d; }
      } else {
        if (run.length > best.length) best = run;
        run = cps[i]; dir = 0;
      }
    }
    if (run.length > best.length) best = run;
    return best.length >= 4 ? best : null;
  }

  function detectKeyboard(s) {
    const low = s.toLowerCase();
    for (const row of KEYBOARD_ROWS) {
      const rev = row.split('').reverse().join('');
      for (const line of [row, rev]) {
        for (let len = line.length; len >= 4; len--) {
          for (let i = 0; i + len <= line.length; i++) {
            const seg = line.slice(i, i + len);
            if (low.includes(seg)) return seg;
          }
        }
      }
    }
    return null;
  }

  function detectCommon(s) {
    return COMMON.has(s.toLowerCase()) ? s : null;
  }

  function setStatus(state, text) {
    statusLine.classList.remove('live', 'weak', 'strong');
    if (state) statusLine.classList.add(state);
    statusText.textContent = text;
  }

  function paintMeter(score) {
    const m = META[score] || META[0];
    meterFill.style.width = m.w + '%';
    meterFill.style.background = m.grad;
    meterTrack.setAttribute('aria-valuenow', String(score));
    verdict.textContent = T().verdicts[score];
    const color = score <= 1 ? 'var(--red)' : score === 2 ? 'var(--amber)'
                : score === 3 ? 'var(--lime)' : 'var(--cyan)';
    verdict.style.color = color;
  }

  function updateChecklist(s, hasPattern) {
    const reqs = {
      length:    Array.from(s).length >= 12,
      lower:     /[a-z]/.test(s),
      upper:     /[A-Z]/.test(s),
      number:    /[0-9]/.test(s),
      symbol:    /[ -\/:-@\[-`{-~]|[^\x00-\x7F]/.test(s),
      nopattern: s.length > 0 && !hasPattern,
    };
    checklist.querySelectorAll('li').forEach((li) => {
      li.classList.toggle('met', !!reqs[li.dataset.req]);
    });
    return reqs;
  }

  function renderFindings(items) {
    findingsEl.innerHTML = '';
    if (!items.length) {
      const li = document.createElement('li');
      li.className = 'finding clean';
      li.textContent = T().f.noPw;
      findingsEl.appendChild(li);
      return;
    }
    for (const it of items) {
      const li = document.createElement('li');
      li.className = 'finding ' + it.level;
      li.innerHTML = '<span class="tag">' + esc(it.tag) + '</span>' + it.text;
      findingsEl.appendChild(li);
    }
  }

  function renderSuggestions(list) {
    suggestionsEl.innerHTML = '';
    (list || []).forEach((s) => {
      if (!s) return;
      const p = document.createElement('p');
      p.textContent = s;
      suggestionsEl.appendChild(p);
    });
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  function analyze() {
    const t = T();
    const s = pw.value;
    const cp = Array.from(s);
    charCount.textContent = t.chars(cp.length);
    copyBtn.disabled = s.length === 0;

    if (s.length === 0) {
      paintMeter(0);
      verdict.textContent = '—';
      verdict.style.color = 'var(--ink-dim)';
      meterFill.classList.remove('scanning');
      entropyVal.textContent = '— ' + t.bits;  entropySub.textContent = t.entropySub(0, 0, []);
      zEntropyVal.textContent = '— ' + t.bits;  zGuessSub.textContent = t.zGuess('—', false);
      crackVal.textContent = '—';               crackSub.textContent = t.crackSubPrefix + '—';
      updateChecklist('', true);
      renderFindings([]);
      renderSuggestions([]);
      setStatus(null, t.statusStandby);
      return;
    }

    setStatus('live', t.statusAnalyzing);
    meterFill.classList.add('scanning');

    const ent = charsetEntropy(s);
    entropyVal.textContent = ent.bits.toFixed(1) + ' ' + t.bits;
    entropySub.textContent = t.entropySub(ent.pool, ent.len, ent.classes);

    const rep = detectRepeats(s);
    const seq = detectSequential(s);
    const kbd = detectKeyboard(s);
    const com = detectCommon(s);
    const hasPattern = !!(rep || seq || kbd || com);

    let score = 0;
    const findings = [];
    let suggestions = [];

    if (typeof window.zxcvbn === 'function') {
      const capped = cp.length > 100 ? cp.slice(0, 100).join('') : s;
      const z = window.zxcvbn(capped);
      score = z.score;

      const zBits = log2(Math.max(z.guesses, 1));
      zEntropyVal.textContent = zBits.toFixed(1) + ' ' + t.bits;
      zGuessSub.textContent = t.zGuess((z.guesses_log10).toFixed(1), cp.length > 100);

      const ct = z.crack_times_display;
      crackVal.textContent = translateCrack(ct.offline_fast_hashing_1e10_per_second);
      crackSub.textContent = t.crackSubPrefix + translateCrack(ct.online_throttling_100_per_hour);

      (z.sequence || []).forEach((mtch) => {
        if (mtch.pattern === 'dictionary' && mtch.token && mtch.token.length >= 4) {
          const which = mtch.dictionary_name || 'dictionary';
          findings.push({ level: 'warn', tag: t.tags.dict, text: t.f.dict(esc(mtch.token), esc(which)) });
        }
      });

      if (z.feedback) {
        if (z.feedback.warning) findings.push({ level: 'warn', tag: t.tags.zxcvbn, text: esc(z.feedback.warning) });
        suggestions = (z.feedback.suggestions || []).slice();
      }
    } else {
      zEntropyVal.textContent = t.zNa;
      zGuessSub.textContent = t.zNotLoaded;
      const guesses = Math.pow(2, ent.bits);
      const secs = guesses / 1e10;
      crackVal.textContent = translateCrack(humanTime(secs));
      crackSub.textContent = t.crackFromCharset;
      let b = ent.bits;
      if (hasPattern) b = Math.min(b, 28);
      score = b < 28 ? 0 : b < 40 ? 1 : b < 60 ? 2 : b < 80 ? 3 : 4;
      suggestions.push(t.heuristicSuggestion);
    }

    if (com) findings.unshift({ level: 'danger', tag: t.tags.common, text: t.f.common });
    if (kbd) findings.push({ level: 'danger', tag: t.tags.keyboard, text: t.f.keyboard(esc(kbd)) });
    if (seq) findings.push({ level: 'warn', tag: t.tags.sequence, text: t.f.sequence(esc(seq)) });
    if (rep) findings.push({ level: 'warn', tag: t.tags.repeat, text: t.f.repeat(esc(rep)) });

    if (!findings.length) {
      findings.push({ level: 'ok', tag: t.tags.clean, text: t.f.clean });
    }

    updateChecklist(s, hasPattern);
    paintMeter(score);
    renderFindings(findings);
    renderSuggestions(suggestions);

    const state = score <= 1 ? 'weak' : score >= 4 ? 'strong' : 'live';
    setStatus(state, t.statusVerdict(t.verdicts[score]));
  }

  function applyLang(next) {
    lang = next;
    const t = T();
    try { localStorage.setItem('wv_lang', lang); } catch (e) {}
    document.documentElement.lang = t.htmlLang;
    document.documentElement.dir = t.htmlDir;
    langBtn.textContent = t.langBtn;

    document.querySelector('.subtitle').textContent = t.subtitle;
    document.querySelector('.field-label').textContent = t.fieldLabel;
    pw.placeholder = t.placeholder;
    genBtn.textContent = t.gen;
    copyBtn.textContent = t.copy;
    document.querySelector('.meter-label').textContent = t.strength;
    document.querySelectorAll('.meter-scale span').forEach((el, i) => { el.textContent = t.scale[i]; });
    $('keyCharset').textContent = t.mCharset;
    $('keyZ').textContent = t.mZ;
    $('keyCrack').innerHTML = esc(t.mCrack) + ' <em>' + esc(t.mCrackEm) + '</em>';
    $('reqTitle').textContent = t.reqTitle;
    $('findTitle').textContent = t.findTitle;
    checklist.querySelectorAll('li').forEach((li) => {
      li.querySelector('.ck-text').textContent = t.reqs[li.dataset.req];
    });
    $('localNote').textContent = t.note;
    $('brandTag').innerHTML = esc(t.brandPrefix) + ' <strong>WHIZZY</strong> · eJPTv2';

    analyze();
  }

  let dt = null;
  function scheduleAnalyze() {
    clearTimeout(dt);
    dt = setTimeout(analyze, 160);
  }

  toggleVis.addEventListener('click', () => {
    const show = pw.type === 'password';
    pw.type = show ? 'text' : 'password';
    toggleIcon.textContent = show ? '🙈' : '👁';
    toggleVis.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
    pw.focus();
  });

  function secureRandomInt(maxExclusive) {
    const limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
    const buf = new Uint32Array(1);
    let x;
    do { crypto.getRandomValues(buf); x = buf[0]; } while (x >= limit);
    return x % maxExclusive;
  }

  function generatePassword(length) {
    length = length || 20;
    const sets = {
      lower: 'abcdefghijkmnpqrstuvwxyz',
      upper: 'ABCDEFGHJKLMNPQRSTUVWXYZ',
      digit: '23456789',
      sym:   '!@#$%^&*()-_=+[]{};:,.?/',
    };
    const all = sets.lower + sets.upper + sets.digit + sets.sym;
    const out = [];
    out.push(sets.lower[secureRandomInt(sets.lower.length)]);
    out.push(sets.upper[secureRandomInt(sets.upper.length)]);
    out.push(sets.digit[secureRandomInt(sets.digit.length)]);
    out.push(sets.sym[secureRandomInt(sets.sym.length)]);
    while (out.length < length) out.push(all[secureRandomInt(all.length)]);
    for (let i = out.length - 1; i > 0; i--) {
      const j = secureRandomInt(i + 1);
      const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out.join('');
  }

  genBtn.addEventListener('click', () => {
    pw.value = generatePassword(20);
    pw.type = 'text';
    toggleIcon.textContent = '🙈';
    toggleVis.setAttribute('aria-label', 'Hide password');
    analyze();
    pw.focus();
  });

  copyBtn.addEventListener('click', async () => {
    if (!pw.value) return;
    try {
      await navigator.clipboard.writeText(pw.value);
    } catch (e) {
      const wasPw = pw.type === 'password';
      pw.type = 'text';
      pw.select();
      try { document.execCommand('copy'); } catch (_) {}
      if (wasPw) pw.type = 'password';
    }
    copyBtn.textContent = T().copied;
    setTimeout(() => { copyBtn.textContent = T().copy; }, 1200);
  });

  langBtn.addEventListener('click', () => applyLang(lang === 'en' ? 'ar' : 'en'));

  pw.addEventListener('input', scheduleAnalyze);
  pw.addEventListener('paste', () => setTimeout(analyze, 0));

  applyLang(lang);
  if (typeof window.zxcvbn !== 'function') {
    setStatus('weak', T().statusOffline);
  }
})();
