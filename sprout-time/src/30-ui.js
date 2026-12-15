    /* ------------------------------------------------------------------
     * Design system: bright paper, mint + sky + lilac, chunky pixel edges.
     * ------------------------------------------------------------------ */
    const GAME_CSS = `
      @keyframes st-fade { from { opacity: 0; } to { opacity: 1; } }
      @keyframes st-pop { 0% { opacity: 0; transform: translateY(10px) scale(.97); } 100% { opacity: 1; transform: none; } }
      @keyframes st-rise { 0% { opacity: 0; transform: translateY(14px); } 100% { opacity: 1; transform: none; } }
      @keyframes st-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
      @keyframes st-blink { 0%, 90%, 100% { transform: scaleY(1); } 94%, 97% { transform: scaleY(.12); } }
      @keyframes st-sway { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(1.4deg); } }
      @keyframes st-sway-l { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-2.4deg); } }
      @keyframes st-sway-r { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(2.6deg); } }
      @keyframes st-hop { 0% { transform: translateY(0) scale(1); } 30% { transform: translateY(-10px) scale(1.03, .97); } 55% { transform: translateY(0) scale(.98, 1.02); } 75% { transform: translateY(-4px); } 100% { transform: translateY(0); } }
      @keyframes st-twinkle { 0%, 100% { opacity: 0; } 45% { opacity: 1; } }
      @keyframes st-float-heart { 0% { opacity: 0; transform: translateY(0) scale(.8); } 25% { opacity: 1; } 100% { opacity: 0; transform: translateY(-46px) scale(1.1); } }
      @keyframes st-toast { 0% { opacity: 0; transform: translate(-50%, 10px); } 100% { opacity: 1; transform: translate(-50%, 0); } }
      @keyframes st-shake { 0%, 100% { transform: translateX(0); } 20%, 60% { transform: translateX(-6px); } 40%, 80% { transform: translateX(6px); } }
      @keyframes st-confetti { 0% { opacity: 0; transform: translateY(-20px) rotate(0); } 20% { opacity: 1; } 100% { opacity: 0; transform: translateY(230px) rotate(220deg); } }
      @keyframes st-pulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(127, 211, 168, .5); } 50% { box-shadow: 0 0 0 7px rgba(127, 211, 168, 0); } }

      .st-frame, .st-frame *, .st-frame *::before, .st-frame *::after { box-sizing: border-box; }
      .st-overlay {
        position: fixed; inset: 0; z-index: 46; display: grid; place-items: center; padding: 14px;
        background: rgba(43, 36, 66, .42); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
        animation: st-fade .18s ease; color: #3E3A57; text-align: left; pointer-events: auto;
        font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", system-ui, -apple-system, sans-serif;
        font-size: 13px; line-height: 1.45;
      }
      .st-frame {
        --ink: #3E3A57; --muted: #8E89A8; --line: #EFEAF8; --paper: #FFFDF7;
        --mint: #7FD3A8; --mint-d: #2E8F6B; --sky: #5EC8EC; --pink: #FF9FC4; --gold: #FFD469; --lilac: #9E82FF;
        position: relative; display: flex; flex-direction: column; overflow: hidden;
        width: min(1120px, 100%); height: min(810px, 100%);
        background: var(--paper); border-radius: 26px;
        box-shadow: 0 40px 100px -32px rgba(34, 26, 60, .55), 0 0 0 1px rgba(255, 255, 255, .5);
        animation: st-rise .24s cubic-bezier(.2, .8, .2, 1);
      }
      .st-frame::before {
        content: ""; position: absolute; left: 0; right: 0; top: 63px; height: 3px; z-index: 6; opacity: .7;
        background: linear-gradient(90deg, #7FD3A8, #5EC8EC, #9E82FF, #FF9FC4, #FFD469);
        pointer-events: none;
      }
      .st-head { display: flex; align-items: center; gap: 10px; flex: none; height: 64px; padding: 0 14px 0 16px; background: #FFFFFF; }
      .st-brand { display: flex; align-items: center; gap: 9px; min-width: 0; }
      .st-logo { display: grid; place-items: center; width: 38px; height: 38px; flex: none; border-radius: 12px; background: linear-gradient(135deg, #E9FBF2, #E4F5FF); border: 2px solid #DFF3E9; }
      .st-brand-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
      .st-brand-title { font-size: 15.5px; font-weight: 900; letter-spacing: .01em; line-height: 1.1; white-space: nowrap; }
      .st-brand-sub { font-size: 8.5px; font-weight: 800; letter-spacing: .16em; color: #A39DBA; white-space: nowrap; }
      .st-nav { display: flex; gap: 3px; margin-left: 8px; overflow-x: auto; scrollbar-width: none; }
      .st-nav::-webkit-scrollbar { display: none; }
      .st-nav-btn { display: inline-flex; align-items: center; gap: 5px; height: 34px; padding: 0 10px; border: 0; border-radius: 10px; background: transparent; color: #7B7597; font: inherit; font-size: 12px; font-weight: 800; white-space: nowrap; cursor: pointer; }
      .st-nav-btn:hover { background: #F6F3FC; color: var(--ink); }
      .st-nav-btn.on { background: #EAFBF2; color: var(--mint-d); box-shadow: inset 0 0 0 1.5px #C7EEDA; }
      .st-nav-btn:focus-visible { outline: 2px solid var(--mint); outline-offset: 1px; }
      .st-head-right { display: flex; align-items: center; gap: 4px; margin-left: auto; flex: none; }
      .st-icon-btn { display: grid; place-items: center; width: 34px; height: 34px; border: 0; border-radius: 10px; background: transparent; color: #8E89A8; cursor: pointer; }
      .st-icon-btn:hover { background: #F6F3FC; color: var(--ink); }
      .st-icon-btn:focus-visible { outline: 2px solid var(--mint); outline-offset: 1px; }
      .st-body { flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; overscroll-behavior: contain; scrollbar-width: thin; }

      .st-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 38px; padding: 0 16px; border: 0; border-radius: 12px; background: #F4F1FB; color: #655A9A; box-shadow: 0 3px 0 #E6DFF6; font: inherit; font-size: 12.5px; font-weight: 800; cursor: pointer; transition: transform .08s ease, box-shadow .08s ease, filter .12s ease; white-space: nowrap; }
      .st-btn:hover { filter: brightness(.985); }
      .st-btn:active { transform: translateY(2px); box-shadow: 0 1px 0 #E6DFF6; }
      .st-btn:focus-visible { outline: 2px solid var(--mint); outline-offset: 2px; }
      .st-btn.primary { background: linear-gradient(180deg, #93E3BB, #6FCDA0); color: #17543B; box-shadow: 0 3px 0 #56B98B; }
      .st-btn.primary:active { box-shadow: 0 1px 0 #56B98B; }
      .st-btn.sky { background: linear-gradient(180deg, #8EDCF7, #5EC8EC); color: #104B60; box-shadow: 0 3px 0 #3FA8CB; }
      .st-btn.sky:active { box-shadow: 0 1px 0 #3FA8CB; }
      .st-btn.gold { background: linear-gradient(180deg, #FFE393, #FFD469); color: #7A5A00; box-shadow: 0 3px 0 #E1B342; }
      .st-btn.gold:active { box-shadow: 0 1px 0 #E1B342; }
      .st-btn.ghost { background: #FFFFFF; box-shadow: 0 3px 0 #F0EBFA; color: #6B6588; border: 2px solid var(--line); }
      .st-btn.danger { background: #FFF1ED; color: #B94B38; box-shadow: 0 3px 0 #F3D8D1; }
      .st-btn.small { height: 31px; padding: 0 11px; font-size: 11.5px; border-radius: 10px; }
      .st-btn.icon { width: 38px; padding: 0; }
      .st-btn.wide { width: 100%; }
      .st-btn:disabled { opacity: .4; cursor: not-allowed; transform: none; box-shadow: none; }
      .st-btn.ghost:disabled { box-shadow: none; }

      .st-card { background: #FFFFFF; border: 2px solid var(--line); border-radius: 18px; padding: 14px; box-shadow: 0 6px 0 rgba(190, 180, 230, .08); }
      .st-card.grow { flex: 1; display: flex; flex-direction: column; min-height: 0; }
      .st-card-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 9px; }
      .st-card-title { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 900; color: var(--ink); }
      .st-card-sub { font-size: 10.5px; font-weight: 700; color: var(--muted); }
      .st-bar { height: 8px; border-radius: 99px; background: #F2EEFA; overflow: hidden; }
      .st-bar > i { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, #7FD3A8, #5EC8EC); transition: width .25s ease; }
      .st-bar.gold > i { background: linear-gradient(90deg, #FFD469, #FFB05C); }

      .st-chip { display: inline-flex; align-items: center; gap: 4px; padding: 4px 9px; border-radius: 999px; background: rgba(255, 255, 255, .88); border: 1.5px solid #E6F1E9; color: #4C7A63; font-size: 10.5px; font-weight: 800; white-space: nowrap; }
      .st-chip.hot { color: #C25E4A; border-color: #FFDCD1; background: #FFF7F2; }
      .st-chip.gold { color: #8A6500; border-color: #F3DEA2; background: #FFF9E4; }
      .st-chip.lilac { color: #6550B8; border-color: #E2D9FB; background: #F6F2FF; }

      .st-home { display: grid; grid-template-columns: 1.15fr .85fr; gap: 16px; padding: 16px; min-height: 100%; align-items: stretch; }
      .st-stage { position: relative; display: flex; flex-direction: column; overflow: hidden; min-height: 556px; border-radius: 22px; border: 2px solid #E2F1E8; background: linear-gradient(180deg, #EAF8FF, #F7FFF9 55%, #EDFBF0); }
      .st-scene { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
      .st-stage-chips { position: absolute; z-index: 4; top: 12px; left: 12px; right: 12px; display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; }
      .st-hero { position: relative; z-index: 2; flex: 1; display: flex; align-items: flex-end; justify-content: center; padding: 20px 0 112px; cursor: pointer; -webkit-tap-highlight-color: transparent; }
      .st-hero .st-svg { width: clamp(168px, 19vw, 236px); height: auto; filter: drop-shadow(0 14px 10px rgba(80, 130, 100, .16)); }
      .st-bubble { position: absolute; z-index: 4; top: 62px; right: 14px; max-width: 176px; padding: 8px 11px; border-radius: 13px 13px 13px 4px; background: #FFFFFF; border: 2px solid #EAF0FA; color: #5B5578; font-size: 11.5px; font-weight: 700; line-height: 1.45; box-shadow: 0 5px 0 rgba(170, 190, 220, .12); }
      .st-bubble::after { content: ""; position: absolute; left: -6px; bottom: 8px; width: 8px; height: 8px; background: #FFFFFF; border-left: 2px solid #EAF0FA; border-bottom: 2px solid #EAF0FA; transform: skewX(28deg); }
      .st-plate { position: absolute; z-index: 4; left: 14px; right: 14px; bottom: 14px; padding: 9px 12px 10px; border-radius: 16px; background: rgba(255, 255, 255, .92); border: 2px solid #E7F4EC; -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); box-shadow: 0 6px 0 rgba(160, 210, 180, .14); }
      .st-plate-row { display: flex; align-items: center; gap: 7px; min-width: 0; }
      .st-plate-name { font-size: 15px; font-weight: 900; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .st-plate-tag { flex: none; padding: 2px 8px; border-radius: 999px; background: #EAFBF2; color: var(--mint-d); font-size: 10px; font-weight: 800; }
      .st-plate-tag.pink { background: #FFF0F7; color: #C2517F; }
      .st-growth { display: flex; align-items: center; gap: 8px; margin-top: 7px; color: #7E8B84; font-size: 10px; font-weight: 700; }
      .st-growth .st-bar { flex: 1; height: 7px; background: #EFF5F0; }
      .st-growth .st-bar > i { background: linear-gradient(90deg, #9BE7C4, #5EC8EC); }
      .st-hearts { position: absolute; z-index: 5; left: 50%; bottom: 150px; width: 0; height: 0; pointer-events: none; }
      .st-heart { position: absolute; left: -22px; bottom: 0; animation: st-float-heart 1.1s ease-out forwards; color: #FF8FB8; }
      .st-hint { position: absolute; z-index: 4; left: 50%; bottom: 108px; transform: translateX(-50%); font-size: 9.5px; font-weight: 800; letter-spacing: .08em; color: #9DB7A8; white-space: nowrap; pointer-events: none; }

      .st-col { display: flex; flex-direction: column; gap: 14px; min-height: 0; }
      .st-stat-row { display: flex; gap: 8px; }
      .st-stat { flex: 1; min-width: 0; padding: 8px 10px; border-radius: 12px; background: #FBFAFE; border: 1.5px solid #F3EFFB; }
      .st-stat b { display: block; font-size: 16px; font-weight: 900; color: var(--ink); line-height: 1.1; }
      .st-stat span { display: block; margin-top: 1px; font-size: 10px; font-weight: 700; color: var(--muted); }
      .st-mini { display: flex; align-items: center; gap: 7px; padding: 4px 0; font-size: 11.5px; color: #5B5578; }
      .st-mini-dot { width: 8px; height: 8px; flex: none; border-radius: 2px; background: #EAE5F5; }
      .st-mini-dot.on { background: var(--mint); box-shadow: 0 0 0 2px #E7F9F0; }
      .st-mini-time { margin-left: auto; font-size: 10px; color: #A39DBA; font-weight: 700; font-variant-numeric: tabular-nums; }
      .st-set-line { display: flex; align-items: center; gap: 7px; padding: 3px 0; font-size: 11px; font-weight: 700; color: #6B6588; }
      .st-set-dot { width: 9px; height: 9px; border-radius: 3px; flex: none; }
      .st-set-line .st-bar { flex: 1; height: 6px; }
      .st-set-line b { margin-left: auto; font-size: 10px; color: #A39DBA; font-weight: 800; font-variant-numeric: tabular-nums; }
      .st-actions { display: flex; gap: 8px; margin-top: auto; padding-top: 10px; }
      .st-actions .st-btn { flex: 1; }
      .st-link { display: inline-flex; align-items: center; gap: 4px; border: 0; background: transparent; color: #9A93B5; font: inherit; font-size: 10.5px; font-weight: 800; cursor: pointer; padding: 4px 2px; }
      .st-link:hover { color: #655A9A; }
      .st-link:focus-visible { outline: 2px solid var(--mint); outline-offset: 1px; border-radius: 6px; }

      .st-tasks { display: grid; grid-template-columns: 1.38fr .62fr; gap: 16px; padding: 16px; align-items: start; }
      .st-page-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
      .st-page-title { font-size: 19px; font-weight: 900; letter-spacing: .01em; line-height: 1.15; }
      .st-page-sub { margin-top: 3px; font-size: 11px; font-weight: 600; color: var(--muted); }
      .st-date-tag { flex: none; padding: 5px 10px; border-radius: 10px; background: #F4F1FB; color: #655A9A; font-size: 10.5px; font-weight: 800; }
      .st-progress-line { display: flex; align-items: center; gap: 9px; margin: 10px 0 2px; }
      .st-progress-line .st-bar { flex: 1; }
      .st-progress-line b { font-size: 11px; color: #6B6588; font-weight: 800; font-variant-numeric: tabular-nums; white-space: nowrap; }
      .st-task-list { display: flex; flex-direction: column; gap: 9px; margin-top: 12px; }
      .st-task { display: grid; grid-template-columns: 32px 1fr; gap: 10px; padding: 10px 11px; border-radius: 14px; border: 2px solid #F1ECFA; background: #FFFFFF; transition: border-color .14s ease, opacity .14s ease; }
      .st-task.running { border-color: #BFE8F8; background: #FAFDFF; }
      .st-task.done { border-color: #DDF3E7; background: #F8FEFB; }
      .st-task.late { border-color: #FCE1DA; background: #FFFBF9; }
      .st-task.invalid { border-color: #F7D9D4; }
      .st-task-index { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 10px; background: #F5F2FC; color: #8B84A7; font-size: 12px; font-weight: 900; }
      .st-task-index.on { background: #E7F9F0; color: var(--mint-d); }
      .st-task-index.late { background: #FFF0EB; color: #C25E4A; }
      .st-task-main { min-width: 0; }
      .st-task-top { display: flex; align-items: center; gap: 8px; }
      .st-task-title-input { flex: 1; min-width: 0; height: 25px; padding: 0; border: 0; background: transparent; color: var(--ink); font: inherit; font-size: 13px; font-weight: 800; outline: none; border-bottom: 1.5px dashed transparent; }
      .st-task-title-text { flex: 1; min-width: 0; font-size: 13px; font-weight: 800; color: var(--ink); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .st-task-title-input:hover { border-bottom-color: #E5DFF2; }
      .st-task-title-input:focus { border-bottom-color: var(--mint); }
      .st-task-title-input:disabled { color: #6B6588; }
      .st-status { flex: none; padding: 2.5px 8px; border-radius: 999px; font-size: 9.5px; font-weight: 800; white-space: nowrap; }
      .st-status.todo { background: #F3F0FB; color: #8B84A7; }
      .st-status.run { background: #EAF7FF; color: #2C7FA6; }
      .st-status.done { background: #E7F9F0; color: var(--mint-d); }
      .st-status.late { background: #FFF0EB; color: #C25E4A; }
      .st-status.early { background: #F1F0FF; color: #6550B8; }
      .st-task-meta { display: flex; align-items: center; gap: 5px; margin-top: 7px; flex-wrap: wrap; }
      .st-time { width: 74px; height: 28px; padding: 0 4px; border-radius: 8px; border: 1.5px solid #EAE4F5; background: #FBFAFE; color: #5B5578; font: inherit; font-size: 11px; font-weight: 700; outline: none; font-variant-numeric: tabular-nums; }
      .st-time:focus { border-color: #8FE0B6; box-shadow: 0 0 0 3px #E9F9F0; }
      .st-time:disabled { opacity: .55; }
      .st-time-sep { color: #B6AFCA; font-size: 10px; font-weight: 800; }
      .st-time-static { display: inline-flex; align-items: center; height: 28px; padding: 0 8px; border-radius: 8px; border: 1.5px solid #EAE4F5; background: #FBFAFE; color: #5B5578; font-size: 11px; font-weight: 800; font-variant-numeric: tabular-nums; }
      .st-task-note { margin-left: auto; font-size: 9.5px; font-weight: 700; color: #A39DBA; }
      .st-task-note.warn { color: #C25E4A; }
      .st-task-actions { display: flex; align-items: center; gap: 5px; margin-top: 8px; }
      .st-task-actions .st-btn { height: 30px; font-size: 11px; padding: 0 12px; border-radius: 9px; }
      .st-remove { margin-left: auto; display: grid; place-items: center; width: 26px; height: 26px; border: 0; border-radius: 8px; background: transparent; color: #B6AFCA; cursor: pointer; }
      .st-remove:hover { background: #FFF1ED; color: #C25E4A; }
      .st-task-add { margin-top: 10px; width: 100%; height: 38px; border: 2px dashed #E3DCF1; border-radius: 13px; background: transparent; color: #8B84A7; font: inherit; font-size: 11.5px; font-weight: 800; cursor: pointer; }
      .st-task-add:hover { border-color: #BFE8D3; color: var(--mint-d); background: #F8FEFB; }
      .st-empty { padding: 22px 12px; text-align: center; color: #A39DBA; font-size: 11.5px; font-weight: 600; line-height: 1.6; }
      .st-note { display: flex; gap: 7px; align-items: flex-start; padding: 9px 10px; border-radius: 11px; background: #FFF8E8; color: #8A6A1E; font-size: 10.5px; font-weight: 700; line-height: 1.5; }
      .st-note.green { background: #F2FCF6; color: #2E8F6B; }
      .st-note.red { background: #FFF6F2; color: #B4573F; }
      .st-set-option { display: flex; align-items: center; gap: 8px; width: 100%; padding: 7px 8px; margin-top: 5px; border: 2px solid #F3EFFB; border-radius: 11px; background: #FFFFFF; color: #5B5578; font: inherit; font-size: 11px; font-weight: 700; cursor: pointer; text-align: left; }
      .st-set-option:hover { border-color: #D8F0E2; }
      .st-set-option.on { border-color: var(--mint); background: #F5FEF9; }
      .st-radio { width: 14px; height: 14px; flex: none; border-radius: 50%; border: 2px solid #D7D0E6; background: #FFFFFF; }
      .st-set-option.on .st-radio { border-color: var(--mint-d); background: radial-gradient(circle at center, var(--mint-d) 0 3.5px, #FFFFFF 4px); }
      .st-set-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .st-set-option b { flex: none; font-size: 9.5px; font-weight: 800; color: #A39DBA; font-variant-numeric: tabular-nums; }
      .st-gift-hint { margin-top: 9px; padding: 10px; border-radius: 12px; background: linear-gradient(135deg, #F2FFF9, #EDF9FF); border: 1.5px dashed #C9EBD9; font-size: 10.5px; font-weight: 700; color: #4F7C69; line-height: 1.55; }
      .st-gift-hint b { color: var(--mint-d); }

      .st-dress { display: grid; grid-template-columns: 142px minmax(0, 1fr) 286px; gap: 14px; padding: 16px; align-items: start; }
      .st-slot-list { display: flex; flex-direction: column; gap: 3px; }
      .st-slot-btn { display: flex; align-items: center; gap: 7px; width: 100%; height: 38px; padding: 0 9px; border: 2px solid transparent; border-radius: 11px; background: transparent; color: #7B7597; font: inherit; font-size: 11.5px; font-weight: 800; cursor: pointer; text-align: left; }
      .st-slot-btn:hover { background: #F8F5FE; }
      .st-slot-btn.on { background: #EAFBF2; border-color: #C7EEDA; color: var(--mint-d); }
      .st-slot-count { margin-left: auto; font-size: 9.5px; font-weight: 800; color: #B0AAC4; font-variant-numeric: tabular-nums; }
      .st-slot-btn.on .st-slot-count { color: #5DAE8A; }
      .st-item-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 9px; }
      .st-item { position: relative; display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 8px 5px 7px; border: 2px solid #F1ECFA; border-radius: 14px; background: #FFFFFF; cursor: pointer; transition: transform .1s ease, border-color .12s ease, box-shadow .12s ease; }
      .st-item:hover { transform: translateY(-2px); border-color: #CFEEDD; }
      .st-item.on { border-color: var(--mint); box-shadow: 0 0 0 3px #E9F9F0; }
      .st-item.locked { cursor: default; background: #FBFAFE; }
      .st-item.locked:hover { transform: none; border-color: #F1ECFA; }
      .st-item .st-svg { width: 56px; height: auto; }
      .st-item.locked .st-svg { filter: brightness(0) opacity(.16); }
      .st-item-name { max-width: 100%; font-size: 10px; font-weight: 700; color: #6B6588; text-align: center; line-height: 1.25; }
      .st-item.locked .st-item-name { color: #B0AAC4; }
      .st-item-badge { position: absolute; top: 5px; right: 5px; padding: 1.5px 5px; border-radius: 6px; background: #EAFBF2; color: var(--mint-d); font-size: 8.5px; font-weight: 900; }
      .st-item-badge.lock { background: #F2EEFA; color: #A39DBA; }
      .st-lock-overlay { position: absolute; top: 34px; left: 50%; transform: translateX(-50%); display: grid; place-items: center; width: 22px; height: 22px; border-radius: 7px; background: rgba(251, 250, 254, .82); color: #A39DBA; }
      .st-preview-card { position: sticky; top: 0; }
      .st-preview-stage { position: relative; display: flex; align-items: flex-end; justify-content: center; overflow: hidden; padding: 16px 8px 10px; border-radius: 16px; border: 2px solid #E7F4EC; background: linear-gradient(180deg, #F0FBFF, #F4FFF6); }
      .st-preview-stage .st-svg { width: 178px; height: auto; filter: drop-shadow(0 10px 8px rgba(80, 130, 100, .14)); }
      .st-draft-tag { position: absolute; top: 9px; left: 9px; padding: 3px 8px; border-radius: 999px; background: #FFF4DA; color: #946B00; font-size: 9px; font-weight: 900; }
      .st-draft-tag.saved { background: #EAFBF2; color: var(--mint-d); }
      .st-preview-name { margin-top: 9px; text-align: center; font-size: 11px; font-weight: 800; color: #8B84A7; }
      .st-preview-actions { display: flex; gap: 7px; margin-top: 9px; }
      .st-preview-actions .st-btn { flex: 1; }
      .st-set-mini { display: flex; flex-direction: column; gap: 7px; margin-top: 12px; }
      .st-set-mini-row { display: flex; align-items: center; gap: 6px; font-size: 9.5px; font-weight: 700; color: #7B7597; }
      .st-set-mini-row .st-bar { flex: 1; height: 5px; }
      .st-set-mini-row b { flex: none; font-size: 9px; color: #A39DBA; font-variant-numeric: tabular-nums; }

      .st-awards { display: flex; flex-direction: column; gap: 14px; padding: 16px; }
      .st-awards-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
      .st-tabs { display: inline-flex; gap: 3px; padding: 3px; border-radius: 12px; background: #F4F1FB; }
      .st-tab { height: 30px; padding: 0 13px; border: 0; border-radius: 9px; background: transparent; color: #8B84A7; font: inherit; font-size: 11.5px; font-weight: 800; cursor: pointer; }
      .st-tab.on { background: #FFFFFF; color: var(--ink); box-shadow: 0 2px 0 #E7E1F5; }
      .st-tab:focus-visible { outline: 2px solid var(--mint); outline-offset: 1px; }
      .st-medal-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(188px, 1fr)); gap: 10px; }
      .st-medal { display: flex; align-items: center; gap: 10px; padding: 10px 11px; border: 2px solid #F1ECFA; border-radius: 15px; background: #FFFFFF; }
      .st-medal.locked { filter: grayscale(1); opacity: .5; }
      .st-medal-art { width: 52px; height: 52px; flex: none; }
      .st-medal-img { width: 52px; height: 52px; flex: none; object-fit: cover; border-radius: 12px; border: 2px solid #F4DEA6; }
      .st-medal-info { min-width: 0; }
      .st-medal-name { font-size: 11.5px; font-weight: 900; color: var(--ink); line-height: 1.25; }
      .st-medal-date { margin-top: 3px; font-size: 9px; font-weight: 700; color: #A39DBA; }
      .st-medal-progress { margin-top: 4px; display: flex; align-items: center; gap: 5px; }
      .st-medal-progress .st-bar { flex: 1; height: 5px; }
      .st-medal-progress b { font-size: 9px; color: #A39DBA; font-weight: 800; }
      .st-section-title { display: flex; align-items: center; gap: 7px; margin: 4px 0 8px; font-size: 12px; font-weight: 900; color: #6B6588; }
      .st-voucher-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 11px; }
      .st-voucher { position: relative; padding: 13px 15px 11px; border: 2px solid #CBEEDD; border-radius: 18px; background: linear-gradient(135deg, #ECFFF6, #E2F6FF); overflow: hidden; }
      .st-voucher.gold { border-color: #F0D28C; background: linear-gradient(135deg, #FFF7DC, #FFEDBB); }
      .st-voucher.used { filter: grayscale(1); opacity: .62; }
      .st-voucher-head { display: flex; align-items: center; gap: 11px; }
      .st-amount { display: grid; place-items: center; width: 52px; height: 52px; flex: none; border-radius: 14px; background: rgba(255, 255, 255, .9); color: #2E8F6B; font-size: 17px; font-weight: 900; letter-spacing: -.02em; box-shadow: 0 3px 0 rgba(80, 150, 120, .12); }
      .st-voucher.gold .st-amount { color: #B58200; box-shadow: 0 3px 0 rgba(180, 140, 40, .18); }
      .st-voucher-info { min-width: 0; flex: 1; }
      .st-voucher-title { display: flex; align-items: center; gap: 5px; font-size: 12.5px; font-weight: 900; color: var(--ink); }
      .st-voucher-sub { margin-top: 2px; font-size: 10px; font-weight: 700; color: #6F8A7C; }
      .st-voucher.gold .st-voucher-sub { color: #8A6C2A; }
      .st-voucher-amount { flex: none; font-size: 9.5px; font-weight: 800; color: #8A9C93; }
      .st-voucher.used .st-voucher-amount { color: #9A93B5; }
      .st-dash { position: relative; display: flex; align-items: center; justify-content: center; height: 34px; margin-top: 10px; border: 2px dashed #B9DFC9; border-radius: 11px; background: rgba(255, 255, 255, .68); overflow: hidden; touch-action: none; user-select: none; -webkit-user-select: none; }
      .st-voucher.gold .st-dash { border-color: #E8C878; }
      .st-voucher.used .st-dash { border-color: #D9D4E6; background: #F8F6FC; }
      .st-dash-fill { position: absolute; inset: 0 auto 0 0; background: linear-gradient(90deg, #C8F4DC, #9BE7C4); }
      .st-voucher.gold .st-dash-fill { background: linear-gradient(90deg, #FFE9AB, #FFD469); }
      .st-dash-label { position: relative; z-index: 1; font-size: 9.5px; font-weight: 900; letter-spacing: .06em; color: #77947F; }
      .st-voucher.gold .st-dash-label { color: #9A7A22; }
      .st-knob { position: absolute; top: 2px; z-index: 2; display: grid; place-items: center; width: 44px; height: 26px; border-radius: 8px; border: 1.5px solid #D5EEDF; background: #FFFFFF; color: #2E8F6B; cursor: grab; box-shadow: 0 2px 0 #DDEFE6; touch-action: none; }
      .st-knob:active { cursor: grabbing; }
      .st-knob:focus-visible { outline: 2px solid var(--mint); outline-offset: 2px; }
      .st-voucher.gold .st-knob { border-color: #EAD49A; color: #A47B11; box-shadow: 0 2px 0 #F0E0B2; }
      .st-used-stamp { position: absolute; right: 12px; top: 44px; z-index: 3; transform: rotate(-8deg); padding: 3px 9px; border: 2px solid #9A93B5; border-radius: 8px; color: #7B7597; font-size: 10px; font-weight: 900; letter-spacing: .08em; background: rgba(255, 255, 255, .7); }
      .st-voucher-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 6px; font-size: 9px; font-weight: 700; color: #8A9C93; }
      .st-voucher.gold .st-voucher-meta { color: #9A7A22; }
      .st-voucher.used .st-voucher-meta { color: #9A93B5; }
      .st-filter { display: flex; gap: 5px; flex-wrap: wrap; }
      .st-filter button { height: 28px; padding: 0 10px; border: 1.5px solid #EDE8F8; border-radius: 999px; background: #FFFFFF; color: #8B84A7; font: inherit; font-size: 10.5px; font-weight: 800; cursor: pointer; }
      .st-filter button.on { border-color: #BFE8D3; background: #EAFBF2; color: var(--mint-d); }
      .st-filter button:focus-visible { outline: 2px solid var(--mint); outline-offset: 1px; }

      .st-parent { display: grid; grid-template-columns: 1.05fr .95fr; gap: 16px; padding: 16px; align-items: start; }
      .st-upload { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; min-height: 168px; padding: 14px; border: 2px dashed #D9EEDF; border-radius: 16px; background: #FAFFFC; color: #7E9C8C; font-size: 11px; font-weight: 700; cursor: pointer; text-align: center; transition: border-color .14s ease, background .14s ease; }
      .st-upload:hover { border-color: #A9E3C2; background: #F3FFF8; }
      .st-upload:focus-within { outline: 2px solid var(--mint); outline-offset: 2px; }
      .st-upload img { width: 100%; max-height: 230px; object-fit: contain; border-radius: 12px; background: #FFFFFF; }
      .st-upload input { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
      .st-field { margin-top: 10px; }
      .st-field-label { display: block; margin-bottom: 4px; font-size: 10.5px; font-weight: 800; color: #7B7597; }
      .st-input { width: 100%; height: 38px; padding: 0 11px; border: 2px solid #EAE4F5; border-radius: 11px; background: #FFFFFF; color: var(--ink); font: inherit; font-size: 12.5px; font-weight: 700; outline: none; }
      .st-input::placeholder { color: #B7B1C8; font-weight: 600; }
      .st-input:focus { border-color: #8FE0B6; box-shadow: 0 0 0 3px #E9F9F0; }
      .st-input.pin { letter-spacing: .4em; text-align: center; font-size: 17px; }
      .st-error { margin-top: 7px; padding: 7px 9px; border-radius: 9px; background: #FFF1ED; color: #B4573F; font-size: 10.5px; font-weight: 700; }
      .st-custom-list { display: flex; flex-direction: column; gap: 8px; margin-top: 4px; }
      .st-custom { display: flex; align-items: center; gap: 9px; padding: 7px 8px; border: 1.5px solid #F1ECFA; border-radius: 12px; background: #FFFFFF; }
      .st-custom img { width: 42px; height: 42px; flex: none; object-fit: cover; border-radius: 9px; border: 1.5px solid #F4DEA6; }
      .st-custom-info { min-width: 0; flex: 1; }
      .st-custom-name { font-size: 11px; font-weight: 900; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .st-custom-date { margin-top: 1px; font-size: 9px; color: #A39DBA; font-weight: 700; }
      .st-custom .st-icon-btn { width: 28px; height: 28px; }
      .st-pin-status { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 9px 10px; border-radius: 11px; background: #FBFAFE; border: 1.5px solid #F3EFFB; font-size: 11px; font-weight: 800; color: #6B6588; }
      .st-pin-status b { color: var(--mint-d); font-size: 10px; padding: 2px 7px; border-radius: 999px; background: #EAFBF2; }
      .st-pin-status b.off { color: #B4573F; background: #FFF1ED; }
      .st-security-note { margin-top: 8px; font-size: 10px; line-height: 1.5; color: #A39DBA; font-weight: 600; }
      .st-parent-lock { display: flex; align-items: center; gap: 8px; }

      .st-modal-wrap { position: absolute; inset: 0; z-index: 30; display: grid; place-items: center; padding: 18px; background: rgba(58, 48, 82, .34); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); animation: st-fade .16s ease; }
      .st-modal { width: min(440px, 100%); max-height: 100%; overflow-y: auto; padding: 19px; border: 2px solid #F0EBFA; border-radius: 22px; background: #FFFDF7; box-shadow: 0 30px 80px -20px rgba(45, 35, 80, .45); animation: st-pop .22s cubic-bezier(.2, .9, .3, 1.1); }
      .st-modal.shake { animation: st-shake .35s ease; }
      .st-modal-title { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 900; }
      .st-modal-sub { margin-top: 4px; font-size: 10.5px; font-weight: 600; line-height: 1.55; color: var(--muted); }
      .st-modal-actions { display: flex; gap: 8px; margin-top: 14px; }
      .st-modal-actions .st-btn { flex: 1; }
      .st-pin-dots { display: flex; justify-content: center; gap: 7px; height: 18px; margin: 14px 0 4px; }
      .st-pin-dot { width: 11px; height: 11px; border-radius: 4px; background: #ECE7F7; }
      .st-pin-dot.on { background: var(--mint); box-shadow: 0 0 0 2px #E7F9F0; }
      .st-question { margin-top: 9px; padding: 9px 11px; border-radius: 10px; background: #F8F5FE; color: #655A9A; font-size: 11px; font-weight: 800; }
      .st-pin-foot { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: 10px; }

      .st-reward { position: relative; width: min(452px, 100%); max-height: 100%; overflow-y: auto; padding: 22px 22px 20px; border: 2px solid #F3E4B7; border-radius: 24px; background: radial-gradient(circle at 50% 0%, #FFFDF0 0%, #FFFDF7 55%); box-shadow: 0 30px 80px -20px rgba(45, 35, 80, .45); text-align: center; animation: st-pop .26s cubic-bezier(.2, .9, .3, 1.1); }
      .st-reward-title { font-size: 21px; font-weight: 900; letter-spacing: .01em; }
      .st-reward-sub { margin-top: 3px; font-size: 10.5px; font-weight: 700; color: var(--muted); }
      .st-reward-item { margin: 14px auto 0; padding: 10px 12px 12px; width: 100%; border-radius: 18px; border: 2px solid #DDEFE2; background: linear-gradient(180deg, #F2FFF9, #F4FBFF); }
      .st-reward-item .st-svg { width: 132px; height: auto; margin: 0 auto; display: block; filter: drop-shadow(0 10px 8px rgba(80, 130, 100, .16)); }
      .st-reward-item-name { margin-top: 4px; font-size: 13px; font-weight: 900; }
      .st-reward-item-meta { margin-top: 2px; font-size: 9.5px; font-weight: 700; color: var(--muted); }
      .st-reward-block { margin-top: 10px; padding: 10px 12px; border-radius: 14px; background: #FFF9E8; border: 2px solid #F5E5B7; text-align: left; display: flex; gap: 10px; align-items: center; }
      .st-reward-block.green { background: #F2FCF6; border-color: #CDEEDC; }
      .st-reward-block .st-medal-art { width: 46px; height: 46px; }
      .st-reward-block-title { font-size: 12px; font-weight: 900; color: #6B5A1C; }
      .st-reward-block.green .st-reward-block-title { color: #2E8F6B; }
      .st-reward-block-sub { margin-top: 2px; font-size: 10px; font-weight: 600; color: #94824A; line-height: 1.45; }
      .st-reward-block.green .st-reward-block-sub { color: #6F9C87; }
      .st-reward .st-modal-actions { margin-top: 14px; }
      .st-confetti { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
      .st-confetti i { position: absolute; top: -12px; width: 7px; height: 7px; border-radius: 1px; animation: st-confetti 2.4s linear infinite; }

      .st-toast { position: absolute; left: 50%; bottom: 20px; z-index: 60; transform: translateX(-50%); padding: 9px 15px; border-radius: 999px; background: #3E3A57; color: #FFFFFF; font-size: 11.5px; font-weight: 800; box-shadow: 0 12px 30px -10px rgba(30, 22, 55, .65); animation: st-toast .2s ease; max-width: calc(100% - 32px); text-align: center; }
      .st-toast.good { background: #2E8F6B; }
      .st-toast.warn { background: #B4573F; }

      .st-create { display: grid; place-items: center; min-height: 100%; padding: 24px; }
      .st-create-card { display: grid; grid-template-columns: 1.05fr .95fr; gap: 22px; width: min(760px, 100%); padding: 24px; border: 2px solid #F0EBFA; border-radius: 24px; background: #FFFFFF; box-shadow: 0 20px 50px -25px rgba(60, 45, 110, .3); }
      .st-create-title { font-size: 23px; font-weight: 900; letter-spacing: .01em; }
      .st-create-sub { margin-top: 5px; font-size: 11.5px; font-weight: 600; color: var(--muted); line-height: 1.6; }
      .st-gender-row { display: flex; gap: 8px; margin-top: 12px; }
      .st-gender { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 7px 6px 8px; border: 2px solid #F1ECFA; border-radius: 14px; background: #FBFAFE; cursor: pointer; font: inherit; font-size: 11px; font-weight: 800; color: #8B84A7; }
      .st-gender .st-svg { width: 62px; height: auto; }
      .st-gender.on { border-color: var(--mint); background: #F3FEF8; color: var(--mint-d); box-shadow: 0 0 0 3px #E9F9F0; }
      .st-gender:focus-visible { outline: 2px solid var(--mint); outline-offset: 2px; }
      .st-create-stage { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; min-height: 300px; padding: 16px; border-radius: 20px; border: 2px solid #E2F1E8; background: linear-gradient(180deg, #EAF8FF, #F6FFF8 60%, #EDFBF0); overflow: hidden; }
      .st-create-stage .st-scene { opacity: .9; }
      .st-create-stage .st-svg.big { position: relative; z-index: 2; width: 190px; height: auto; filter: drop-shadow(0 12px 9px rgba(80, 130, 100, .16)); }
      .st-create-hint { position: relative; z-index: 2; margin-top: 6px; font-size: 10px; font-weight: 800; color: #86A292; }
      .st-create-actions { display: flex; gap: 8px; margin-top: 16px; }

      .st-svg .st-bob { transform-origin: 16px 38px; animation: st-bob 3.6s ease-in-out infinite; }
      .st-svg .st-blink { transform-box: fill-box; transform-origin: center; animation: st-blink 5.2s infinite; }
      .st-svg .st-hair { transform-box: fill-box; transform-origin: 50% 12%; animation: st-sway 4.8s ease-in-out infinite; }
      .st-svg .st-sway-l { transform-box: fill-box; transform-origin: 70% 20%; animation: st-sway-l 4.2s ease-in-out infinite; }
      .st-svg .st-sway-r { transform-box: fill-box; transform-origin: 30% 20%; animation: st-sway-r 4.6s ease-in-out infinite; }
      .st-svg .st-twinkle { animation: st-twinkle 3s ease-in-out infinite; }
      .st-svg .st-d2 { animation-delay: 1s; }
      .st-svg .st-d3 { animation-delay: 1.9s; }
      .st-svg .st-aura { animation: st-twinkle 3.4s ease-in-out infinite; }
      .st-svg.st-happy { animation: st-hop .7s cubic-bezier(.3, .9, .4, 1); }
      .st-scene .st-twinkle { animation: st-twinkle 4s ease-in-out infinite; }
      .st-scene .st-d2 { animation-delay: 1.4s; }
      .st-scene .st-d3 { animation-delay: 2.6s; }

      .st-header-lock { display: inline-flex; align-items: center; gap: 3px; }

      @media (max-width: 1000px) {
        .st-home, .st-tasks, .st-parent { grid-template-columns: 1fr; }
        .st-dress { grid-template-columns: 1fr; }
        .st-slot-list { flex-direction: row; overflow-x: auto; padding-bottom: 3px; }
        .st-slot-btn { width: auto; flex: none; }
        .st-slot-count { display: none; }
        .st-preview-card { position: static; }
        .st-stage { min-height: 440px; }
        .st-preview-stage .st-svg { width: 150px; }
        .st-bubble { max-width: 150px; top: 58px; }
      }
      @media (max-width: 720px) {
        .st-overlay { padding: 0; }
        .st-frame { width: 100%; height: 100%; border-radius: 0; }
        .st-brand-text { display: none; }
        .st-head { gap: 6px; padding: 0 8px; }
        .st-nav { margin-left: 2px; }
        .st-nav-btn { padding: 0 8px; font-size: 11px; }
        .st-home, .st-tasks, .st-dress, .st-awards, .st-parent { padding: 10px; gap: 10px; }
        .st-stage { min-height: 400px; }
        .st-bubble { display: none; }
        .st-create { padding: 12px; }
        .st-create-card { grid-template-columns: 1fr; padding: 16px; }
        .st-create-stage { min-height: 240px; order: -1; }
        .st-voucher-list { grid-template-columns: 1fr; }
        .st-frame::before { top: 55px; }
        .st-head { height: 56px; }
      }
      @media (prefers-reduced-motion: reduce) {
        .st-svg .st-bob, .st-svg .st-blink, .st-svg .st-hair, .st-svg .st-sway-l, .st-svg .st-sway-r, .st-svg .st-twinkle, .st-scene .st-twinkle { animation: none; }
      }
    `;

    const LAUNCHER_CSS = `
      .st-launch { display: inline-flex; align-items: center; justify-content: center; gap: 7px; height: 32px; padding: 0 9px; border: 1px solid transparent; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12.5px; line-height: 1; cursor: pointer; white-space: nowrap; transition: background .14s ease, color .14s ease; }
      .st-launch:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .st-launch:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .st-launch svg { flex: none; }
      .st-launch-label { overflow: hidden; text-overflow: ellipsis; }
    `;

    function createOpenStore() {
      let open = false;
      const listeners = new Set();
      return {
        get() { return open; },
        set(next) {
          if (open === next) return;
          open = next;
          listeners.forEach((listener) => listener());
        },
        subscribe(listener) {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
      };
    }
    const openStore = createOpenStore();

    function Icon(props) {
      const size = props.size || 16;
      const common = {
        width: size, height: size, viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
      };
      switch (props.name) {
        case 'home':
          return h('svg', common, h('path', { d: 'M3.4 9.4 10 3.6l6.6 5.8' }), h('path', { d: 'M5.2 8.7v7.6h9.6V8.7' }), h('path', { d: 'M8.4 16.3v-4.1h3.2v4.1' }));
        case 'list':
          return h('svg', common,
            h('path', { d: 'M7.2 5.2h9.2M7.2 10h9.2M7.2 14.8h9.2' }),
            h('circle', { cx: 3.9, cy: 5.2, r: 1.15, fill: 'currentColor', stroke: 'none' }),
            h('circle', { cx: 3.9, cy: 10, r: 1.15, fill: 'currentColor', stroke: 'none' }),
            h('circle', { cx: 3.9, cy: 14.8, r: 1.15, fill: 'currentColor', stroke: 'none' }));
        case 'shirt':
          return h('svg', common, h('path', { d: 'M7.2 3.8 4.1 5.7l1.2 3.2 1.7-.6v8h6v-8l1.7.6 1.2-3.2-3.1-1.9-1.5 1.4a2 2 0 0 1-2.6 0z' }));
        case 'medal':
          return h('svg', common, h('circle', { cx: 10, cy: 7.8, r: 4.3 }), h('path', { d: 'M7.4 11.4 5.8 16.6l3-1.4 1.2 1.4 1.2-1.4 3 1.4-1.6-5.2' }), h('path', { d: 'M10 5.6v4.4M8 7.8h4' }));
        case 'lock':
          return h('svg', common, h('rect', { x: 5, y: 9.2, width: 10, height: 7.2, rx: 2 }), h('path', { d: 'M7.2 9.2V6.6a2.8 2.8 0 0 1 5.6 0v2.6' }), h('circle', { cx: 10, cy: 12.8, r: 0.9, fill: 'currentColor', stroke: 'none' }));
        case 'close':
          return h('svg', common, h('path', { d: 'm5 5 10 10M15 5 5 15' }));
        case 'plus':
          return h('svg', common, h('path', { d: 'M10 4.5v11M4.5 10h11' }));
        case 'check':
          return h('svg', common, h('path', { d: 'm4.5 10.4 3.4 3.4L15.6 6' }));
        case 'clock':
          return h('svg', common, h('circle', { cx: 10, cy: 10, r: 6.6 }), h('path', { d: 'M10 6.4V10l2.6 1.6' }));
        case 'flame':
          return h('svg', common, h('path', { d: 'M10.6 3.4c.4 2.4-1.8 3.2-1.8 5.2 0 .9.7 1.6 1.5 1.6 1 0 1.7-.8 1.7-1.9 1.3 1.1 2.2 2.6 2.2 4.2a4.3 4.3 0 0 1-8.6 0c0-2.8 2.4-4.1 3.4-6.1.5-1.1.8-2 1.6-3z' }));
        case 'gift':
          return h('svg', common, h('rect', { x: 4, y: 9, width: 12, height: 7.6, rx: 1.6 }), h('path', { d: 'M3.2 9h13.6M10 9v7.6M10 9c-2.6 0-4.2-.7-4.2-2.2S7 4.6 8.1 5.2C9.3 5.9 10 9 10 9zm0 0c2.6 0 4.2-.7 4.2-2.2S13 4.6 11.9 5.2C10.7 5.9 10 9 10 9z' }));
        case 'star':
          return h('svg', common, h('path', { d: 'm10 3.4 2 4.1 4.5.7-3.2 3.2.8 4.5-4.1-2.1-4.1 2.1.8-4.5L3.5 8.2l4.5-.7z' }));
        case 'right':
          return h('svg', common, h('path', { d: 'M4.5 10h11M11.5 6l4 4-4 4' }));
        case 'left':
          return h('svg', common, h('path', { d: 'M15.5 10h-11M8.5 6l-4 4 4 4' }));
        case 'upload':
          return h('svg', common, h('path', { d: 'M10 13.2V4.2M6.4 7.4 10 3.8l3.6 3.6' }), h('path', { d: 'M4.4 13v2.8h11.2V13' }));
        case 'trash':
          return h('svg', common, h('path', { d: 'M4.6 6.2h10.8M8 6.2V4.4h4v1.8M6.2 6.2l.6 9.4h6.4l.6-9.4' }));
        case 'key':
          return h('svg', common, h('circle', { cx: 7, cy: 8, r: 3.2 }), h('path', { d: 'm9.3 10.3 6.3 6.3M13.4 12.4l1.4-1.4M15 14l1.4-1.4' }));
        case 'sparkle':
          return h('svg', common, h('path', { d: 'M10 3.6 11.3 8 15.6 9.4 11.3 10.8 10 15.2 8.7 10.8 4.4 9.4 8.7 8z' }), h('path', { d: 'M15.4 14.2v3M13.9 15.7h3' }));
        case 'user':
          return h('svg', common, h('circle', { cx: 10, cy: 7, r: 3.2 }), h('path', { d: 'M4.4 16.4c.7-2.6 2.9-4.2 5.6-4.2s4.9 1.6 5.6 4.2' }));
        case 'heart':
          return h('svg', common, h('path', { d: 'M10 16.2c-1.1-.9-5.9-4-5.9-7.4A3.2 3.2 0 0 1 10 6.6a3.2 3.2 0 0 1 5.9 2.2c0 3.4-4.8 6.5-5.9 7.4z' }));
        default:
          return null;
      }
    }

    function SproutMark(props) {
      const size = props.size || 22;
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', shapeRendering: 'crispEdges', 'aria-hidden': true },
        h('rect', { x: 11, y: 8, width: 2, height: 10, fill: '#57B98C' }),
        h('rect', { x: 6, y: 9, width: 5, height: 3, rx: 1.5, fill: '#7FD3A8' }),
        h('rect', { x: 5, y: 7, width: 3, height: 3, rx: 1.5, fill: '#9BE7C4' }),
        h('rect', { x: 13, y: 10, width: 5, height: 3, rx: 1.5, fill: '#7FD3A8' }),
        h('rect', { x: 16, y: 8, width: 3, height: 3, rx: 1.5, fill: '#9BE7C4' }),
        h('rect', { x: 8, y: 18, width: 8, height: 3, rx: 1.5, fill: '#C98A5A' }),
        h('rect', { x: 9, y: 3, width: 2, height: 2, fill: '#FFD469' })
      );
    }

    function Launcher(props) {
      const t = makeTranslator(props);
      const wide = props && props.wide !== false;
      const label = t('app.launcher');
      return h(React.Fragment, null,
        h('style', null, LAUNCHER_CSS),
        h('button', {
          type: 'button',
          className: 'st-launch',
          title: t('app.subtitle'),
          'aria-label': label,
          onClick: () => openStore.set(true),
        },
          h(SproutMark, { size: 19 }),
          wide ? h('span', { className: 'st-launch-label' }, label) : null
        )
      );
    }

    function Modal(props) {
      return h('div', {
        className: 'st-modal-wrap',
        onPointerDown: (event) => {
          if (event.target === event.currentTarget && props.onClose) props.onClose();
        },
      },
        h('div', {
          className: 'st-modal' + (props.className ? ' ' + props.className : ''),
          role: 'dialog',
          'aria-modal': 'true',
          'aria-label': props.title,
        }, props.children)
      );
    }

    function Toast(props) {
      if (!props.toast) return null;
      return h('div', { className: 'st-toast ' + (props.toast.tone || ''), role: 'status', 'aria-live': 'polite' }, props.toast.msg);
    }

    function MedalBadge(props) {
      const medal = props.medal;
      if (!medal) return null;
      if (medal.kind === 'custom' && medal.image) {
        return h('img', { className: 'st-medal-img', src: medal.image, alt: medal.name || '' });
      }
      const theme = medal.themeId ? THEME_BY_ID[medal.themeId] : null;
      const main = theme ? theme.main : '#FFD469';
      const dark = theme ? theme.dark : '#D9A62E';
      const ink = theme ? theme.ink : '#8A6500';
      return h('svg', { className: 'st-medal-art', viewBox: '0 0 48 48', shapeRendering: 'crispEdges', 'aria-hidden': true },
        h('rect', { x: 13, y: 30, width: 7, height: 13, fill: dark }),
        h('rect', { x: 28, y: 30, width: 7, height: 13, fill: main }),
        h('rect', { x: 13, y: 30, width: 3, height: 13, fill: '#FFFFFF', opacity: 0.25 }),
        h('rect', { x: 5, y: 10, width: 38, height: 4, fill: dark }),
        h('rect', { x: 5, y: 30, width: 38, height: 4, fill: dark }),
        h('rect', { x: 3, y: 14, width: 42, height: 16, fill: dark }),
        h('rect', { x: 7, y: 12, width: 34, height: 20, fill: '#FFFFFF' }),
        h('rect', { x: 9, y: 14, width: 30, height: 16, fill: main }),
        h('rect', { x: 11, y: 16, width: 26, height: 4, fill: '#FFFFFF', opacity: 0.28 }),
        medal.kind === 'streak'
          ? h('path', { d: 'M24 16c.5 3-2.2 4-2.2 6.5 0 1.1.9 2 1.9 2 1.2 0 2.1-1 2.1-2.4 1.6 1.4 2.7 3.2 2.7 5.2a5.4 5.4 0 0 1-10.8 0c0-3.5 3-5.1 4.2-7.6.6-1.4 1-2.5 2.1-3.7z', fill: dark })
          : h('path', { d: 'm24 15 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z', fill: ink, opacity: 0.9 }),
        h('rect', { x: 9, y: 28, width: 30, height: 2, fill: dark, opacity: 0.35 })
      );
    }

    function VoucherCard(props) {
      const t = props.t;
      const lang = props.lang;
      const voucher = props.voucher;
      const theme = voucher.themeId ? THEME_BY_ID[voucher.themeId] : null;
      const title = voucher.kind === 'streak' ? t('awards.vStreak') : t('awards.vTheme');
      const detail = voucher.kind === 'streak'
        ? t('awards.vStreakDetail', { n: voucher.days || 30 })
        : t('awards.vThemeDetail', { theme: theme ? t('theme.' + theme.id) : '' });
      const [pct, setPct] = useState(voucher.used ? 1 : 0);
      const pctRef = useRef(pct);
      const trackRef = useRef(null);
      const dragRef = useRef(false);
      useEffect(() => {
        const next = voucher.used ? 1 : 0;
        pctRef.current = next;
        setPct(next);
      }, [voucher.used]);
      const setFromClientX = (clientX) => {
        const el = trackRef.current;
        if (!el) return pctRef.current;
        const rect = el.getBoundingClientRect();
        const usable = Math.max(1, rect.width - 50);
        const next = Math.max(0, Math.min(1, (clientX - rect.left - 25) / usable));
        pctRef.current = next;
        setPct(next);
        return next;
      };
      const complete = (next) => {
        if (voucher.used) return;
        if (next >= 0.86) {
          pctRef.current = 1;
          setPct(1);
          props.onUse(voucher);
        } else {
          pctRef.current = 0;
          setPct(0);
        }
      };
      return h('div', { className: 'st-voucher' + (voucher.kind === 'streak' ? ' gold' : '') + (voucher.used ? ' used' : '') },
        h('div', { className: 'st-voucher-head' },
          h('div', { className: 'st-amount' }, '¥' + voucher.amount),
          h('div', { className: 'st-voucher-info' },
            h('div', { className: 'st-voucher-title' }, h(Icon, { name: voucher.kind === 'streak' ? 'star' : 'gift', size: 13 }), title),
            h('div', { className: 'st-voucher-sub' }, detail)
          ),
          h('div', { className: 'st-voucher-amount' }, t('awards.vAmount', { n: voucher.amount }))
        ),
        h('div', {
          ref: trackRef,
          className: 'st-dash',
          onPointerDown: (event) => {
            if (voucher.used) return;
            event.preventDefault();
            dragRef.current = true;
            try { event.currentTarget.setPointerCapture(event.pointerId); } catch (error) { /* pointer capture is best effort */ }
            setFromClientX(event.clientX);
          },
          onPointerMove: (event) => {
            if (!dragRef.current) return;
            setFromClientX(event.clientX);
          },
          onPointerUp: (event) => {
            if (!dragRef.current) return;
            dragRef.current = false;
            const next = setFromClientX(event.clientX);
            complete(next);
          },
          onPointerCancel: () => {
            dragRef.current = false;
            if (!voucher.used) { pctRef.current = 0; setPct(0); }
          },
        },
          h('div', { className: 'st-dash-fill', style: { width: Math.round(pct * 100) + '%' } }),
          h('div', { className: 'st-dash-label' }, voucher.used ? t('awards.vSlideDone') : t('awards.vSlide')),
          h('div', {
            className: 'st-knob',
            role: 'slider',
            tabIndex: 0,
            'aria-label': t('awards.vSlide'),
            'aria-valuemin': 0,
            'aria-valuemax': 100,
            'aria-valuenow': Math.round(pct * 100),
            style: { left: 'calc(' + (pct * 100) + '% - ' + (pct * 50) + 'px + 3px)' },
            onKeyDown: (event) => {
              if (voucher.used) return;
              if (event.key === 'ArrowRight') {
                event.preventDefault();
                const next = Math.min(1, pctRef.current + 0.2);
                pctRef.current = next;
                setPct(next);
                if (next >= 0.86) complete(next);
              } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                const next = Math.max(0, pctRef.current - 0.2);
                pctRef.current = next;
                setPct(next);
              } else if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                if (pctRef.current >= 0.86) complete(pctRef.current);
              }
            },
          }, voucher.used ? h(Icon, { name: 'check', size: 14 }) : h(Icon, { name: 'right', size: 14 }))
        ),
        h('div', { className: 'st-voucher-meta' },
          h('span', null, t('awards.vHint')),
          voucher.used && voucher.usedAt
            ? h('span', null, t('awards.vUsedAt', { date: stampLabel(voucher.usedAt, lang) }))
            : h('span', null, stampLabel(voucher.earnedAt, lang))
        ),
      );
    }

    function ConfirmModal(props) {
      const t = props.t;
      const data = props.data;
      return h(Modal, { title: data.title, onClose: props.onClose },
        h('div', { className: 'st-modal-title' }, h(Icon, { name: 'sparkle', size: 17 }), data.title),
        h('div', { className: 'st-modal-sub' }, data.body),
        h('div', { className: 'st-modal-actions' },
          h('button', { type: 'button', className: 'st-btn ghost', onClick: props.onClose }, t('common.cancel')),
          h('button', {
            type: 'button',
            className: 'st-btn ' + (data.danger ? 'danger' : 'primary'),
            onClick: () => { props.onClose(); data.onConfirm(); },
          }, data.confirmLabel || t('confirm.ok'))
        )
      );
    }

    function RewardModal(props) {
      const t = props.t;
      const reward = props.reward;
      const confetti = useMemo(() => {
        const colors = ['#FF9FC4', '#7FD3A8', '#5EC8EC', '#FFD469', '#9E82FF'];
        return Array.from({ length: 22 }, (_, index) => ({
          left: (index * 37 + 11) % 100,
          delay: ((index * 13) % 20) / 10,
          duration: 1.9 + ((index * 7) % 9) / 10,
          color: colors[index % colors.length],
          rotate: (index * 47) % 90,
        }));
      }, []);
      const item = reward && reward.item;
      const theme = item ? THEME_BY_ID[item.theme] : null;
      return h('div', { className: 'st-modal-wrap' },
        h('div', { className: 'st-reward', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('reward.title') },
          h('div', { className: 'st-confetti', 'aria-hidden': true },
            confetti.map((piece, index) => h('i', {
              key: index,
              style: {
                left: piece.left + '%',
                background: piece.color,
                animationDelay: piece.delay + 's',
                animationDuration: piece.duration + 's',
                transform: 'rotate(' + piece.rotate + 'deg)',
              },
            }))
          ),
          h('div', { className: 'st-reward-title' }, t('reward.title')),
          h('div', { className: 'st-reward-sub' }, t('reward.sub')),
          item
            ? h('div', { className: 'st-reward-item' },
                h(Sprite, {
                  equipped: Object.assign({}, props.equipped, { [item.slot]: item.id }),
                  gender: props.gender,
                  stage: props.stage,
                  label: t('item.' + item.id),
                }),
                h('div', { className: 'st-reward-item-name' }, t('reward.newItem'), ' · ', t('item.' + item.id)),
                h('div', { className: 'st-reward-item-meta' }, t('theme.' + item.theme), ' · ', t('slot.' + item.slot))
              )
            : h('div', { className: 'st-reward-item' },
                h('div', { className: 'st-reward-item-name', style: { marginTop: 6 } }, t('reward.noItem')),
                h('div', { className: 'st-reward-item-meta' }, t('reward.noItemBody')),
                theme ? h('div', { className: 'st-reward-item-meta' }, t('theme.' + theme.id)) : null
              ),
          reward && reward.themeMedal
            ? h('div', { className: 'st-reward-block green' },
                h(MedalBadge, { medal: reward.themeMedal }),
                h('div', null,
                  h('div', { className: 'st-reward-block-title' }, t('reward.theme')),
                  h('div', { className: 'st-reward-block-sub' }, t('reward.themeBody', { theme: t('theme.' + reward.themeMedal.themeId) }))
                )
              )
            : null,
          reward && reward.streakVoucher
            ? h('div', { className: 'st-reward-block' },
                h('div', { className: 'st-amount', style: { width: 44, height: 44, fontSize: 14 } }, '¥10'),
                h('div', null,
                  h('div', { className: 'st-reward-block-title' }, t('reward.streak', { n: reward.streak })),
                  h('div', { className: 'st-reward-block-sub' }, t('reward.streakBody'))
                )
              )
            : null,
          h('div', { className: 'st-modal-actions' },
            item
              ? h('button', { type: 'button', className: 'st-btn primary', onClick: () => props.onEquip(item) }, t('reward.wear'))
              : null,
            h('button', {
              type: 'button',
              className: 'st-btn ' + (item ? 'ghost' : 'primary'),
              onClick: props.onClose,
            }, item ? t('reward.keep') : t('reward.close'))
          )
        )
      );
    }
