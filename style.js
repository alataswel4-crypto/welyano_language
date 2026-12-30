</script>
<!-- ============================================================
     VELJANO NÜ — ЭКРАН И ОФОРМЛЕНИЕ
     Темы оформления + редактор собственных нарисованных тем
     ============================================================ -->

<style>
  /* ---------- Общие переменные тем ---------- */

  body.vj-themed {
    --vj-accent-a: #1565c0;
    --vj-accent-b: #2e7d32;
    --vj-settings-bg: #f3f6f9;
    --vj-surface: #ffffff;
    --vj-surface-soft: #eef2f5;
    --vj-text: #1a1a1a;
    --vj-text-soft: #73808a;
    --vj-line: #edf0f3;
    --vj-selected: #e8f3eb;
    --vj-selected-mark: #2e7d32;
    --vj-desktop-text: #1a1a1a;
    --vj-desktop-shadow: none;
    --vj-surface-border: transparent;
    --vj-surface-shadow: 0 3px 14px rgba(0,0,0,.07);
    --vj-icon-border: 0 solid transparent;
  }

  body.vj-themed #vjSettings {
    background: var(--vj-settings-bg);
    color: var(--vj-text);
  }

  body.vj-themed #vjSettingsHead,
  body.vj-themed .vj-window-head,
  body.vj-themed #resultsHead {
    background: linear-gradient(135deg, var(--vj-accent-a), var(--vj-accent-b));
  }

  body.vj-themed .vj-settings-group,
  body.vj-themed .vj-settings-item,
  body.vj-themed #vjSettingsSearchBox,
  body.vj-themed .vj-info-box {
    background: var(--vj-surface);
    color: var(--vj-text);
  }

  body.vj-themed .vj-settings-group {
    border: 1px solid var(--vj-surface-border);
    box-shadow: var(--vj-surface-shadow);
  }

  body.vj-themed .vj-settings-item {
    border-bottom-color: var(--vj-line);
  }

  body.vj-themed .vj-settings-item:active {
    background: var(--vj-surface-soft);
  }

  body.vj-themed .vj-settings-item-value,
  body.vj-themed .vj-settings-description,
  body.vj-themed .vj-settings-empty,
  body.vj-themed .vj-settings-arrow {
    color: var(--vj-text-soft);
  }

  body.vj-themed #vjSettingsSearchBox {
    border-color: var(--vj-surface-border);
  }

  body.vj-themed #vjSettingsSearch {
    color: var(--vj-text);
  }

  body.vj-themed #vjSettingsSearch::placeholder {
    color: var(--vj-text-soft);
  }

  body.vj-themed .vj-settings-selected {
    background: var(--vj-selected);
  }

  body.vj-themed .vj-settings-selected::after {
    color: var(--vj-selected-mark);
  }

  body.vj-themed .vj-settings-function-button,
  body.vj-themed .btn-round,
  body.vj-themed .res-card,
  body.vj-themed #infoRun,
  body.vj-themed #infoWin {
    background: linear-gradient(135deg, var(--vj-accent-a), var(--vj-accent-b));
  }

  body.vj-themed .dapp-name {
    color: var(--vj-desktop-text);
    text-shadow: var(--vj-desktop-shadow);
  }

  body.vj-themed .dapp-icon {
    border: var(--vj-icon-border);
  }

  body.vj-themed #drawer,
  body.vj-themed .vj-window,
  body.vj-themed .vj-window-body,
  body.vj-themed #resultsScreen {
    background: var(--vj-surface);
    color: var(--vj-text);
  }

  body.vj-themed #drawerSearchBox,
  body.vj-themed .drawer-collapse,
  body.vj-themed .vj-winpick button {
    background: var(--vj-surface-soft);
    color: var(--vj-text);
  }

  body.vj-themed #drawerSearch {
    color: var(--vj-text);
  }

  body.vj-themed .drawer-title,
  body.vj-themed .res-title,
  body.vj-themed .vj-winmsg {
    color: var(--vj-text);
  }
  /* ============================================================
     ТЁМНОЕ БАРОККО — РАСШИРЕННАЯ ВЕРСИЯ
     Чёрный гранат, бордовый бархат, старинное золото,
     парчовый узор, резные рамки и мягкое свечение.
     ============================================================ */

  body.vj-theme-baroque {
    color-scheme: dark;

    --vj-accent-a: #e2c47e;
    --vj-accent-b: #741d3d;
    --vj-settings-bg: #10090f;
    --vj-surface: #1c1119;
    --vj-surface-soft: #2c1924;
    --vj-text: #f5e8cc;
    --vj-text-soft: #c0aa88;
    --vj-line: rgba(226,196,126,.16);
    --vj-selected: rgba(226,196,126,.13);
    --vj-selected-mark: #e7ca86;
    --vj-desktop-text: #faedcf;
    --vj-desktop-shadow:
      0 1px 1px #000,
      0 3px 5px rgba(0,0,0,.95),
      0 7px 18px rgba(0,0,0,.72);
    --vj-surface-border: rgba(218,181,104,.32);
    --vj-surface-shadow:
      0 10px 30px rgba(0,0,0,.42),
      inset 0 1px 0 rgba(255,238,190,.045);
    --vj-icon-border: 1px solid rgba(230,199,130,.62);

    --baroque-black: #080508;
    --baroque-wine: #4c122b;
    --baroque-red: #842847;
    --baroque-gold: #d9b66b;
    --baroque-gold-light: #f2dda6;
    --baroque-gold-dark: #8b642d;
    --baroque-ivory: #f6e9cb;

    background-color: var(--baroque-black);
    background-image:
      radial-gradient(
        ellipse at 50% 18%,
        rgba(139,35,68,.38) 0%,
        rgba(91,20,46,.21) 30%,
        transparent 66%
      ),
      radial-gradient(
        ellipse at 8% 6%,
        rgba(226,190,111,.105),
        transparent 25%
      ),
      radial-gradient(
        ellipse at 94% 88%,
        rgba(176,113,58,.085),
        transparent 28%
      ),
      radial-gradient(
        ellipse at 50% 115%,
        rgba(83,19,43,.25),
        transparent 55%
      ),
      repeating-linear-gradient(
        45deg,
        rgba(255,244,215,.009) 0,
        rgba(255,244,215,.009) 1px,
        transparent 1px,
        transparent 4px
      ),
      repeating-linear-gradient(
        -45deg,
        rgba(0,0,0,.025) 0,
        rgba(0,0,0,.025) 1px,
        transparent 1px,
        transparent 4px
      ),
      linear-gradient(
        155deg,
        #1a0b15 0%,
        #0b060a 45%,
        #080508 66%,
        #150912 100%
      );
    background-attachment: fixed;
  }

  /* Тонкая золотая рамка с угловыми элементами */
  body.vj-theme-baroque::before {
    content: '';
    position: fixed;
    inset: 7px;
    z-index: 3;
    pointer-events: none;
    border: 1px solid rgba(222,187,111,.31);
    border-radius: 23px;
    background:
      radial-gradient(
        circle at 13px 13px,
        #f0d79a 0 1px,
        #9b743a 1.5px 2.5px,
        transparent 3px
      ),
      radial-gradient(
        circle at calc(100% - 13px) 13px,
        #f0d79a 0 1px,
        #9b743a 1.5px 2.5px,
        transparent 3px
      ),
      radial-gradient(
        circle at 13px calc(100% - 13px),
        #f0d79a 0 1px,
        #9b743a 1.5px 2.5px,
        transparent 3px
      ),
      radial-gradient(
        circle at calc(100% - 13px) calc(100% - 13px),
        #f0d79a 0 1px,
        #9b743a 1.5px 2.5px,
        transparent 3px
      ),
      linear-gradient(
        90deg,
        rgba(239,209,142,.5),
        transparent 16%,
        transparent 84%,
        rgba(239,209,142,.5)
      ) top left / 100% 1px no-repeat,
      linear-gradient(
        90deg,
        rgba(239,209,142,.5),
        transparent 16%,
        transparent 84%,
        rgba(239,209,142,.5)
      ) bottom left / 100% 1px no-repeat;
    box-shadow:
      inset 0 0 0 3px rgba(6,3,6,.35),
      inset 0 0 0 4px rgba(215,175,94,.055),
      inset 0 0 40px rgba(0,0,0,.25),
      0 0 0 1px rgba(0,0,0,.55);
    opacity: .92;
  }

  /* Виньетка по краям: центр остаётся светлее */
  body.vj-theme-baroque::after {
    content: '';
    position: fixed;
    inset: 0;
    z-index: 2;
    pointer-events: none;
    box-shadow:
      inset 0 0 80px rgba(0,0,0,.28),
      inset 0 0 18px rgba(0,0,0,.25);
  }

  body.vj-theme-baroque ::selection {
    color: #211407;
    background: #d9b66b;
  }

  /* ---------- Статус-бар ---------- */

  body.vj-theme-baroque #statusBar {
    position: relative;
    color: #ead8b3;
    background:
      linear-gradient(
        90deg,
        rgba(217,182,107,.035),
        transparent 25%,
        transparent 75%,
        rgba(217,182,107,.035)
      ),
      linear-gradient(
        180deg,
        rgba(0,0,0,.68),
        rgba(43,14,28,.38)
      );
    border-bottom: 1px solid rgba(217,182,107,.15);
    box-shadow:
      0 3px 12px rgba(0,0,0,.2),
      inset 0 -1px 0 rgba(0,0,0,.42);
    text-shadow: 0 1px 3px #000;
  }

  body.vj-theme-baroque .bat-cap {
    background: #d9b66b;
  }

  body.vj-theme-baroque .bat-body {
    border-color: rgba(235,207,145,.9);
    box-shadow:
      0 0 5px rgba(217,182,107,.15),
      inset 0 0 2px rgba(0,0,0,.6);
  }

  /* ---------- Название Veljano NÜ ---------- */

  body.vj-theme-baroque #phoneTop {
    position: relative;
    padding-top: 7px;
    padding-bottom: 5px;
  }

  body.vj-theme-baroque #phoneTop h1 {
    position: relative;
    display: inline-block;
    padding: 0 46px;
    color: #e9cd8c;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: clamp(1.28rem, 4.8vw, 1.82rem);
    font-weight: 500;
    letter-spacing: 4px;
    line-height: 1.25;
    text-shadow:
      0 1px 0 rgba(255,243,199,.5),
      0 2px 1px #3c250d,
      0 4px 7px #000,
      0 0 24px rgba(217,177,91,.22);
  }

  body.vj-theme-baroque #phoneTop h1::before,
  body.vj-theme-baroque #phoneTop h1::after {
    content: '';
    position: absolute;
    top: 52%;
    width: 32px;
    height: 5px;
    background:
      radial-gradient(
        circle at center,
        #d9b66b 0 1.5px,
        transparent 2px
      ),
      linear-gradient(
        90deg,
        transparent,
        rgba(217,182,107,.75)
      );
    opacity: .8;
  }

  body.vj-theme-baroque #phoneTop h1::before {
    left: 2px;
  }

  body.vj-theme-baroque #phoneTop h1::after {
    right: 2px;
    transform: scaleX(-1);
  }

  /* ---------- Главный поиск ---------- */

  body.vj-theme-baroque #searchBox {
    min-height: 43px;
    background:
      linear-gradient(
        110deg,
        rgba(255,255,255,.035),
        transparent 35%,
        rgba(217,182,107,.025) 65%,
        transparent
      ),
      rgba(24,13,21,.96);
    border: 1px solid rgba(217,182,107,.48);
    border-radius: 14px;
    box-shadow:
      0 7px 24px rgba(0,0,0,.52),
      inset 0 1px 0 rgba(255,237,188,.07),
      inset 0 -1px 0 rgba(0,0,0,.65),
      0 0 0 3px rgba(8,4,8,.18);
    transition:
      border-color .22s ease,
      box-shadow .22s ease,
      transform .22s ease;
  }

  body.vj-theme-baroque #searchBox:focus-within {
    border-color: rgba(241,214,151,.82);
    box-shadow:
      0 8px 28px rgba(0,0,0,.58),
      0 0 0 3px rgba(217,182,107,.1),
      0 0 22px rgba(217,182,107,.1),
      inset 0 1px 0 rgba(255,237,188,.09);
  }

  body.vj-theme-baroque #searchInput {
    color: #f4e5c4;
    caret-color: #e4c47d;
  }

  body.vj-theme-baroque #searchInput::placeholder {
    color: #a38c6d;
    opacity: 1;
  }

  body.vj-theme-baroque #searchBox .icon {
    color: #d9b66b;
    filter: sepia(.45) saturate(.8);
    opacity: .92;
  }

  /* ---------- Золотые круглые кнопки ---------- */

  body.vj-theme-baroque .btn-round,
  body.vj-theme-baroque .vj-settings-function-button,
  body.vj-theme-baroque #infoRun,
  body.vj-theme-baroque #infoWin {
    position: relative;
    color: #261707;
    background:
      linear-gradient(
        120deg,
        rgba(255,255,255,.5),
        transparent 28%,
        transparent 62%,
        rgba(255,239,193,.16)
      ),
      linear-gradient(
        145deg,
        #f1dda6 0%,
        #d4ad60 38%,
        #a87835 72%,
        #e1c17b 100%
      );
    border: 1px solid rgba(255,232,171,.48);
    text-shadow: 0 1px 0 rgba(255,244,210,.45);
    box-shadow:
      0 6px 18px rgba(0,0,0,.46),
      inset 0 1px 1px rgba(255,255,255,.55),
      inset 0 -2px 3px rgba(91,54,16,.3),
      0 0 0 2px rgba(33,15,20,.5);
    font-weight: 800;
  }

  body.vj-theme-baroque .btn-round:active,
  body.vj-theme-baroque .vj-settings-function-button:active,
  body.vj-theme-baroque #infoRun:active,
  body.vj-theme-baroque #infoWin:active {
    transform: scale(.94);
    filter: brightness(.9);
  }

  /* ---------- Иконки рабочего стола ---------- */

  body.vj-theme-baroque .dapp-icon {
    position: relative;
    color: #f0d495;
    background:
      radial-gradient(
        circle at 32% 22%,
        rgba(255,218,160,.2),
        transparent 25%
      ),
      radial-gradient(
        circle at 38% 30%,
        #84334f 0%,
        #561b35 37%,
        transparent 68%
      ),
      linear-gradient(
        145deg,
        #4f1830 0%,
        #27101f 54%,
        #130a11 100%
      );
    border: 1px solid rgba(230,198,128,.68);
    box-shadow:
      0 7px 18px rgba(0,0,0,.66),
      0 2px 4px rgba(0,0,0,.8),
      inset 0 1px 1px rgba(255,230,171,.23),
      inset 0 -4px 9px rgba(0,0,0,.38),
      0 0 0 3px rgba(13,6,11,.62),
      0 0 0 4px rgba(217,182,107,.12);
    text-shadow:
      0 1px 0 #fff0bc,
      0 2px 3px #2a1408,
      0 0 10px rgba(238,204,132,.22);
    transition:
      transform .17s ease,
      filter .2s ease,
      box-shadow .2s ease;
  }

  body.vj-theme-baroque .dapp:active .dapp-icon {
    transform: scale(.92);
    filter: brightness(1.13);
    box-shadow:
      0 3px 9px rgba(0,0,0,.65),
      inset 0 2px 7px rgba(0,0,0,.45),
      0 0 0 3px rgba(13,6,11,.62),
      0 0 14px rgba(217,182,107,.16);
  }

  body.vj-theme-baroque .dapp-icon.dapp-img {
    padding: 2px;
    background:
      linear-gradient(145deg, #d9b66b, #4e2e14 48%, #edcf8c);
  }

  body.vj-theme-baroque .dapp-icon.dapp-img img {
    border: 2px solid #1a0d15;
    box-shadow: inset 0 0 8px rgba(0,0,0,.4);
  }

  body.vj-theme-baroque .dapp-name {
    color: #f5e6c5;
    font-weight: 650;
    letter-spacing: .08px;
    text-shadow:
      0 1px 1px #000,
      0 3px 5px #000,
      0 7px 16px rgba(0,0,0,.75);
  }

  body.vj-theme-baroque .v-gold {
    color: #2d1a05;
    background:
      radial-gradient(circle at 32% 24%, #fff4c9, transparent 26%),
      linear-gradient(145deg, #f4dda0, #b17c2d 62%, #efd28a);
    border-color: #f9e8b8;
    box-shadow:
      0 3px 9px #000,
      0 0 12px rgba(229,192,112,.42),
      inset 0 1px 2px rgba(255,255,255,.75);
  }

  @media (hover: hover) {
    body.vj-theme-baroque .dapp:hover .dapp-icon {
      transform: translateY(-2px);
      filter: brightness(1.08);
      box-shadow:
        0 10px 24px rgba(0,0,0,.7),
        inset 0 1px 1px rgba(255,230,171,.28),
        0 0 0 3px rgba(13,6,11,.62),
        0 0 0 4px rgba(217,182,107,.2),
        0 0 19px rgba(217,182,107,.13);
    }
  }

  /* ---------- Перетаскивание и сетка ---------- */

  body.vj-theme-baroque .dapp-target::after {
    border-color: rgba(241,215,153,.95);
    border-radius: 18px;
    background: rgba(217,182,107,.035);
    box-shadow:
      0 0 0 4px rgba(217,182,107,.12),
      0 0 26px rgba(217,182,107,.4),
      inset 0 0 17px rgba(217,182,107,.08);
  }

  body.vj-theme-baroque .drop-box {
    border-color: rgba(230,198,128,.9);
    background:
      repeating-linear-gradient(
        45deg,
        rgba(217,182,107,.06) 0 5px,
        rgba(64,19,37,.08) 5px 10px
      );
    box-shadow:
      0 0 20px rgba(217,182,107,.18),
      inset 0 0 20px rgba(0,0,0,.2);
  }

  body.vj-theme-baroque .dapp-ghost {
    filter:
      drop-shadow(0 17px 22px rgba(0,0,0,.75))
      drop-shadow(0 0 8px rgba(217,182,107,.18));
  }

  /* ---------- Точки страниц ---------- */

  body.vj-theme-baroque .pg-dot {
    width: 6px;
    height: 6px;
    background: rgba(217,182,107,.28);
    border: 1px solid rgba(217,182,107,.16);
    box-shadow: 0 1px 3px #000;
  }

  body.vj-theme-baroque .pg-dot.on {
    width: 19px;
    border-radius: 6px;
    background: linear-gradient(90deg, #a57837, #f0d699, #b48945);
    border-color: rgba(246,222,163,.55);
    box-shadow:
      0 0 10px rgba(226,190,112,.48),
      0 2px 4px #000,
      inset 0 1px 1px rgba(255,255,255,.4);
  }

  /* ---------- Индикатор кругового листания ---------- */

  body.vj-theme-baroque #wrapArrow {
    background:
      radial-gradient(circle, rgba(70,23,41,.9), rgba(11,6,10,.94));
    border: 1px solid rgba(217,182,107,.35);
    box-shadow:
      0 8px 24px rgba(0,0,0,.55),
      inset 0 0 14px rgba(217,182,107,.05);
  }

  body.vj-theme-baroque .wa-ring {
    background:
      conic-gradient(
        #edcf88 calc(var(--p,0)*1%),
        rgba(217,182,107,.14) 0
      );
  }

  body.vj-theme-baroque .wa-icon {
    color: rgba(232,202,137,.55);
  }

  body.vj-theme-baroque #wrapArrow.done .wa-icon {
    color: #f0d699;
    text-shadow: 0 0 12px rgba(240,214,153,.5);
  }

  /* ---------- Шторка всех приложений ---------- */

  body.vj-theme-baroque #drawer {
    color: #f1e2c2;
    background:
      radial-gradient(
        ellipse at 50% 0%,
        rgba(120,30,59,.22),
        transparent 42%
      ),
      linear-gradient(160deg, #21131d, #100a10 72%);
    border-top: 1px solid rgba(230,198,128,.58);
    border-left: 1px solid rgba(217,182,107,.15);
    border-right: 1px solid rgba(217,182,107,.15);
    border-radius: 24px 24px 0 0;
    box-shadow:
      0 -12px 42px rgba(0,0,0,.72),
      0 -1px 16px rgba(217,182,107,.08),
      inset 0 1px 0 rgba(255,235,181,.07);
  }

  body.vj-theme-baroque #drawer::before {
    content: '';
    position: absolute;
    top: 5px;
    left: 50%;
    z-index: 4;
    width: 44px;
    height: 3px;
    transform: translateX(-50%);
    border-radius: 4px;
    background: linear-gradient(90deg, #79562a, #e2c47e, #79562a);
    box-shadow: 0 1px 4px #000;
    opacity: .65;
    pointer-events: none;
  }

  body.vj-theme-baroque .drawer-title {
    color: #d8bd85;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    text-shadow: 0 2px 4px #000;
  }

  body.vj-theme-baroque #drawerSearchBox,
  body.vj-theme-baroque .drawer-collapse {
    color: #ead8b4;
    background: #291821;
    border: 1px solid rgba(217,182,107,.2);
    box-shadow:
      inset 0 1px 0 rgba(255,255,255,.025),
      0 3px 10px rgba(0,0,0,.18);
  }

  body.vj-theme-baroque #drawerSearchBox:focus-within {
    border-color: rgba(230,198,128,.55);
    box-shadow: 0 0 0 3px rgba(217,182,107,.07);
  }

  body.vj-theme-baroque #drawerSearch {
    color: #f2e3c4;
    caret-color: #dfbd73;
  }

  body.vj-theme-baroque #drawerSearch::placeholder {
    color: #a18b6e;
  }

  body.vj-theme-baroque .drawer-collapse {
    color: #e3c680;
  }

  /* ---------- Настройки ---------- */

  body.vj-theme-baroque #vjSettings {
    color: #f1e2c2;
    background:
      radial-gradient(
        ellipse at 50% 0%,
        rgba(115,27,55,.18),
        transparent 36%
      ),
      repeating-linear-gradient(
        45deg,
        rgba(255,255,255,.006) 0 1px,
        transparent 1px 5px
      ),
      #10090f;
  }

  body.vj-theme-baroque #vjSettingsHead,
  body.vj-theme-baroque .vj-window-head,
  body.vj-theme-baroque #resultsHead {
    position: relative;
    color: #f5e5bd;
    background:
      linear-gradient(
        105deg,
        rgba(255,255,255,.055),
        transparent 26%,
        rgba(217,182,107,.035) 53%,
        transparent 75%
      ),
      linear-gradient(
        135deg,
        #3b1629 0%,
        #1a0e16 48%,
        #120a10 67%,
        #49182f 100%
      );
    border-bottom: 1px solid rgba(226,190,113,.58);
    box-shadow:
      0 5px 22px rgba(0,0,0,.52),
      inset 0 1px 0 rgba(255,234,180,.07),
      inset 0 -1px 0 rgba(0,0,0,.7);
  }

  body.vj-theme-baroque #vjSettingsHead::after,
  body.vj-theme-baroque .vj-window-head::after,
  body.vj-theme-baroque #resultsHead::after {
    content: '';
    position: absolute;
    left: 12%;
    right: 12%;
    bottom: 2px;
    height: 1px;
    pointer-events: none;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(240,210,143,.32),
      transparent
    );
  }

  body.vj-theme-baroque #vjSettingsTitle {
    color: #f0d89f;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 21px;
    font-weight: 500;
    letter-spacing: .45px;
    text-shadow:
      0 1px 0 rgba(255,244,207,.22),
      0 3px 5px #000;
  }

  body.vj-theme-baroque #vjSettingsBack,
  body.vj-theme-baroque #resultsBack,
  body.vj-theme-baroque .vj-wclose {
    color: #f0d698;
    background: rgba(217,182,107,.1);
    border: 1px solid rgba(217,182,107,.28);
    box-shadow:
      inset 0 1px 0 rgba(255,255,255,.04),
      0 2px 7px rgba(0,0,0,.2);
    transition:
      background .18s ease,
      border-color .18s ease,
      transform .15s ease;
  }

  body.vj-theme-baroque #vjSettingsBack:active,
  body.vj-theme-baroque #resultsBack:active,
  body.vj-theme-baroque .vj-wclose:active {
    transform: scale(.91);
    background: rgba(217,182,107,.2);
  }

  body.vj-theme-baroque #vjSettingsSearchBox {
    background:
      linear-gradient(110deg, rgba(255,255,255,.025), transparent),
      #1d121a;
    border: 1px solid rgba(217,182,107,.25);
    box-shadow:
      0 5px 16px rgba(0,0,0,.24),
      inset 0 1px 0 rgba(255,255,255,.025);
  }

  body.vj-theme-baroque #vjSettingsSearchBox:focus-within {
    border-color: rgba(230,198,128,.58);
    box-shadow:
      0 5px 16px rgba(0,0,0,.28),
      0 0 0 3px rgba(217,182,107,.07);
  }

  body.vj-theme-baroque #vjSettingsSearch {
    color: #f3e4c5;
    caret-color: #dfbd73;
  }

  body.vj-theme-baroque #vjSettingsSearch::placeholder {
    color: #9f896b;
  }

  body.vj-theme-baroque .vj-settings-group {
    position: relative;
    overflow: hidden;
    background:
      linear-gradient(
        120deg,
        rgba(255,255,255,.026),
        transparent 30%,
        rgba(217,182,107,.018) 70%,
        transparent
      ),
      linear-gradient(155deg, #21141d, #180e16);
    border: 1px solid rgba(217,182,107,.29);
    border-radius: 16px;
    box-shadow:
      0 10px 28px rgba(0,0,0,.36),
      inset 0 1px 0 rgba(255,235,184,.045),
      inset 0 0 0 3px rgba(6,3,6,.12);
  }

  body.vj-theme-baroque .vj-settings-group::before {
    content: '';
    position: absolute;
    left: 15px;
    right: 15px;
    top: 0;
    height: 1px;
    pointer-events: none;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(241,211,143,.18),
      transparent
    );
  }

  body.vj-theme-baroque .vj-settings-item {
    color: #f1e2c2;
    background: transparent;
    border-bottom-color: rgba(217,182,107,.13);
    transition:
      background .17s ease,
      box-shadow .17s ease;
  }

  body.vj-theme-baroque .vj-settings-item:last-child {
    border-bottom-color: transparent;
  }

  body.vj-theme-baroque .vj-settings-item:active {
    background:
      linear-gradient(
        90deg,
        rgba(217,182,107,.1),
        rgba(111,28,54,.14)
      );
  }

  body.vj-theme-baroque .vj-settings-item-name {
    color: #f0e0be;
    font-weight: 650;
  }

  body.vj-theme-baroque .vj-settings-item-value,
  body.vj-theme-baroque .vj-settings-description,
  body.vj-theme-baroque .vj-settings-empty {
    color: #b8a080;
  }

  body.vj-theme-baroque .vj-settings-description {
    line-height: 1.5;
  }

  body.vj-theme-baroque .vj-settings-arrow {
    color: #cfac64;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 25px;
    text-shadow: 0 2px 4px #000;
  }

  body.vj-theme-baroque .vj-settings-selected {
    background:
      linear-gradient(
        90deg,
        rgba(217,182,107,.16),
        rgba(105,25,51,.18) 68%,
        rgba(217,182,107,.07)
      );
    box-shadow:
      inset 3px 0 0 #d7b46a,
      inset 0 1px 0 rgba(255,255,255,.025);
  }

  body.vj-theme-baroque .vj-settings-selected::after {
    color: #edcf89;
    text-shadow:
      0 1px 2px #000,
      0 0 8px rgba(237,207,137,.2);
  }

  body.vj-theme-baroque .vj-settings-selected .vj-settings-item-name {
    color: #f5dfaa;
  }

  /* ---------- Окна ---------- */

  body.vj-theme-baroque .vj-window {
    color: #f0e0bf;
    background: #180e16;
    border: 1px solid rgba(226,190,113,.48);
    border-radius: 17px;
    box-shadow:
      0 18px 50px rgba(0,0,0,.72),
      0 0 0 3px rgba(10,5,9,.5),
      0 0 24px rgba(217,182,107,.07),
      inset 0 1px 0 rgba(255,255,255,.04);
  }

  body.vj-theme-baroque .vj-window-head {
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 14px;
    font-weight: 600;
    letter-spacing: .25px;
  }

  body.vj-theme-baroque .vj-window-body {
    color: #f0e0bf;
    background:
      radial-gradient(
        ellipse at 50% 0%,
        rgba(111,27,53,.12),
        transparent 45%
      ),
      #180e16;
  }

  body.vj-theme-baroque .vj-winmsg {
    color: #ddc9a5;
    line-height: 1.55;
  }

  body.vj-theme-baroque .vj-winpick button {
    color: #ecdbb8;
    background:
      linear-gradient(110deg, rgba(255,255,255,.025), transparent),
      #281821;
    border: 1px solid rgba(217,182,107,.17);
    box-shadow: 0 3px 10px rgba(0,0,0,.18);
  }

  body.vj-theme-baroque .vj-winpick button:active {
    background: #3a202d;
    border-color: rgba(217,182,107,.4);
  }

  /* ---------- Карточка информации ---------- */

  body.vj-theme-baroque #infoModal {
    background:
      radial-gradient(
        ellipse at center,
        rgba(76,20,42,.2),
        rgba(0,0,0,.82)
      );
    backdrop-filter: blur(5px);
  }

  body.vj-theme-baroque .vj-info-box {
    position: relative;
    color: #f0dfbd;
    background:
      radial-gradient(
        ellipse at 50% 0%,
        rgba(134,35,65,.25),
        transparent 45%
      ),
      linear-gradient(150deg, #281620, #140c13 75%);
    border: 1px solid rgba(229,195,124,.55);
    border-radius: 21px;
    box-shadow:
      0 22px 65px rgba(0,0,0,.78),
      0 0 0 4px rgba(12,6,10,.65),
      0 0 0 5px rgba(217,182,107,.12),
      inset 0 1px 0 rgba(255,238,190,.08);
  }

  body.vj-theme-baroque .vj-info-box::before {
    content: '';
    position: absolute;
    inset: 6px;
    pointer-events: none;
    border: 1px solid rgba(217,182,107,.13);
    border-radius: 15px;
  }

  body.vj-theme-baroque .vj-info-box h3 {
    position: relative;
    color: #efd69b;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 20px;
    font-weight: 500;
    text-shadow: 0 3px 5px #000;
  }

  body.vj-theme-baroque .vj-info-box h3::after {
    content: '';
    display: block;
    width: 76px;
    height: 1px;
    margin: 10px auto 0;
    background: linear-gradient(
      90deg,
      transparent,
      #d9b66b,
      transparent
    );
  }

  body.vj-theme-baroque .vj-info-row {
    color: #d9c5a1;
    border-bottom-color: rgba(217,182,107,.13);
  }

  body.vj-theme-baroque #infoPin {
    color: #2a1908;
    background: linear-gradient(145deg, #e8ca84, #ad7933);
    border: 1px solid rgba(255,232,172,.35);
  }

  body.vj-theme-baroque #infoPin.off {
    color: #c4b294;
    background: linear-gradient(145deg, #453a36, #292221);
    border-color: rgba(196,178,148,.18);
  }

  /* ---------- Результаты поиска ---------- */

  body.vj-theme-baroque #resultsScreen {
    color: #f0dfbd;
    background:
      radial-gradient(
        ellipse at 50% 0%,
        rgba(119,29,57,.2),
        transparent 38%
      ),
      #10090f;
  }

  body.vj-theme-baroque .res-title {
    color: #e5c985;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 18px;
    font-weight: 500;
    letter-spacing: .3px;
  }

  body.vj-theme-baroque .res-card {
    position: relative;
    overflow: hidden;
    color: #f4e4c2;
    background:
      linear-gradient(
        115deg,
        rgba(255,255,255,.045),
        transparent 35%,
        rgba(217,182,107,.03) 65%,
        transparent
      ),
      linear-gradient(135deg, #41172b, #1b0e17 72%);
    border: 1px solid rgba(217,182,107,.32);
    box-shadow:
      0 8px 23px rgba(0,0,0,.4),
      inset 0 1px 0 rgba(255,234,179,.05);
    transition:
      transform .16s ease,
      border-color .2s ease,
      box-shadow .2s ease;
  }

  body.vj-theme-baroque .res-card:active {
    transform: scale(.98);
    border-color: rgba(237,207,137,.65);
    box-shadow:
      0 4px 13px rgba(0,0,0,.45),
      inset 0 0 20px rgba(217,182,107,.05);
  }

  body.vj-theme-baroque .res-badge {
    color: #e9cd8e;
    background: rgba(217,182,107,.1);
    border: 1px solid rgba(217,182,107,.17);
  }

  body.vj-theme-baroque .res-title-in {
    color: #f3dfaf;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 17px;
    font-weight: 600;
  }

  body.vj-theme-baroque .res-desc {
    color: #cbb797;
    opacity: 1;
  }

  /* ---------- Кнопка «Домой» ---------- */

  body.vj-theme-baroque #homeBtn {
    background:
      radial-gradient(
        circle at 35% 22%,
        rgba(217,182,107,.12),
        transparent 40%
      ),
      rgba(19,10,16,.88);
    border: 1px solid rgba(217,182,107,.48);
    border-radius: 16px;
    box-shadow:
      0 5px 17px rgba(0,0,0,.62),
      inset 0 1px 0 rgba(255,235,184,.06),
      0 0 0 2px rgba(8,4,8,.25);
    backdrop-filter: blur(8px);
  }

  body.vj-theme-baroque #homeBtn::after {
    border-color: #e3c47f;
    border-radius: 5px;
    box-shadow:
      0 0 7px rgba(227,196,127,.2),
      inset 0 0 4px rgba(227,196,127,.08);
  }

  body.vj-theme-baroque #homeBtn:active {
    border-color: #efd495;
    background: rgba(70,27,42,.92);
  }

  /* ---------- Недавние приложения ---------- */

  body.vj-theme-baroque #recentsScreen {
    background:
      radial-gradient(
        ellipse at 50% 10%,
        rgba(100,25,50,.35),
        transparent 48%
      ),
      rgba(6,3,6,.88);
    backdrop-filter: blur(10px);
  }

  body.vj-theme-baroque #recentsHead {
    color: #e9cd8e;
    font-family: Georgia, 'Times New Roman', serif;
    font-size: 19px;
    font-weight: 500;
    letter-spacing: .5px;
    text-shadow: 0 3px 7px #000;
  }

  body.vj-theme-baroque .rec-card {
    border: 1px solid rgba(217,182,107,.3);
    box-shadow:
      0 12px 32px rgba(0,0,0,.55),
      inset 0 1px 0 rgba(255,255,255,.035);
  }

  /* ---------- Загрузка вэльянского ИИ ---------- */

  body.vj-theme-baroque #aiLoader {
    color: #f0dfbd;
    background:
      radial-gradient(
        ellipse at 50% 42%,
        rgba(112,27,55,.32),
        transparent 37%
      ),
      radial-gradient(
        circle at 50% 42%,
        rgba(217,182,107,.06),
        transparent 24%
      ),
      repeating-linear-gradient(
        45deg,
        rgba(255,255,255,.006) 0 1px,
        transparent 1px 5px
      ),
      #090509;
  }

  body.vj-theme-baroque #aiLoader .r {
    border-width: 2px;
  }

  body.vj-theme-baroque #aiLoader .r:nth-child(1) {
    border-top-color: #e5c77f;
    border-right-color: rgba(229,199,127,.12);
    filter: drop-shadow(0 0 4px rgba(229,199,127,.35));
  }

  body.vj-theme-baroque #aiLoader .r:nth-child(2) {
    border-bottom-color: #9c3657;
    border-left-color: rgba(156,54,87,.12);
  }

  body.vj-theme-baroque #aiLoader .r:nth-child(3) {
    border-top-color: #f0dfb0;
    border-left-color: rgba(240,223,176,.08);
  }

  body.vj-theme-baroque #aiLoader .core {
    background: radial-gradient(circle at 35% 30%, #fff2c8, #d5ac5c 60%, #76501f);
    box-shadow:
      0 0 17px #d9b66b,
      0 0 40px rgba(148,43,77,.7),
      0 0 70px rgba(217,182,107,.16);
  }

  body.vj-theme-baroque #aiMsg {
    color: #d7c09a;
    font-family: Georgia, 'Times New Roman', serif;
    letter-spacing: 1.5px;
  }

  body.vj-theme-baroque #aiFact {
    color: #e5d3b1;
    background:
      linear-gradient(135deg, rgba(217,182,107,.055), transparent),
      rgba(34,17,26,.7);
    border: 1px solid rgba(217,182,107,.25);
    border-radius: 17px;
    box-shadow:
      0 10px 30px rgba(0,0,0,.3),
      inset 0 1px 0 rgba(255,255,255,.03);
  }

  body.vj-theme-baroque #aiNote {
    color: #8f7d66;
  }

  /* ---------- Карточки выбора тем ---------- */

  body.vj-theme-baroque .vj-theme-section-title {
    color: #c8a968;
    font-family: Georgia, 'Times New Roman', serif;
    font-weight: 600;
    letter-spacing: 1.2px;
  }

  body.vj-theme-baroque .vj-theme-card {
    background:
      linear-gradient(135deg, rgba(255,255,255,.025), transparent),
      #1c1119;
    border-color: rgba(217,182,107,.25);
    box-shadow:
      0 8px 24px rgba(0,0,0,.35),
      inset 0 1px 0 rgba(255,255,255,.025);
  }

  body.vj-theme-baroque .vj-theme-card.selected {
    border-color: #d9b66b;
    box-shadow:
      0 0 0 2px rgba(217,182,107,.7),
      0 9px 28px rgba(0,0,0,.5),
      0 0 22px rgba(217,182,107,.1);
  }

  body.vj-theme-baroque .vj-theme-card-check {
    color: #251607;
    background: linear-gradient(145deg, #f0d99c, #b88942);
  }

  body.vj-theme-baroque .vj-theme-card-name {
    color: #ecd8ae;
    font-family: Georgia, 'Times New Roman', serif;
    font-weight: 600;
  }

  body.vj-theme-baroque .vj-theme-card-description {
    color: #aa9475;
  }

  body.vj-theme-baroque .vj-theme-preview-baroque {
    background:
      radial-gradient(
        ellipse at 50% 30%,
        rgba(150,42,74,.85),
        transparent 57%
      ),
      repeating-linear-gradient(
        45deg,
        rgba(255,255,255,.015) 0 1px,
        transparent 1px 4px
      ),
      linear-gradient(150deg, #180b14, #080508);
    border: 1px solid rgba(230,198,128,.58);
    box-shadow:
      inset 0 0 20px rgba(0,0,0,.55),
      0 0 10px rgba(217,182,107,.08);
  }

  /* ---------- Кнопки и поля редактора тем ---------- */

  body.vj-theme-baroque .vj-theme-button,
  body.vj-theme-baroque .vj-paint-tool {
    color: #e9d6b0;
    background:
      linear-gradient(120deg, rgba(255,255,255,.025), transparent),
      #21141c;
    border-color: rgba(217,182,107,.25);
    box-shadow:
      0 4px 12px rgba(0,0,0,.22),
      inset 0 1px 0 rgba(255,255,255,.025);
  }

  body.vj-theme-baroque .vj-theme-button:active,
  body.vj-theme-baroque .vj-paint-tool:active {
    background: #35202b;
    border-color: rgba(230,198,128,.5);
  }

  body.vj-theme-baroque .vj-theme-button.primary {
    color: #261707;
    background:
      linear-gradient(120deg, rgba(255,255,255,.4), transparent 35%),
      linear-gradient(145deg, #efd99f, #b3813b 70%, #dfbd74);
    border-color: rgba(255,234,179,.42);
    box-shadow:
      0 6px 18px rgba(0,0,0,.4),
      inset 0 1px 1px rgba(255,255,255,.45);
  }

  body.vj-theme-baroque .vj-theme-button.danger {
    color: #efaaaa;
    border-color: rgba(210,92,104,.25);
  }

  body.vj-theme-baroque .vj-theme-name-input {
    color: #f0dfbd;
    background: #1b1018;
    border-color: rgba(217,182,107,.28);
    caret-color: #dfbd73;
  }

  body.vj-theme-baroque .vj-theme-name-input::placeholder {
    color: #9e8768;
  }

  body.vj-theme-baroque .vj-theme-name-input:focus {
    border-color: #d9b66b;
    box-shadow: 0 0 0 3px rgba(217,182,107,.09);
  }

  body.vj-theme-baroque .vj-paint-canvas-frame {
    background: #1c1119;
    border-color: rgba(230,198,128,.42);
    box-shadow:
      0 12px 34px rgba(0,0,0,.5),
      0 0 0 3px rgba(8,4,8,.3),
      inset 0 1px 0 rgba(255,255,255,.035);
  }

  body.vj-theme-baroque .vj-paint-tool.active {
    color: #f0d699;
    background: rgba(217,182,107,.13);
    border-color: #d9b66b;
    box-shadow:
      inset 0 0 0 1px rgba(217,182,107,.25),
      0 0 12px rgba(217,182,107,.08);
  }

  body.vj-theme-baroque .vj-paint-color {
    border-color: #21141c;
    outline-color: rgba(217,182,107,.25);
  }

  body.vj-theme-baroque .vj-paint-color.active {
    outline-color: #e0bd73;
  }

  body.vj-theme-baroque .vj-paint-control,
  body.vj-theme-baroque .vj-paint-check {
    color: #dfcba7;
  }

  body.vj-theme-baroque .vj-paint-control output {
    color: #b49a73;
  }

  body.vj-theme-baroque .vj-paint-control input[type='range'],
  body.vj-theme-baroque .vj-paint-check input {
    accent-color: #d9b66b;
  }

  /* ---------- Полосы прокрутки ---------- */

  body.vj-theme-baroque * {
    scrollbar-width: thin;
    scrollbar-color: #806033 rgba(20,10,16,.45);
  }

  body.vj-theme-baroque *::-webkit-scrollbar {
    width: 7px;
    height: 7px;
  }

  body.vj-theme-baroque *::-webkit-scrollbar-track {
    background: rgba(20,10,16,.45);
    border-radius: 8px;
  }

  body.vj-theme-baroque *::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, #b68c48, #67451f);
    border: 1px solid rgba(238,207,139,.2);
    border-radius: 8px;
    box-shadow: inset 0 1px 1px rgba(255,255,255,.15);
  }

  body.vj-theme-baroque *::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(180deg, #d4ae65, #805927);
  }

  /* ---------- Небольшие экраны ---------- */

  @media (max-width: 380px) {
    body.vj-theme-baroque #phoneTop h1 {
      padding: 0 34px;
      letter-spacing: 3px;
    }

    body.vj-theme-baroque #phoneTop h1::before,
    body.vj-theme-baroque #phoneTop h1::after {
      width: 23px;
    }

    body.vj-theme-baroque::before {
      inset: 5px;
      border-radius: 19px;
    }
  }

  /* Меньше бликов при ограничении анимаций */
  @media (prefers-reduced-motion: reduce) {
    body.vj-theme-baroque .dapp-icon,
    body.vj-theme-baroque #searchBox,
    body.vj-theme-baroque .res-card,
    body.vj-theme-baroque .vj-settings-item {
      transition: none;
    }
  }


  /* ---------- Полночный бархат ---------- */

  body.vj-theme-velvet {
    --vj-accent-a: #7e74d8;
    --vj-accent-b: #372758;
    --vj-settings-bg: #0d0d18;
    --vj-surface: #191827;
    --vj-surface-soft: #27253a;
    --vj-text: #eeecff;
    --vj-text-soft: #aaa5c8;
    --vj-line: rgba(184,176,255,.12);
    --vj-selected: rgba(126,116,216,.2);
    --vj-selected-mark: #bcb4ff;
    --vj-desktop-text: #f0edff;
    --vj-desktop-shadow: 0 2px 7px #000;
    --vj-surface-border: rgba(184,176,255,.12);

    background:
      radial-gradient(circle at 15% 10%, rgba(111,83,184,.38), transparent 38%),
      radial-gradient(circle at 85% 75%, rgba(39,103,143,.2), transparent 42%),
      linear-gradient(155deg, #171329, #090912 72%);
    background-attachment: fixed;
  }

  /* ---------- Изумруд и медь ---------- */

  body.vj-theme-emerald {
    --vj-accent-a: #bd8458;
    --vj-accent-b: #176455;
    --vj-settings-bg: #0d1815;
    --vj-surface: #14241f;
    --vj-surface-soft: #20362e;
    --vj-text: #e9f1e8;
    --vj-text-soft: #a3b8aa;
    --vj-line: rgba(190,139,91,.14);
    --vj-selected: rgba(190,139,91,.14);
    --vj-selected-mark: #d4a276;
    --vj-desktop-text: #edf7ef;
    --vj-desktop-shadow: 0 2px 7px #000;
    --vj-surface-border: rgba(190,139,91,.2);

    background:
      radial-gradient(circle at 75% 15%, rgba(44,130,102,.3), transparent 40%),
      linear-gradient(150deg, #18372d, #08110f 72%);
    background-attachment: fixed;
  }

  /* ---------- Светлый фарфор ---------- */

  body.vj-theme-porcelain {
    --vj-accent-a: #7593b5;
    --vj-accent-b: #486782;
    --vj-settings-bg: #eef2f3;
    --vj-surface: rgba(255,255,255,.94);
    --vj-surface-soft: #e6edf1;
    --vj-text: #273844;
    --vj-text-soft: #72838d;
    --vj-line: #e4eaed;
    --vj-selected: #e4edf3;
    --vj-selected-mark: #52728d;
    --vj-desktop-text: #263d4b;
    --vj-desktop-shadow: 0 1px 2px rgba(255,255,255,.8);
    --vj-surface-border: rgba(80,110,130,.13);

    background:
      radial-gradient(circle at 20% 10%, rgba(255,255,255,.95), transparent 35%),
      linear-gradient(145deg, #e5eef2, #bacdd7 60%, #e8e3dc);
    background-attachment: fixed;
  }

  /* ---------- Северное сияние ---------- */

  body.vj-theme-aurora {
    --vj-accent-a: #37b89f;
    --vj-accent-b: #6653ad;
    --vj-settings-bg: #091615;
    --vj-surface: #112321;
    --vj-surface-soft: #1b322f;
    --vj-text: #e5fff7;
    --vj-text-soft: #9abdb5;
    --vj-line: rgba(85,205,175,.12);
    --vj-selected: rgba(55,184,159,.17);
    --vj-selected-mark: #71e3c8;
    --vj-desktop-text: #eafffa;
    --vj-desktop-shadow: 0 2px 8px #000;
    --vj-surface-border: rgba(85,205,175,.14);

    background:
      radial-gradient(ellipse at 10% 10%, rgba(42,200,157,.25), transparent 42%),
      radial-gradient(ellipse at 90% 20%, rgba(123,72,190,.25), transparent 46%),
      radial-gradient(ellipse at 50% 100%, rgba(32,121,139,.18), transparent 50%),
      #07100f;
    background-attachment: fixed;
  }

  /* ---------- Нарисованная пользователем тема ---------- */

  body.vj-theme-custom {
    --vj-accent-a: #7259a5;
    --vj-accent-b: #3e3267;
    --vj-settings-bg: #f3f1f6;
    --vj-surface: rgba(255,255,255,.96);
    --vj-surface-soft: #ece8f2;
    --vj-text: #26212e;
    --vj-text-soft: #777080;
    --vj-line: #e8e3ed;
    --vj-selected: #e9e2f3;
    --vj-selected-mark: #7259a5;
    --vj-desktop-text: #ffffff;
    --vj-desktop-shadow:
      0 1px 2px #000,
      0 3px 10px rgba(0,0,0,.85);
    --vj-surface-border: rgba(70,50,90,.1);

    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    background-attachment: fixed;
    background-color: #17121f;
  }

  /* ============================================================
     КАРТОЧКИ ТЕМ
     ============================================================ */

  .vj-theme-section-title {
    max-width: 680px;
    margin: 18px auto 8px;
    padding: 0 6px;
    color: var(--vj-text-soft, #73808a);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: .8px;
    text-transform: uppercase;
  }

  .vj-theme-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    max-width: 680px;
    margin: 0 auto 14px;
  }

  .vj-theme-card {
    position: relative;
    min-width: 0;
    padding: 8px;
    border: 1px solid var(--vj-surface-border, #dce3e9);
    border-radius: 18px;
    background: var(--vj-surface, #fff);
    color: var(--vj-text, #1a1a1a);
    box-shadow: var(--vj-surface-shadow, 0 3px 14px rgba(0,0,0,.07));
    font: inherit;
    text-align: left;
    cursor: pointer;
    overflow: hidden;
    transition: transform .16s ease, border-color .2s, box-shadow .2s;
  }

  .vj-theme-card:active {
    transform: scale(.975);
  }

  .vj-theme-card.selected {
    border-color: var(--vj-selected-mark, #2e7d32);
    box-shadow:
      0 0 0 2px var(--vj-selected-mark, #2e7d32),
      var(--vj-surface-shadow, 0 3px 14px rgba(0,0,0,.07));
  }

  .vj-theme-preview {
    position: relative;
    height: 118px;
    border-radius: 12px;
    overflow: hidden;
    background: #ddd;
    box-shadow: inset 0 0 0 1px rgba(0,0,0,.08);
  }

  .vj-theme-preview::before {
    content: '';
    position: absolute;
    left: 12px;
    right: 12px;
    top: 12px;
    height: 17px;
    border-radius: 7px;
    background: var(--preview-header, rgba(255,255,255,.85));
    box-shadow: 0 2px 5px rgba(0,0,0,.12);
  }

  .vj-theme-preview::after {
    content: '';
    position: absolute;
    left: 13px;
    right: 13px;
    bottom: 12px;
    height: 48px;
    border-radius: 10px;
    background:
      radial-gradient(circle at 15% 50%, var(--preview-icon, #fff) 0 8px, transparent 8.5px),
      radial-gradient(circle at 50% 50%, var(--preview-icon, #fff) 0 8px, transparent 8.5px),
      radial-gradient(circle at 85% 50%, var(--preview-icon, #fff) 0 8px, transparent 8.5px),
      var(--preview-panel, rgba(255,255,255,.85));
    box-shadow: 0 3px 9px rgba(0,0,0,.14);
  }

  .vj-theme-preview-base {
    --preview-header: linear-gradient(135deg, #1565c0, #2e7d32);
    --preview-panel: rgba(255,255,255,.92);
    --preview-icon: #3b8c55;
    background: linear-gradient(160deg, #d32f2f, #f57c00 22%, #fff 45%, #2e7d32 70%, #1565c0);
  }

  .vj-theme-preview-baroque {
    --preview-header: linear-gradient(135deg, #3a1628, #160c14);
    --preview-panel: #1c1119;
    --preview-icon: #caaa64;
    background:
      radial-gradient(ellipse at 50% 30%, rgba(139,38,65,.7), transparent 58%),
      repeating-linear-gradient(45deg, rgba(255,255,255,.015) 0 1px, transparent 1px 4px),
      #0c070b;
    border: 1px solid rgba(216,185,109,.48);
  }

  .vj-theme-preview-baroque span {
    position: absolute;
    inset: 5px;
    z-index: 2;
    border: 1px solid rgba(216,185,109,.35);
    border-radius: 8px;
    pointer-events: none;
  }

  .vj-theme-preview-velvet {
    --preview-header: linear-gradient(135deg, #7e74d8, #372758);
    --preview-panel: #191827;
    --preview-icon: #aaa0f0;
    background: radial-gradient(circle at 20% 15%, #483777, transparent 50%), #0d0d18;
  }

  .vj-theme-preview-emerald {
    --preview-header: linear-gradient(135deg, #bd8458, #176455);
    --preview-panel: #14241f;
    --preview-icon: #c39169;
    background: radial-gradient(circle at 75% 15%, #286b56, transparent 50%), #0b1713;
  }

  .vj-theme-preview-porcelain {
    --preview-header: linear-gradient(135deg, #7593b5, #486782);
    --preview-panel: rgba(255,255,255,.94);
    --preview-icon: #7593b5;
    background: linear-gradient(145deg, #f7fbfb, #bacdd7 65%, #e8e3dc);
  }

  .vj-theme-preview-aurora {
    --preview-header: linear-gradient(135deg, #37b89f, #6653ad);
    --preview-panel: #112321;
    --preview-icon: #71e3c8;
    background:
      radial-gradient(circle at 10% 10%, #287862, transparent 50%),
      radial-gradient(circle at 90% 20%, #554078, transparent 55%),
      #07100f;
  }

  .vj-theme-preview-custom {
    background-position: center;
    background-size: cover;
    --preview-header: rgba(40,28,57,.8);
    --preview-panel: rgba(20,15,27,.72);
    --preview-icon: #fff;
  }

  .vj-theme-card-name {
    display: block;
    margin: 9px 4px 1px;
    overflow: hidden;
    font-size: 14px;
    font-weight: 800;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .vj-theme-card-description {
    display: block;
    min-height: 30px;
    margin: 3px 4px 2px;
    color: var(--vj-text-soft, #73808a);
    font-size: 11px;
    line-height: 1.35;
  }

  .vj-theme-card-check {
    position: absolute;
    top: 14px;
    right: 14px;
    z-index: 4;
    display: none;
    width: 25px;
    height: 25px;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    background: var(--vj-selected-mark, #2e7d32);
    color: var(--vj-surface, #fff);
    box-shadow: 0 2px 8px rgba(0,0,0,.35);
    font-size: 15px;
    font-weight: 900;
  }

  .vj-theme-card.selected .vj-theme-card-check {
    display: flex;
  }

  /* ---------- Кнопки редактора и списка своих тем ---------- */

  .vj-theme-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    max-width: 680px;
    margin: 10px auto;
  }

  .vj-theme-button {
    flex: 1;
    min-width: 105px;
    min-height: 43px;
    padding: 10px 13px;
    border: 1px solid var(--vj-surface-border, #dce3e9);
    border-radius: 12px;
    background: var(--vj-surface, #fff);
    color: var(--vj-text, #1a1a1a);
    box-shadow: 0 2px 8px rgba(0,0,0,.06);
    font: inherit;
    font-size: 13px;
    font-weight: 750;
    cursor: pointer;
  }

  .vj-theme-button:active {
    transform: scale(.97);
  }

  .vj-theme-button.primary {
    border-color: transparent;
    background: linear-gradient(135deg, var(--vj-accent-a, #1565c0), var(--vj-accent-b, #2e7d32));
    color: #fff;
  }

  body.vj-theme-baroque .vj-theme-button.primary {
    color: #241508;
  }

  .vj-theme-button.danger {
    color: #c34343;
  }

  body.vj-theme-baroque .vj-theme-button.danger,
  body.vj-theme-velvet .vj-theme-button.danger,
  body.vj-theme-emerald .vj-theme-button.danger,
  body.vj-theme-aurora .vj-theme-button.danger {
    color: #ef9c9c;
  }

  .vj-theme-name-input {
    width: 100%;
    max-width: 680px;
    display: block;
    margin: 10px auto;
    padding: 13px 15px;
    border: 1px solid var(--vj-surface-border, #dce3e9);
    border-radius: 13px;
    outline: none;
    background: var(--vj-surface, #fff);
    color: var(--vj-text, #1a1a1a);
    font: inherit;
    font-size: 15px;
  }

  .vj-theme-name-input:focus {
    border-color: var(--vj-accent-a, #1565c0);
    box-shadow: 0 0 0 3px rgba(100,120,180,.12);
  }

  /* ============================================================
     РЕДАКТОР НАРИСОВАННЫХ ТЕМ
     ============================================================ */

  .vj-paint-shell {
    max-width: 680px;
    margin: 0 auto;
  }

  .vj-paint-canvas-frame {
    position: relative;
    width: min(100%, 390px);
    margin: 8px auto 12px;
    padding: 8px;
    border: 1px solid var(--vj-surface-border, #d7dfe5);
    border-radius: 22px;
    background: var(--vj-surface, #fff);
    box-shadow: 0 8px 26px rgba(0,0,0,.15);
  }

  #vjThemeCanvas {
    display: block;
    width: 100%;
    aspect-ratio: 3 / 4;
    border-radius: 15px;
    background: #17121f;
    cursor: crosshair;
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
  }

  .vj-paint-tools {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 7px;
    margin: 10px 0;
  }

  .vj-paint-tool {
    min-width: 0;
    min-height: 42px;
    padding: 8px 4px;
    border: 1px solid var(--vj-surface-border, #dce3e9);
    border-radius: 12px;
    background: var(--vj-surface, #fff);
    color: var(--vj-text, #1a1a1a);
    font: inherit;
    font-size: 12px;
    font-weight: 750;
    cursor: pointer;
  }

  .vj-paint-tool.active {
    border-color: var(--vj-accent-a, #1565c0);
    background: var(--vj-selected, #e8f3eb);
    color: var(--vj-selected-mark, #2e7d32);
    box-shadow: inset 0 0 0 1px var(--vj-accent-a, #1565c0);
  }

  .vj-paint-palette {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 9px;
    margin: 12px 0;
  }

  .vj-paint-color {
    position: relative;
    width: 32px;
    height: 32px;
    padding: 0;
    border: 3px solid var(--vj-surface, #fff);
    border-radius: 50%;
    outline: 1px solid rgba(0,0,0,.12);
    background: var(--paint-color);
    cursor: pointer;
    box-shadow: 0 2px 6px rgba(0,0,0,.13);
  }

  .vj-paint-color.active {
    outline: 3px solid var(--vj-accent-a, #1565c0);
    transform: scale(1.08);
  }

  .vj-paint-custom-color {
    width: 38px;
    height: 38px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    cursor: pointer;
    overflow: hidden;
  }

  .vj-paint-control {
    display: grid;
    grid-template-columns: 100px 1fr 48px;
    align-items: center;
    gap: 9px;
    margin: 10px 0;
    color: var(--vj-text, #1a1a1a);
    font-size: 13px;
    font-weight: 700;
  }

  .vj-paint-control input[type='range'] {
    width: 100%;
    accent-color: var(--vj-accent-a, #1565c0);
  }

  .vj-paint-control output {
    color: var(--vj-text-soft, #73808a);
    text-align: right;
    font-size: 12px;
  }

  .vj-paint-check {
    display: flex;
    align-items: center;
    gap: 9px;
    margin: 12px 2px;
    color: var(--vj-text, #1a1a1a);
    font-size: 13px;
    font-weight: 700;
  }

  .vj-paint-check input {
    width: 19px;
    height: 19px;
    accent-color: var(--vj-accent-a, #1565c0);
  }

  @media (max-width: 360px) {
    .vj-theme-grid {
      gap: 8px;
    }

    .vj-theme-preview {
      height: 102px;
    }

    .vj-theme-card-description {
      font-size: 10px;
    }
  }
</style>

<script>
(function () {
  'use strict';

  const SETTINGS_KEY = 'veljano_appearance_settings_v1';
  const CUSTOM_KEY = 'veljano_painted_themes_v1';

  const settings = document.getElementById('vjSettings');
  const body = document.getElementById('vjSettingsBody');
  const title = document.getElementById('vjSettingsTitle');
  const back = document.getElementById('vjSettingsBack');
  const search = document.getElementById('vjSettingsSearch');

  if (!settings || !body || !title || !back) return;

  const BUILT_IN_THEMES = [
    {
      id: 'base',
      name: 'Базовая тема',
      description: 'Знакомые цвета Veljano NÜ',
      preview: 'base'
    },
    {
      id: 'baroque',
      name: 'Тёмное барокко',
      description: 'Бордовый бархат и античное золото',
      preview: 'baroque'
    },
    {
      id: 'velvet',
      name: 'Полночный бархат',
      description: 'Глубокий фиолетовый и мягкий свет',
      preview: 'velvet'
    },
    {
      id: 'emerald',
      name: 'Изумруд и медь',
      description: 'Тёмная зелень с тёплыми акцентами',
      preview: 'emerald'
    },
    {
      id: 'porcelain',
      name: 'Светлый фарфор',
      description: 'Воздушная сине-белая гамма',
      preview: 'porcelain'
    },
    {
      id: 'aurora',
      name: 'Северное сияние',
      description: 'Бирюзовые и лиловые переливы',
      preview: 'aurora'
    }
  ];

  const THEME_CLASSES = [
    'vj-themed',
    'vj-theme-baroque',
    'vj-theme-velvet',
    'vj-theme-emerald',
    'vj-theme-porcelain',
    'vj-theme-aurora',
    'vj-theme-custom'
  ];

  let appearance = readJSON(SETTINGS_KEY, { theme: 'base' });
  let customThemes = readJSON(CUSTOM_KEY, []);
  let customPage = null;
  let editingThemeId = null;
  let observerScheduled = false;

  if (!Array.isArray(customThemes)) customThemes = [];

  function readJSON(key, fallback) {
    try {
      const value = JSON.parse(localStorage.getItem(key));
      return value === null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  }

  function saveAppearance() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(appearance));
    } catch (error) {}
  }

  function saveCustomThemes() {
    try {
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(customThemes));
      return true;
    } catch (error) {
      alert(
        'Не удалось сохранить тему: память браузера переполнена. ' +
        'Попробуйте удалить одну из старых нарисованных тем.'
      );
      return false;
    }
  }

  function findTheme(id) {
    if (id && id.indexOf('custom:') === 0) {
      return customThemes.find(function (theme) {
        return 'custom:' + theme.id === id;
      }) || null;
    }

    return BUILT_IN_THEMES.find(function (theme) {
      return theme.id === id;
    }) || BUILT_IN_THEMES[0];
  }

  function themeName() {
    const theme = findTheme(appearance.theme);
    return theme ? theme.name : 'Базовая тема';
  }

  function applyTheme(id) {
    const theme = findTheme(id) || BUILT_IN_THEMES[0];

    THEME_CLASSES.forEach(function (className) {
      document.body.classList.remove(className);
    });

    document.body.style.removeProperty('background-image');
    document.body.style.removeProperty('background-position');
    document.body.style.removeProperty('background-size');
    document.body.style.removeProperty('background-repeat');
    document.body.style.removeProperty('background-attachment');
    document.body.style.removeProperty('background-color');

    appearance.theme = theme.id && id.indexOf('custom:') === 0
      ? 'custom:' + theme.id
      : theme.id;

    if (appearance.theme === 'base') {
      saveAppearance();
      return;
    }

    document.body.classList.add('vj-themed');

    if (appearance.theme.indexOf('custom:') === 0) {
      document.body.classList.add('vj-theme-custom');
      document.body.style.backgroundImage =
        'url(' + JSON.stringify(theme.image) + ')';
      document.body.style.backgroundPosition = 'center';
      document.body.style.backgroundSize = 'cover';
      document.body.style.backgroundRepeat = 'no-repeat';
      document.body.style.backgroundAttachment = 'fixed';
    } else {
      document.body.classList.add('vj-theme-' + appearance.theme);
    }

    saveAppearance();
  }

  function makeGroup() {
    const group = document.createElement('div');
    group.className = 'vj-settings-group';
    body.appendChild(group);
    return group;
  }

  function makeItem(group, name, value, callback, options) {
    options = options || {};

    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'vj-settings-item';

    if (options.selected) {
      item.classList.add('vj-settings-selected');
    }

    const main = document.createElement('span');
    main.className = 'vj-settings-item-main';

    const nameElement = document.createElement('span');
    nameElement.className = 'vj-settings-item-name';
    nameElement.textContent = name;

    main.appendChild(nameElement);

    if (value) {
      const valueElement = document.createElement('span');
      valueElement.className = 'vj-settings-item-value';
      valueElement.textContent = value;
      main.appendChild(valueElement);
    }

    item.appendChild(main);

    if (!options.selected && options.arrow !== false) {
      const arrow = document.createElement('span');
      arrow.className = 'vj-settings-arrow';
      arrow.textContent = '›';
      item.appendChild(arrow);
    }

    item.addEventListener('click', callback);
    group.appendChild(item);
    return item;
  }

  function addDescription(text) {
    const description = document.createElement('div');
    description.className = 'vj-settings-description';
    description.textContent = text;
    body.appendChild(description);
  }

  function addSectionTitle(text) {
    const heading = document.createElement('div');
    heading.className = 'vj-theme-section-title';
    heading.textContent = text;
    body.appendChild(heading);
  }

  function clearCustomPage() {
    body.innerHTML = '';
  }

  function openCustomPage(page, data) {
    customPage = page;
    if (search) {
      search.value = '';
      search.blur();
    }
    renderCustomPage(data);
  }

  function renderCustomPage(data) {
    clearCustomPage();

    if (customPage === 'appearance') {
      renderAppearance();
    } else if (customPage === 'themes') {
      renderThemes();
    } else if (customPage === 'editor') {
      renderEditor(data || {});
    }
  }

  /* ---------- Корень настроек ---------- */

  function injectRootItem() {
    if (
      customPage ||
      title.textContent !== 'Настройки' ||
      (search && search.value.trim()) ||
      document.getElementById('vjAppearanceRootItem')
    ) {
      return;
    }

    let group = body.querySelector('.vj-settings-group');

    if (!group) {
      group = makeGroup();
    }

    const item = makeItem(
      group,
      'Экран и оформление',
      'Темы, фон и собственные рисунки',
      function () {
        openCustomPage('appearance');
      }
    );

    item.id = 'vjAppearanceRootItem';
  }

  function renderAppearance() {
    title.textContent = 'Экран и оформление';

    const group = makeGroup();

    makeItem(
      group,
      'Тема',
      themeName(),
      function () {
        openCustomPage('themes');
      }
    );

    makeItem(
      group,
      'Создать свою тему рисуя',
      'Кисти, свечение, палитра и зеркальная симметрия',
      function () {
        editingThemeId = null;
        openCustomPage('editor', {});
      }
    );

    addDescription(
      'Тема меняет рабочий стол, окна, панель настроек и элементы управления. ' +
      'Нарисованный рисунок становится фоном рабочего стола.'
    );
  }

  /* ---------- Выбор темы ---------- */

  function createThemeCard(theme, selected, custom) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'vj-theme-card' + (selected ? ' selected' : '');

    const preview = document.createElement('span');
    preview.className =
      'vj-theme-preview vj-theme-preview-' + (custom ? 'custom' : theme.preview);

    if (custom) {
      preview.style.backgroundImage =
        'url(' + JSON.stringify(theme.image) + ')';
    } else if (theme.preview === 'baroque') {
      preview.appendChild(document.createElement('span'));
    }

    const check = document.createElement('span');
    check.className = 'vj-theme-card-check';
    check.textContent = '✓';

    const name = document.createElement('span');
    name.className = 'vj-theme-card-name';
    name.textContent = theme.name;

    const description = document.createElement('span');
    description.className = 'vj-theme-card-description';
    description.textContent = custom
      ? 'Нарисованная тема · нажмите, чтобы применить'
      : theme.description;

    card.appendChild(preview);
    card.appendChild(check);
    card.appendChild(name);
    card.appendChild(description);

    card.addEventListener('click', function () {
      applyTheme(custom ? 'custom:' + theme.id : theme.id);
      renderThemes();
    });

    return card;
  }

  function renderThemes() {
    title.textContent = 'Тема';

    addSectionTitle('Готовые темы');

    const builtGrid = document.createElement('div');
    builtGrid.className = 'vj-theme-grid';

    BUILT_IN_THEMES.forEach(function (theme) {
      builtGrid.appendChild(
        createThemeCard(theme, appearance.theme === theme.id, false)
      );
    });

    body.appendChild(builtGrid);

    const actions = document.createElement('div');
    actions.className = 'vj-theme-actions';

    const create = document.createElement('button');
    create.type = 'button';
    create.className = 'vj-theme-button primary';
    create.textContent = 'Нарисовать свою тему';
    create.addEventListener('click', function () {
      editingThemeId = null;
      openCustomPage('editor', {});
    });

    actions.appendChild(create);
    body.appendChild(actions);

    if (customThemes.length) {
      addSectionTitle('Мои нарисованные темы');

      const customGrid = document.createElement('div');
      customGrid.className = 'vj-theme-grid';

      customThemes.forEach(function (theme) {
        customGrid.appendChild(
          createThemeCard(
            theme,
            appearance.theme === 'custom:' + theme.id,
            true
          )
        );
      });

      body.appendChild(customGrid);

      const manageGroup = makeGroup();

      customThemes.forEach(function (theme) {
        makeItem(
          manageGroup,
          theme.name,
          'Изменить рисунок, переименовать или удалить',
          function () {
            editingThemeId = theme.id;
            openCustomPage('editor', { existing: theme });
          }
        );
      });
    }

    addDescription(
      'Выбор сохраняется автоматически. Нарисованные темы хранятся ' +
      'только в этом браузере.'
    );
  }

  /* ============================================================
     РЕДАКТОР
     ============================================================ */

  const CANVAS_WIDTH = 540;
  const CANVAS_HEIGHT = 720;

  const PAINT_COLORS = [
    '#f6e7c1', '#d9b96e', '#a52f52', '#6d1738',
    '#211527', '#09090f', '#7658c8', '#3e8fd0',
    '#39b99a', '#2e704f', '#f5f5f5', '#ef8d58'
  ];

  let canvas = null;
  let context = null;
  let strokes = [];
  let redoStrokes = [];
  let currentStroke = null;
  let baseImage = null;
  let paintColor = '#d9b96e';
  let backgroundColor = '#17121f';
  let brushSize = 18;
  let brushOpacity = 0.9;
  let paintTool = 'brush';
  let symmetry = false;

  function renderEditor(options) {
    const existing = options.existing || null;

    title.textContent = existing ? 'Изменить тему' : 'Рисуем тему';
    strokes = [];
    redoStrokes = [];
    currentStroke = null;
    baseImage = null;
    paintColor = '#d9b96e';
    backgroundColor = '#17121f';
    brushSize = 18;
    brushOpacity = 0.9;
    paintTool = 'brush';
    symmetry = false;

    const shell = document.createElement('div');
    shell.className = 'vj-paint-shell';
    body.appendChild(shell);

    const nameInput = document.createElement('input');
    nameInput.className = 'vj-theme-name-input';
    nameInput.type = 'text';
    nameInput.maxLength = 40;
    nameInput.placeholder = 'Название вашей темы';
    nameInput.value = existing ? existing.name : 'Моя тема';
    shell.appendChild(nameInput);

    const frame = document.createElement('div');
    frame.className = 'vj-paint-canvas-frame';

    canvas = document.createElement('canvas');
    canvas.id = 'vjThemeCanvas';
    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;
    canvas.setAttribute('aria-label', 'Холст для рисования фона');

    frame.appendChild(canvas);
    shell.appendChild(frame);
    context = canvas.getContext('2d');

    const tools = document.createElement('div');
    tools.className = 'vj-paint-tools';

    [
      ['brush', 'Кисть'],
      ['glow', 'Свечение'],
      ['eraser', 'Ластик'],
      ['fill', 'Заливка']
    ].forEach(function (tool) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className =
        'vj-paint-tool' + (paintTool === tool[0] ? ' active' : '');
      button.textContent = tool[1];
      button.dataset.tool = tool[0];

      button.addEventListener('click', function () {
        if (tool[0] === 'fill') {
          backgroundColor = paintColor;
          strokes = [];
          redoStrokes = [];
          baseImage = null;
          redrawCanvas();
          return;
        }

        paintTool = tool[0];
        tools.querySelectorAll('.vj-paint-tool').forEach(function (element) {
          element.classList.toggle(
            'active',
            element.dataset.tool === paintTool
          );
        });
      });

      tools.appendChild(button);
    });

    shell.appendChild(tools);

    const palette = document.createElement('div');
    palette.className = 'vj-paint-palette';

    PAINT_COLORS.forEach(function (color) {
      const colorButton = document.createElement('button');
      colorButton.type = 'button';
      colorButton.className =
        'vj-paint-color' + (color === paintColor ? ' active' : '');
      colorButton.style.setProperty('--paint-color', color);
      colorButton.title = color;
      colorButton.setAttribute('aria-label', 'Цвет ' + color);

      colorButton.addEventListener('click', function () {
        paintColor = color;
        palette.querySelectorAll('.vj-paint-color').forEach(function (element) {
          element.classList.remove('active');
        });
        colorButton.classList.add('active');
      });

      palette.appendChild(colorButton);
    });

    const picker = document.createElement('input');
    picker.type = 'color';
    picker.className = 'vj-paint-custom-color';
    picker.value = paintColor;
    picker.title = 'Выбрать другой цвет';

    picker.addEventListener('input', function () {
      paintColor = picker.value;
      palette.querySelectorAll('.vj-paint-color').forEach(function (element) {
        element.classList.remove('active');
      });
    });

    palette.appendChild(picker);
    shell.appendChild(palette);

    shell.appendChild(makeRangeControl(
      'Размер кисти',
      3,
      80,
      1,
      brushSize,
      'px',
      function (value) {
        brushSize = value;
      }
    ));

    shell.appendChild(makeRangeControl(
      'Непрозрачность',
      10,
      100,
      1,
      Math.round(brushOpacity * 100),
      '%',
      function (value) {
        brushOpacity = value / 100;
      }
    ));

    const symmetryLabel = document.createElement('label');
    symmetryLabel.className = 'vj-paint-check';

    const symmetryInput = document.createElement('input');
    symmetryInput.type = 'checkbox';
    symmetryInput.checked = symmetry;

    const symmetryText = document.createElement('span');
    symmetryText.textContent = 'Зеркальная симметрия — удобно для орнаментов';

    symmetryInput.addEventListener('change', function () {
      symmetry = symmetryInput.checked;
    });

    symmetryLabel.appendChild(symmetryInput);
    symmetryLabel.appendChild(symmetryText);
    shell.appendChild(symmetryLabel);

    const editActions = document.createElement('div');
    editActions.className = 'vj-theme-actions';

    editActions.appendChild(makeEditorButton('Отменить', function () {
      if (!strokes.length) return;
      redoStrokes.push(strokes.pop());
      redrawCanvas();
    }));

    editActions.appendChild(makeEditorButton('Вернуть', function () {
      if (!redoStrokes.length) return;
      strokes.push(redoStrokes.pop());
      redrawCanvas();
    }));

    editActions.appendChild(makeEditorButton('Очистить', function () {
      if (!strokes.length && !baseImage) return;
      if (!confirm('Очистить холст? Фоновый цвет останется.')) return;
      strokes = [];
      redoStrokes = [];
      baseImage = null;
      redrawCanvas();
    }));

    shell.appendChild(editActions);

    const saveActions = document.createElement('div');
    saveActions.className = 'vj-theme-actions';

    const saveButton = document.createElement('button');
    saveButton.type = 'button';
    saveButton.className = 'vj-theme-button primary';
    saveButton.textContent = existing
      ? 'Сохранить изменения'
      : 'Сохранить и применить';

    saveButton.addEventListener('click', function () {
      const name = nameInput.value.trim() || 'Моя тема';
      redrawCanvas();

      const image = canvas.toDataURL('image/jpeg', 0.88);
      const id = existing ? existing.id :
        'painted_' + Date.now() + '_' + Math.floor(Math.random() * 10000);

      const saved = {
        id: id,
        name: name,
        image: image,
        updated: Date.now()
      };

      const oldThemes = customThemes.slice();
      const index = customThemes.findIndex(function (theme) {
        return theme.id === id;
      });

      if (index >= 0) {
        customThemes[index] = saved;
      } else {
        customThemes.unshift(saved);
      }

      if (!saveCustomThemes()) {
        customThemes = oldThemes;
        return;
      }

      editingThemeId = id;
      applyTheme('custom:' + id);
      openCustomPage('themes');
    });

    saveActions.appendChild(saveButton);
    shell.appendChild(saveActions);

    if (existing) {
      const deleteActions = document.createElement('div');
      deleteActions.className = 'vj-theme-actions';

      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.className = 'vj-theme-button danger';
      deleteButton.textContent = 'Удалить эту тему';

      deleteButton.addEventListener('click', function () {
        if (!confirm('Удалить нарисованную тему «' + existing.name + '»?')) {
          return;
        }

        customThemes = customThemes.filter(function (theme) {
          return theme.id !== existing.id;
        });

        saveCustomThemes();

        if (appearance.theme === 'custom:' + existing.id) {
          applyTheme('base');
        }

        editingThemeId = null;
        openCustomPage('themes');
      });

      deleteActions.appendChild(deleteButton);
      shell.appendChild(deleteActions);
    }

    addDescription(
      'Проведите пальцем или мышью по холсту. «Заливка» заменяет фон ' +
      'выбранным цветом. После сохранения рисунок станет обоями рабочего стола.'
    );

    redrawCanvas();
    bindCanvas();

    if (existing) {
      const image = new Image();
      image.onload = function () {
        baseImage = image;
        redrawCanvas();
      };
      image.src = existing.image;
    }
  }

  function makeRangeControl(label, min, max, step, value, unit, onInput) {
    const row = document.createElement('label');
    row.className = 'vj-paint-control';

    const text = document.createElement('span');
    text.textContent = label;

    const input = document.createElement('input');
    input.type = 'range';
    input.min = min;
    input.max = max;
    input.step = step;
    input.value = value;

    const output = document.createElement('output');
    output.textContent = value + ' ' + unit;

    input.addEventListener('input', function () {
      const number = Number(input.value);
      output.textContent = number + ' ' + unit;
      onInput(number);
    });

    row.appendChild(text);
    row.appendChild(input);
    row.appendChild(output);
    return row;
  }

  function makeEditorButton(text, callback) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'vj-theme-button';
    button.textContent = text;
    button.addEventListener('click', callback);
    return button;
  }

  function redrawCanvas() {
    if (!context) return;

    context.save();
    context.globalAlpha = 1;
    context.globalCompositeOperation = 'source-over';
    context.shadowBlur = 0;
    context.fillStyle = backgroundColor;
    context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    if (baseImage) {
      context.drawImage(baseImage, 0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    }

    strokes.forEach(drawStroke);
    if (currentStroke) drawStroke(currentStroke);
    context.restore();
  }

  function drawStroke(stroke) {
    if (!stroke.points.length) return;

    context.save();
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.globalAlpha = stroke.opacity;
    context.strokeStyle = stroke.tool === 'eraser'
      ? backgroundColor
      : stroke.color;
    context.fillStyle = context.strokeStyle;
    context.lineWidth = stroke.size;
    context.globalCompositeOperation = 'source-over';

    if (stroke.tool === 'glow') {
      context.shadowColor = stroke.color;
      context.shadowBlur = stroke.size * 1.4;
    }

    const pointSets = stroke.symmetry
      ? [
          stroke.points,
          stroke.points.map(function (point) {
            return {
              x: CANVAS_WIDTH - point.x,
              y: point.y
            };
          })
        ]
      : [stroke.points];

    pointSets.forEach(function (points) {
      if (points.length === 1) {
        context.beginPath();
        context.arc(
          points[0].x,
          points[0].y,
          stroke.size / 2,
          0,
          Math.PI * 2
        );
        context.fill();
        return;
      }

      context.beginPath();
      context.moveTo(points[0].x, points[0].y);

      for (let index = 1; index < points.length - 1; index++) {
        const current = points[index];
        const next = points[index + 1];
        const middleX = (current.x + next.x) / 2;
        const middleY = (current.y + next.y) / 2;
        context.quadraticCurveTo(
          current.x,
          current.y,
          middleX,
          middleY
        );
      }

      const last = points[points.length - 1];
      context.lineTo(last.x, last.y);
      context.stroke();
    });

    context.restore();
  }

  function canvasPoint(event) {
    const rectangle = canvas.getBoundingClientRect();

    return {
      x: Math.max(
        0,
        Math.min(
          CANVAS_WIDTH,
          (event.clientX - rectangle.left) *
            CANVAS_WIDTH / rectangle.width
        )
      ),
      y: Math.max(
        0,
        Math.min(
          CANVAS_HEIGHT,
          (event.clientY - rectangle.top) *
            CANVAS_HEIGHT / rectangle.height
        )
      )
    };
  }

  function bindCanvas() {
    canvas.addEventListener('pointerdown', function (event) {
      if (event.button !== undefined && event.button !== 0) return;

      event.preventDefault();
      canvas.setPointerCapture(event.pointerId);

      currentStroke = {
        tool: paintTool,
        color: paintColor,
        size: brushSize,
        opacity: brushOpacity,
        symmetry: symmetry,
        points: [canvasPoint(event)]
      };

      redoStrokes = [];
      redrawCanvas();
    });

    canvas.addEventListener('pointermove', function (event) {
      if (!currentStroke) return;
      event.preventDefault();
      currentStroke.points.push(canvasPoint(event));
      redrawCanvas();
    });

    function finishStroke(event) {
      if (!currentStroke) return;

      if (event && event.type === 'pointerup') {
        currentStroke.points.push(canvasPoint(event));
      }

      strokes.push(currentStroke);
      currentStroke = null;
      redrawCanvas();
    }

    canvas.addEventListener('pointerup', finishStroke);
    canvas.addEventListener('pointercancel', finishStroke);
    canvas.addEventListener('contextmenu', function (event) {
      event.preventDefault();
    });
  }

  /* ============================================================
     НАВИГАЦИЯ ПО СОБСТВЕННЫМ СТРАНИЦАМ
     ============================================================ */

  /*
   * Перехватываем «Назад» до обработчика основного кода.
   * Поэтому родная история настроек не закроет нашу страницу раньше времени.
   */
  back.addEventListener('click', function (event) {
    if (!customPage) return;

    event.preventDefault();
    event.stopImmediatePropagation();

    if (customPage === 'editor') {
      openCustomPage('themes');
    } else if (customPage === 'themes') {
      openCustomPage('appearance');
    } else {
      customPage = null;
      editingThemeId = null;
      title.textContent = 'Настройки';
      body.innerHTML = '';
      injectRootItem();
    }
  }, true);

  /*
   * Основной renderSettings() очищает settingsBody.
   * После его работы восстанавливаем нашу страницу или пункт в корне.
   */
  const observer = new MutationObserver(function () {
    if (observerScheduled) return;

    observerScheduled = true;
    requestAnimationFrame(function () {
      observerScheduled = false;

      if (!settings.classList.contains('on')) {
        customPage = null;
        return;
      }

      if (customPage) {
        const expectedCanvas = customPage === 'editor';
        const hasEditor = !!document.getElementById('vjThemeCanvas');
        const hasAppearance = body.querySelector('[data-vj-appearance-page]');

        /*
         * Не перерисовываем редактор при каждом внутреннем изменении:
         * холст и инструменты создаются только при входе на страницу.
         */
        if (expectedCanvas && !hasEditor) {
          renderCustomPage({});
        } else if (!expectedCanvas && !body.children.length) {
          renderCustomPage({});
        }
        return;
      }

      injectRootItem();
    });
  });

  observer.observe(body, { childList: true });

  /*
   * Поиск основного кода тоже очищает список.
   * Добавляем туда свои разделы отдельным блоком.
   */
  if (search) {
    search.addEventListener('input', function () {
      const query = search.value.trim().toLowerCase();

      if (!query) {
        if (customPage) {
          customPage = null;
          body.innerHTML = '';
          title.textContent = 'Настройки';
          injectRootItem();
        }
        return;
      }

      customPage = null;

      const entries = [
        {
          name: 'Экран и оформление',
          keywords: 'экран оформление тема фон обои цвет внешний вид',
          page: 'appearance'
        },
        {
          name: 'Тема',
          keywords:
            'тема базовая тёмное барокко барокко полночный бархат ' +
            'изумруд медь светлый фарфор северное сияние',
          page: 'themes'
        },
        {
          name: 'Создать свою тему рисуя',
          keywords:
            'создать своя тема рисовать рисунок кисть холст обои ' +
            'симметрия свечение ластик палитра',
          page: 'editor'
        }
      ];

      const found = entries.filter(function (entry) {
        return (
          entry.name.toLowerCase().includes(query) ||
          entry.keywords.includes(query)
        );
      });

      if (!found.length) return;

      const group = makeGroup();

      found.forEach(function (entry) {
        makeItem(group, entry.name, '', function () {
          editingThemeId = null;
          openCustomPage(entry.page);
        });
      });
    });
  }

  /* Восстанавливаем сохранённую тему сразу при загрузке. */
  if (!findTheme(appearance.theme)) {
    appearance.theme = 'base';
  }

  applyTheme(appearance.theme || 'base');
  injectRootItem();
})();
</script>
<style>
  /* ============================================================
     БАЗОВАЯ ТЕМА — ОРАНЖЕВЫЙ И ЗЕЛЁНЫЙ
     Стекло, мягкие объёмы, аккуратные акценты и плавные состояния
     ============================================================ */

  body:not(.vj-themed) {
    --base-orange: #f58220;
    --base-orange-light: #ffb554;
    --base-orange-dark: #d9570b;
    --base-green: #27864b;
    --base-green-light: #55b96e;
    --base-green-dark: #125b35;
    --base-cream: #fffaf0;
    --base-ink: #183c2a;
    --base-muted: #708078;
    --base-glass: rgba(255,255,255,.82);
    --base-border: rgba(255,255,255,.58);
    --base-shadow: 0 10px 28px rgba(44,76,45,.14);

    color: #fff;
    background-color: #f7f4e8;
    background-image:
      radial-gradient(
        ellipse at 12% 3%,
        rgba(255,190,91,.68) 0%,
        rgba(255,157,55,.25) 28%,
        transparent 52%
      ),
      radial-gradient(
        ellipse at 94% 12%,
        rgba(244,116,28,.28),
        transparent 37%
      ),
      radial-gradient(
        ellipse at 8% 92%,
        rgba(53,155,86,.3),
        transparent 40%
      ),
      radial-gradient(
        ellipse at 88% 84%,
        rgba(26,118,67,.36),
        transparent 43%
      ),
      linear-gradient(
        158deg,
        #f78d2c 0%,
        #ffc76f 18%,
        #fff9e9 43%,
        #f4f8e9 56%,
        #8aca8f 78%,
        #237c49 100%
      );
    background-attachment: fixed;
  }

  body:not(.vj-themed) ::selection {
    color: #fff;
    background: #31864e;
  }

  /* ---------- Верхняя панель ---------- */

  body:not(.vj-themed) #statusBar {
    position: relative;
    color: #fffdf5;
    background:
      linear-gradient(
        90deg,
        rgba(217,87,11,.28),
        rgba(255,255,255,.08) 50%,
        rgba(18,91,53,.18)
      );
    border-bottom: 1px solid rgba(255,255,255,.2);
    box-shadow:
      0 3px 14px rgba(77,65,24,.08),
      inset 0 -1px 0 rgba(255,255,255,.08);
    text-shadow: 0 1px 4px rgba(67,48,15,.3);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }

  body:not(.vj-themed) .bat-cap {
    background: #fff9e8;
  }

  body:not(.vj-themed) .bat-body {
    border-color: rgba(255,253,240,.94);
    box-shadow:
      0 1px 4px rgba(0,0,0,.12),
      inset 0 0 2px rgba(0,0,0,.12);
  }

  /* ---------- Название ---------- */

  body:not(.vj-themed) #phoneTop {
    padding-top: 7px;
    padding-bottom: 4px;
  }

  body:not(.vj-themed) #phoneTop h1 {
    display: inline-block;
    color: #fff;
    font-size: clamp(1.3rem, 4.8vw, 1.85rem);
    font-weight: 850;
    letter-spacing: 2.6px;
    background: linear-gradient(
      105deg,
      #fff9e8 5%,
      #fff 42%,
      #efffe9 75%,
      #fff4d5
    );
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    filter:
      drop-shadow(0 2px 2px rgba(91,63,16,.2))
      drop-shadow(0 5px 10px rgba(25,85,43,.13));
  }

  /* ---------- Главный поиск ---------- */

  body:not(.vj-themed) #searchBar {
    margin-top: 9px;
    margin-bottom: 10px;
    gap: 8px;
  }

  body:not(.vj-themed) #searchBox {
    min-height: 44px;
    padding-left: 13px;
    background:
      linear-gradient(
        115deg,
        rgba(255,255,255,.98),
        rgba(255,252,241,.88)
      );
    border: 1px solid rgba(255,255,255,.8);
    border-radius: 15px;
    box-shadow:
      0 8px 25px rgba(91,77,35,.17),
      inset 0 1px 0 #fff,
      inset 0 -1px 0 rgba(59,112,61,.05);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    transition:
      border-color .2s ease,
      box-shadow .2s ease,
      transform .2s ease;
  }

  body:not(.vj-themed) #searchBox:focus-within {
    border-color: rgba(245,130,32,.62);
    box-shadow:
      0 10px 30px rgba(91,77,35,.2),
      0 0 0 4px rgba(245,130,32,.11),
      inset 0 1px 0 #fff;
  }

  body:not(.vj-themed) #searchBox .icon {
    color: #df771f;
    font-size: 16px;
    opacity: .9;
  }

  body:not(.vj-themed) #searchInput {
    color: #244431;
    font-size: 15px;
    caret-color: #e8751d;
  }

  body:not(.vj-themed) #searchInput::placeholder {
    color: #899387;
    opacity: 1;
  }

  /* ---------- Круглые кнопки ---------- */

  body:not(.vj-themed) .btn-round {
    width: 42px;
    height: 42px;
    color: #fff;
    background:
      radial-gradient(
        circle at 30% 20%,
        rgba(255,255,255,.35),
        transparent 32%
      ),
      linear-gradient(
        135deg,
        #ffad45 0%,
        #ef791d 37%,
        #579a48 72%,
        #217548 100%
      );
    border: 1px solid rgba(255,255,255,.5);
    box-shadow:
      0 6px 17px rgba(71,86,38,.24),
      inset 0 1px 1px rgba(255,255,255,.42),
      inset 0 -2px 4px rgba(20,82,44,.16);
    text-shadow: 0 1px 3px rgba(34,72,36,.25);
    transition:
      transform .16s ease,
      filter .18s ease,
      box-shadow .18s ease;
  }

  body:not(.vj-themed) .btn-round:active {
    transform: scale(.92);
    filter: saturate(1.08) brightness(.96);
    box-shadow:
      0 3px 9px rgba(71,86,38,.22),
      inset 0 2px 5px rgba(39,79,35,.18);
  }

  /* ---------- Рабочий стол ---------- */

  body:not(.vj-themed) .desktop-page {
    padding-top: 10px;
  }

  body:not(.vj-themed) .dapp-icon {
    position: relative;
    border-radius: 21px;
    color: #fff;
    background:
      radial-gradient(
        circle at 29% 19%,
        rgba(255,255,255,.42),
        transparent 27%
      ),
      linear-gradient(
        145deg,
        #63bd68 0%,
        #359553 45%,
        #1d6f42 100%
      );
    border: 1px solid rgba(255,255,255,.5);
    box-shadow:
      0 8px 18px rgba(28,82,47,.25),
      0 2px 5px rgba(38,73,32,.15),
      inset 0 1px 1px rgba(255,255,255,.4),
      inset 0 -4px 8px rgba(10,75,40,.15),
      0 0 0 3px rgba(255,255,255,.09);
    text-shadow:
      0 1px 2px rgba(12,70,35,.5),
      0 3px 7px rgba(12,70,35,.2);
    transition:
      transform .18s cubic-bezier(.2,.8,.2,1),
      box-shadow .2s ease,
      filter .2s ease;
  }

  body:not(.vj-themed) .dapp:nth-child(4n+2) .dapp-icon:not(.dapp-img),
  body:not(.vj-themed) .dapp:nth-child(4n+3) .dapp-icon:not(.dapp-img) {
    background:
      radial-gradient(
        circle at 29% 19%,
        rgba(255,255,255,.42),
        transparent 27%
      ),
      linear-gradient(
        145deg,
        #ffb54f 0%,
        #f18425 45%,
        #d65a12 100%
      );
    box-shadow:
      0 8px 18px rgba(164,83,20,.22),
      0 2px 5px rgba(111,69,25,.13),
      inset 0 1px 1px rgba(255,255,255,.44),
      inset 0 -4px 8px rgba(139,56,7,.13),
      0 0 0 3px rgba(255,255,255,.09);
  }

  body:not(.vj-themed) .dapp:active .dapp-icon {
    transform: scale(.9) translateY(1px);
    filter: brightness(.96) saturate(1.08);
    box-shadow:
      0 3px 8px rgba(32,78,40,.23),
      inset 0 3px 8px rgba(26,75,37,.16);
  }

  body:not(.vj-themed) .dapp-icon.dapp-img {
    padding: 3px;
    border-radius: 21px;
    background: linear-gradient(
      145deg,
      rgba(255,255,255,.98),
      rgba(255,222,166,.85) 45%,
      rgba(115,183,116,.75)
    );
    border-color: rgba(255,255,255,.82);
  }

  body:not(.vj-themed) .dapp-icon.dapp-img img {
    border-radius: 17px;
  }

  body:not(.vj-themed) .dapp-name {
    width: fit-content;
    max-width: 100%;
    margin: 7px auto 0;
    padding: 3px 7px;
    color: #244c32;
    background: rgba(255,255,255,.55);
    border: 1px solid rgba(255,255,255,.35);
    border-radius: 8px;
    box-shadow: 0 2px 7px rgba(55,80,40,.06);
    font-size: 12px;
    font-weight: 750;
    line-height: 1.25;
    text-shadow: 0 1px 0 rgba(255,255,255,.55);
    backdrop-filter: blur(7px);
    -webkit-backdrop-filter: blur(7px);
  }

  @media (hover: hover) {
    body:not(.vj-themed) .dapp:hover .dapp-icon {
      transform: translateY(-3px) scale(1.025);
      filter: brightness(1.04) saturate(1.06);
      box-shadow:
        0 12px 24px rgba(34,85,42,.28),
        inset 0 1px 1px rgba(255,255,255,.46),
        0 0 0 4px rgba(255,255,255,.13);
    }

    body:not(.vj-themed) .btn-round:hover {
      filter: brightness(1.04) saturate(1.06);
      box-shadow:
        0 8px 21px rgba(71,86,38,.28),
        inset 0 1px 1px rgba(255,255,255,.45);
    }
  }

  /* ---------- Золотая V ---------- */

  body:not(.vj-themed) .v-gold {
    background:
      radial-gradient(
        circle at 30% 22%,
        #fff9ce,
        transparent 32%
      ),
      linear-gradient(145deg, #ffe889, #ffc139 58%, #e69a16);
    border-color: rgba(255,253,218,.96);
    box-shadow:
      0 3px 9px rgba(185,112,15,.4),
      0 0 11px rgba(255,197,55,.34),
      inset 0 1px 2px rgba(255,255,255,.8);
  }

  /* ---------- Перетаскивание ---------- */

  body:not(.vj-themed) .dapp-target::after {
    border-color: rgba(255,255,255,.96);
    border-radius: 20px;
    background: rgba(255,255,255,.06);
    box-shadow:
      0 0 0 4px rgba(255,174,69,.2),
      0 0 25px rgba(73,174,93,.58),
      inset 0 0 16px rgba(255,255,255,.1);
  }

  body:not(.vj-themed) .drop-box {
    border-color: rgba(39,134,75,.85);
    border-radius: 20px;
    background:
      repeating-linear-gradient(
        135deg,
        rgba(255,255,255,.26) 0 7px,
        rgba(255,174,69,.1) 7px 14px
      );
    box-shadow:
      0 0 18px rgba(63,151,79,.2),
      inset 0 0 18px rgba(255,255,255,.16);
  }

  body:not(.vj-themed) .dapp-ghost {
    filter:
      drop-shadow(0 17px 20px rgba(39,70,30,.38))
      drop-shadow(0 0 7px rgba(255,255,255,.25));
  }

  /* ---------- Точки страниц ---------- */

  body:not(.vj-themed) #pageDots {
    bottom: 14px;
    gap: 7px;
  }

  body:not(.vj-themed) .pg-dot {
    width: 7px;
    height: 7px;
    background: rgba(34,103,55,.27);
    border: 1px solid rgba(255,255,255,.42);
    box-shadow: 0 1px 3px rgba(42,75,35,.12);
  }

  body:not(.vj-themed) .pg-dot.on {
    width: 22px;
    border-radius: 7px;
    background: linear-gradient(
      90deg,
      #f28a28,
      #ffb44f 45%,
      #4ca65e
    );
    border-color: rgba(255,255,255,.65);
    box-shadow:
      0 2px 6px rgba(49,95,40,.2),
      0 0 9px rgba(255,255,255,.25),
      inset 0 1px 1px rgba(255,255,255,.42);
  }

  /* ---------- Индикатор кругового листания ---------- */

  body:not(.vj-themed) #wrapArrow {
    background:
      radial-gradient(
        circle at 35% 25%,
        rgba(255,174,69,.24),
        transparent 40%
      ),
      rgba(25,74,42,.68);
    border: 1px solid rgba(255,255,255,.27);
    box-shadow:
      0 8px 25px rgba(38,71,34,.25),
      inset 0 1px 0 rgba(255,255,255,.12);
    backdrop-filter: blur(8px);
    -webkit-backdrop-filter: blur(8px);
  }

  body:not(.vj-themed) .wa-ring {
    background: conic-gradient(
      #ffb14b 0%,
      #f18828 calc(var(--p,0)*.55%),
      #66bb72 calc(var(--p,0)*1%),
      rgba(255,255,255,.17) 0
    );
  }

  body:not(.vj-themed) #wrapArrow.done .wa-icon {
    color: #fffbe9;
    text-shadow: 0 0 10px rgba(255,192,86,.6);
  }

  /* ---------- Окошко всех приложений ---------- */

  body:not(.vj-themed) #drawer {
    color: #23442f;
    background:
      radial-gradient(
        ellipse at 10% 0%,
        rgba(255,181,84,.15),
        transparent 37%
      ),
      radial-gradient(
        ellipse at 95% 10%,
        rgba(73,163,91,.1),
        transparent 35%
      ),
      rgba(255,253,247,.97);
    border: 1px solid rgba(255,255,255,.85);
    border-bottom: none;
    border-radius: 25px 25px 0 0;
    box-shadow:
      0 -14px 42px rgba(38,74,37,.25),
      inset 0 1px 0 #fff;
    backdrop-filter: blur(22px);
    -webkit-backdrop-filter: blur(22px);
  }

  body:not(.vj-themed) .drawer-head::before {
    content: '';
    position: absolute;
    top: 5px;
    left: 50%;
    width: 39px;
    height: 4px;
    transform: translateX(-50%);
    border-radius: 5px;
    background: linear-gradient(90deg, #f1a048, #75af73);
    opacity: .48;
  }

  body:not(.vj-themed) .drawer-title {
    padding-top: 3px;
    color: #66816d;
    font-size: 11px;
    font-weight: 850;
    letter-spacing: 1.5px;
  }

  body:not(.vj-themed) #drawerSearchBox,
  body:not(.vj-themed) .drawer-collapse {
    color: #31513b;
    background: rgba(237,243,231,.9);
    border: 1px solid rgba(69,128,72,.08);
    box-shadow: inset 0 1px 0 rgba(255,255,255,.75);
  }

  body:not(.vj-themed) #drawerSearchBox {
    border-radius: 14px;
    transition:
      border-color .2s,
      box-shadow .2s,
      background .2s;
  }

  body:not(.vj-themed) #drawerSearchBox:focus-within {
    background: #fffdf7;
    border-color: rgba(242,135,40,.42);
    box-shadow: 0 0 0 3px rgba(242,135,40,.08);
  }

  body:not(.vj-themed) #drawerSearch {
    color: #294a35;
    caret-color: #e77b22;
  }

  body:not(.vj-themed) #drawerSearch::placeholder {
    color: #899789;
  }

  body:not(.vj-themed) #drawer .dapp-name {
    color: #35513d;
    background: transparent;
    border-color: transparent;
    box-shadow: none;
    backdrop-filter: none;
  }

  /* ---------- Настройки ---------- */

  body:not(.vj-themed) #vjSettings {
    color: #263f30;
    background:
      radial-gradient(
        ellipse at 0% 0%,
        rgba(255,183,89,.18),
        transparent 32%
      ),
      radial-gradient(
        ellipse at 100% 20%,
        rgba(78,158,89,.1),
        transparent 35%
      ),
      #f5f7f0;
  }

  body:not(.vj-themed) #vjSettingsHead,
  body:not(.vj-themed) .vj-window-head,
  body:not(.vj-themed) #resultsHead {
    color: #fff;
    background:
      linear-gradient(
        110deg,
        rgba(255,255,255,.16),
        transparent 30%,
        rgba(255,255,255,.07) 62%,
        transparent
      ),
      linear-gradient(
        115deg,
        #e9771d 0%,
        #f4a03b 30%,
        #7aa04c 62%,
        #23794a 100%
      );
    border-bottom: 1px solid rgba(255,255,255,.28);
    box-shadow:
      0 5px 18px rgba(58,96,47,.17),
      inset 0 1px 0 rgba(255,255,255,.22);
  }

  body:not(.vj-themed) #vjSettingsTitle {
    font-weight: 800;
    letter-spacing: .1px;
    text-shadow: 0 2px 4px rgba(57,83,30,.2);
  }

  body:not(.vj-themed) #vjSettingsBack,
  body:not(.vj-themed) #resultsBack,
  body:not(.vj-themed) .vj-wclose {
    color: #fff;
    background: rgba(255,255,255,.2);
    border: 1px solid rgba(255,255,255,.25);
    box-shadow: inset 0 1px 0 rgba(255,255,255,.12);
    transition:
      transform .15s ease,
      background .18s ease;
  }

  body:not(.vj-themed) #vjSettingsBack:active,
  body:not(.vj-themed) #resultsBack:active,
  body:not(.vj-themed) .vj-wclose:active {
    transform: scale(.9);
    background: rgba(255,255,255,.3);
  }

  body:not(.vj-themed) #vjSettingsSearchBox {
    background: rgba(255,255,255,.9);
    border: 1px solid rgba(74,123,70,.1);
    border-radius: 14px;
    box-shadow:
      0 5px 16px rgba(62,91,50,.07),
      inset 0 1px 0 #fff;
  }

  body:not(.vj-themed) #vjSettingsSearchBox:focus-within {
    border-color: rgba(238,130,36,.45);
    box-shadow:
      0 5px 16px rgba(62,91,50,.08),
      0 0 0 3px rgba(238,130,36,.08);
  }

  body:not(.vj-themed) #vjSettingsSearch {
    color: #2b4935;
    caret-color: #e77b22;
  }

  body:not(.vj-themed) #vjSettingsSearch::placeholder {
    color: #8b978d;
  }

  body:not(.vj-themed) .vj-settings-group {
    overflow: hidden;
    background: rgba(255,255,255,.88);
    border: 1px solid rgba(255,255,255,.9);
    border-radius: 17px;
    box-shadow:
      0 7px 22px rgba(57,90,50,.08),
      inset 0 1px 0 #fff;
  }

  body:not(.vj-themed) .vj-settings-item {
    color: #2c4534;
    border-bottom-color: #edf0e8;
    transition:
      background .16s ease,
      box-shadow .16s ease;
  }

  body:not(.vj-themed) .vj-settings-item:active {
    background: #fff5e7;
  }

  body:not(.vj-themed) .vj-settings-item-name {
    color: #2c4534;
    font-weight: 700;
  }

  body:not(.vj-themed) .vj-settings-item-value,
  body:not(.vj-themed) .vj-settings-description,
  body:not(.vj-themed) .vj-settings-empty {
    color: #7a897d;
  }

  body:not(.vj-themed) .vj-settings-arrow {
    color: #df8b35;
    font-size: 23px;
  }

  body:not(.vj-themed) .vj-settings-selected {
    background:
      linear-gradient(
        90deg,
        rgba(255,172,73,.15),
        rgba(222,241,214,.64) 65%,
        rgba(232,245,225,.7)
      );
    box-shadow: inset 3px 0 0 #ed8a2b;
  }

  body:not(.vj-themed) .vj-settings-selected::after {
    color: #33854d;
  }

  body:not(.vj-themed) .vj-settings-selected .vj-settings-item-name {
    color: #24673d;
  }

  /* ---------- Окна ---------- */

  body:not(.vj-themed) .vj-window {
    color: #2c4534;
    background: #fffdf8;
    border: 1px solid rgba(255,255,255,.85);
    border-radius: 18px;
    box-shadow:
      0 18px 48px rgba(39,70,38,.3),
      0 0 0 1px rgba(58,115,58,.07),
      inset 0 1px 0 #fff;
  }

  body:not(.vj-themed) .vj-window-body {
    color: #2c4534;
    background: #fffdf8;
  }

  body:not(.vj-themed) .vj-winmsg {
    color: #53675a;
    line-height: 1.5;
  }

  body:not(.vj-themed) .vj-winpick button {
    color: #36523f;
    background:
      linear-gradient(110deg, rgba(255,180,82,.07), transparent),
      #f0f5eb;
    border: 1px solid rgba(69,126,70,.06);
    border-radius: 12px;
    transition:
      background .17s,
      transform .15s;
  }

  body:not(.vj-themed) .vj-winpick button:active {
    transform: scale(.98);
    background: #fff0db;
  }

  /* ---------- Карточка приложения ---------- */

  body:not(.vj-themed) #infoModal {
    background: rgba(24,52,31,.48);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
  }

  body:not(.vj-themed) .vj-info-box {
    color: #2c4534;
    background:
      radial-gradient(
        ellipse at 0% 0%,
        rgba(255,182,83,.16),
        transparent 40%
      ),
      radial-gradient(
        ellipse at 100% 100%,
        rgba(71,153,84,.09),
        transparent 42%
      ),
      #fffdf8;
    border: 1px solid rgba(255,255,255,.95);
    border-radius: 22px;
    box-shadow:
      0 22px 55px rgba(28,60,34,.32),
      inset 0 1px 0 #fff;
  }

  body:not(.vj-themed) .vj-info-box h3 {
    color: #2d6841;
    font-size: 19px;
  }

  body:not(.vj-themed) .vj-info-row {
    border-bottom-color: #ebefe5;
  }

  body:not(.vj-themed) .vj-info-actions button {
    border: 1px solid rgba(255,255,255,.42);
    box-shadow:
      0 5px 13px rgba(52,93,45,.16),
      inset 0 1px 0 rgba(255,255,255,.25);
  }

  body:not(.vj-themed) #infoRun {
    background: linear-gradient(135deg, #4ca960, #237848);
  }

  body:not(.vj-themed) #infoWin,
  body:not(.vj-themed) .vj-settings-function-button {
    background: linear-gradient(120deg, #f39a35, #df721b 42%, #3b9354);
  }

  body:not(.vj-themed) #infoPin {
    background: linear-gradient(135deg, #ffb448, #ed801f);
  }

  body:not(.vj-themed) #infoPin.off {
    background: linear-gradient(135deg, #9ca79c, #758275);
  }

  /* ---------- Результаты поиска ---------- */

  body:not(.vj-themed) #resultsScreen {
    color: #2c4534;
    background:
      radial-gradient(
        ellipse at 0% 0%,
        rgba(255,182,83,.13),
        transparent 32%
      ),
      #f7f8f2;
  }

  body:not(.vj-themed) .res-title {
    color: #42624a;
    font-size: 14px;
    letter-spacing: .15px;
  }

  body:not(.vj-themed) .res-card {
    color: #fff;
    background:
      radial-gradient(
        circle at 92% 10%,
        rgba(255,255,255,.18),
        transparent 30%
      ),
      linear-gradient(
        120deg,
        #ed861f 0%,
        #f3a23e 35%,
        #73a551 65%,
        #27804c 100%
      );
    border: 1px solid rgba(255,255,255,.32);
    border-radius: 17px;
    box-shadow:
      0 8px 21px rgba(59,100,48,.17),
      inset 0 1px 0 rgba(255,255,255,.2);
    transition:
      transform .16s ease,
      box-shadow .18s ease,
      filter .18s ease;
  }

  body:not(.vj-themed) .res-card:active {
    transform: scale(.975);
    filter: brightness(.97);
    box-shadow: 0 4px 12px rgba(59,100,48,.18);
  }

  body:not(.vj-themed) .res-badge {
    color: #fffdf3;
    background: rgba(255,255,255,.2);
    border: 1px solid rgba(255,255,255,.13);
  }

  body:not(.vj-themed) .res-desc {
    color: rgba(255,255,255,.92);
    opacity: 1;
  }

  /* ---------- Кнопка добавления окна ---------- */

  body:not(.vj-themed) #winAddBtn {
    color: #fff;
    background:
      radial-gradient(
        circle at 30% 20%,
        rgba(255,255,255,.3),
        transparent 32%
      ),
      linear-gradient(135deg, #f6a13c, #e5791e 43%, #31894e);
    border: 1px solid rgba(255,255,255,.5);
    box-shadow:
      0 8px 22px rgba(46,89,42,.28),
      inset 0 1px 1px rgba(255,255,255,.35);
  }

  /* ---------- Кнопка «Домой» ---------- */

  body:not(.vj-themed) #homeBtn {
    background:
      linear-gradient(
        135deg,
        rgba(255,173,72,.25),
        rgba(30,111,60,.3)
      ),
      rgba(255,255,255,.2);
    border: 1px solid rgba(255,255,255,.48);
    border-radius: 15px;
    box-shadow:
      0 5px 16px rgba(37,75,36,.2),
      inset 0 1px 0 rgba(255,255,255,.2);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }

  body:not(.vj-themed) #homeBtn::after {
    border-color: rgba(255,255,255,.96);
    box-shadow:
      0 1px 4px rgba(32,79,40,.2),
      inset 0 0 3px rgba(255,255,255,.12);
  }

  body:not(.vj-themed) #homeBtn:active {
    background:
      linear-gradient(
        135deg,
        rgba(242,139,40,.42),
        rgba(39,134,75,.42)
      );
  }

  /* ---------- Недавние приложения ---------- */

  body:not(.vj-themed) #recentsScreen {
    background:
      radial-gradient(
        ellipse at 15% 0%,
        rgba(242,139,40,.25),
        transparent 38%
      ),
      radial-gradient(
        ellipse at 90% 90%,
        rgba(51,143,78,.25),
        transparent 43%
      ),
      rgba(20,46,29,.72);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }

  body:not(.vj-themed) #recentsHead {
    color: #fff9e9;
    letter-spacing: .25px;
    text-shadow: 0 2px 7px rgba(0,0,0,.25);
  }

  body:not(.vj-themed) .rec-card {
    border: 1px solid rgba(255,255,255,.28);
    box-shadow:
      0 12px 30px rgba(18,50,27,.25),
      inset 0 1px 0 rgba(255,255,255,.15);
  }

  /* ---------- Загрузка вэльянского ИИ ---------- */

  body:not(.vj-themed) #aiLoader {
    color: #fff;
    background:
      radial-gradient(
        ellipse at 50% 40%,
        rgba(242,139,40,.17),
        transparent 31%
      ),
      radial-gradient(
        ellipse at 50% 60%,
        rgba(50,151,79,.2),
        transparent 43%
      ),
      linear-gradient(150deg, #172c20, #101b16 60%, #203522);
  }

  body:not(.vj-themed) #aiLoader .r:nth-child(1) {
    border-top-color: #ffac45;
    filter: drop-shadow(0 0 4px rgba(255,172,69,.35));
  }

  body:not(.vj-themed) #aiLoader .r:nth-child(2) {
    border-bottom-color: #61bc72;
  }

  body:not(.vj-themed) #aiLoader .r:nth-child(3) {
    border-top-color: #fff0bd;
  }

  body:not(.vj-themed) #aiLoader .core {
    background: radial-gradient(
      circle at 35% 30%,
      #fffbe9,
      #ffc365 47%,
      #58a965
    );
    box-shadow:
      0 0 20px #f5a33f,
      0 0 42px rgba(74,171,91,.7);
  }

  body:not(.vj-themed) #aiMsg {
    color: rgba(255,249,229,.82);
  }

  body:not(.vj-themed) #aiFact {
    color: #f4f4df;
    background:
      linear-gradient(
        120deg,
        rgba(255,174,69,.08),
        rgba(70,157,86,.08)
      ),
      rgba(255,255,255,.055);
    border: 1px solid rgba(255,238,193,.14);
    border-radius: 17px;
    box-shadow: 0 10px 28px rgba(0,0,0,.13);
  }

  body:not(.vj-themed) #aiNote {
    color: rgba(235,241,218,.48);
  }

  /* ---------- Карточки готовых тем ---------- */

  body:not(.vj-themed) .vj-theme-section-title {
    color: #72866f;
  }

  body:not(.vj-themed) .vj-theme-card {
    color: #2c4534;
    background: rgba(255,255,255,.9);
    border-color: rgba(255,255,255,.95);
    box-shadow:
      0 7px 21px rgba(57,90,50,.09),
      inset 0 1px 0 #fff;
  }

  body:not(.vj-themed) .vj-theme-card.selected {
    border-color: #e98a2d;
    box-shadow:
      0 0 0 2px rgba(233,138,45,.62),
      0 8px 24px rgba(57,90,50,.13);
  }

  body:not(.vj-themed) .vj-theme-card-check {
    color: #fff;
    background: linear-gradient(135deg, #f39b36, #398d50);
  }

  body:not(.vj-themed) .vj-theme-card-description {
    color: #7d8a7f;
  }

  body:not(.vj-themed) .vj-theme-preview-base {
    --preview-header: linear-gradient(120deg, #f39832, #438f50);
    --preview-panel: rgba(255,253,246,.94);
    --preview-icon: #4c9b5b;

    background:
      radial-gradient(
        ellipse at 10% 0%,
        rgba(255,193,101,.7),
        transparent 48%
      ),
      radial-gradient(
        ellipse at 100% 100%,
        rgba(37,128,70,.4),
        transparent 48%
      ),
      linear-gradient(
        155deg,
        #f59332,
        #ffe4a7 32%,
        #fffaf0 52%,
        #8fc98f 78%,
        #3b8b53
      );
  }

  /* ---------- Редактор нарисованных тем ---------- */

  body:not(.vj-themed) .vj-theme-button,
  body:not(.vj-themed) .vj-paint-tool {
    color: #39523f;
    background: rgba(255,255,255,.9);
    border-color: rgba(73,121,68,.13);
    box-shadow: 0 3px 10px rgba(57,90,50,.07);
  }

  body:not(.vj-themed) .vj-theme-button.primary {
    color: #fff;
    background: linear-gradient(120deg, #f3a03a, #e87b21 45%, #348b50);
    border-color: rgba(255,255,255,.4);
  }

  body:not(.vj-themed) .vj-theme-name-input {
    color: #2c4534;
    background: rgba(255,255,255,.9);
    border-color: rgba(73,121,68,.14);
    caret-color: #e77b22;
  }

  body:not(.vj-themed) .vj-theme-name-input:focus {
    border-color: #eb8b30;
    box-shadow: 0 0 0 3px rgba(235,139,48,.1);
  }

  body:not(.vj-themed) .vj-paint-canvas-frame {
    background: #fffdf7;
    border-color: rgba(255,255,255,.95);
    box-shadow:
      0 10px 28px rgba(54,87,47,.14),
      inset 0 1px 0 #fff;
  }

  body:not(.vj-themed) .vj-paint-tool.active {
    color: #2d7746;
    background: #edf5e6;
    border-color: #e9953b;
    box-shadow: inset 0 0 0 1px rgba(233,149,59,.25);
  }

  body:not(.vj-themed) .vj-paint-color.active {
    outline-color: #e98a2d;
  }

  body:not(.vj-themed) .vj-paint-control,
  body:not(.vj-themed) .vj-paint-check {
    color: #49604f;
  }

  body:not(.vj-themed) .vj-paint-control input[type='range'],
  body:not(.vj-themed) .vj-paint-check input {
    accent-color: #4b9959;
  }

  /* ---------- Полосы прокрутки ---------- */

  body:not(.vj-themed) * {
    scrollbar-width: thin;
    scrollbar-color: #8cad7c rgba(255,255,255,.28);
  }

  body:not(.vj-themed) *::-webkit-scrollbar {
    width: 7px;
    height: 7px;
  }

  body:not(.vj-themed) *::-webkit-scrollbar-track {
    background: rgba(255,255,255,.24);
    border-radius: 8px;
  }

  body:not(.vj-themed) *::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, #e8a04b, #6a9f63);
    border: 1px solid rgba(255,255,255,.38);
    border-radius: 8px;
  }

  /* ---------- Доступный фокус ---------- */

  body:not(.vj-themed) button:focus-visible,
  body:not(.vj-themed) input:focus-visible {
    outline: 3px solid rgba(244,143,45,.42);
    outline-offset: 2px;
  }

  /* ---------- Небольшие экраны ---------- */

  @media (max-width: 380px) {
    body:not(.vj-themed) #phoneTop h1 {
      letter-spacing: 2px;
    }

    body:not(.vj-themed) .dapp-name {
      padding: 2px 5px;
      font-size: 11.5px;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    body:not(.vj-themed) .dapp-icon,
    body:not(.vj-themed) .btn-round,
    body:not(.vj-themed) #searchBox,
    body:not(.vj-themed) .res-card,
    body:not(.vj-themed) .vj-settings-item {
      transition: none;
    }
  }
</style>

