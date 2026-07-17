export default function GlobalStyles() {
  return (
    <style>{`
      @keyframes saarthiPulse{from{transform:scaleY(.35);opacity:.65}to{transform:scaleY(1);opacity:1}}
      @keyframes micRipple{0%{box-shadow:0 0 0 0 rgba(46,125,50,.45)}60%{box-shadow:0 0 0 22px rgba(46,125,50,0)}100%{box-shadow:0 0 0 0 rgba(46,125,50,0)}}
      @keyframes glowRing{0%,100%{box-shadow:0 0 0 4px rgba(46,125,50,.3)}50%{box-shadow:0 0 0 8px rgba(46,125,50,.08)}}
      @keyframes blink{0%,100%{opacity:1}50%{opacity:.3}}
      @keyframes processingOrb{0%,100%{transform:scale(1);opacity:.7}50%{transform:scale(1.15);opacity:1}}
      @keyframes successPop{0%{transform:scale(0.7);opacity:0}60%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
      @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
      @keyframes floatUp{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
      @keyframes fabPulse{0%{box-shadow:0 0 0 0 rgba(46,125,50,.5)}60%{box-shadow:0 0 0 16px rgba(46,125,50,0)}100%{box-shadow:0 0 0 0 rgba(46,125,50,0)}}
      @keyframes slideInRight{from{opacity:0;transform:translateX(8px)}to{opacity:1;transform:translateX(0)}}
      .hide-scroll::-webkit-scrollbar{display:none}
      .mid-scroll::-webkit-scrollbar{width:4px}
      .mid-scroll::-webkit-scrollbar-thumb{background:#d1d5db;border-radius:4px}
      .mid-scroll::-webkit-scrollbar-track{background:transparent}
      .card-hover{transition:transform .2s ease,box-shadow .2s ease}
      .card-hover:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,0.1)!important}
      .nav-pill{transition:all .2s ease}
      .chip-btn{transition:all .15s ease}
      .chip-btn:hover{transform:translateY(-1px);box-shadow:0 4px 12px rgba(46,125,50,0.2)}
      .active-nav{box-shadow:0 0 0 2px rgba(46,125,50,0.3),inset 0 1px 0 rgba(255,255,255,0.1)}
      .stat-card:hover{transform:translateY(-3px);box-shadow:0 8px 24px rgba(0,0,0,0.12)!important}
      .stat-card{transition:all .25s cubic-bezier(.34,1.56,.64,1)}
      .cat-card{transition:all .2s cubic-bezier(.34,1.56,.64,1)}
      .cat-card:hover{transform:translateY(-4px) scale(1.03);box-shadow:0 12px 28px rgba(0,0,0,0.12)!important}
      .rec-card{transition:all .25s ease}
      .rec-card:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,0.1)!important}
      .btn-primary{transition:all .15s ease}
      .btn-primary:hover{transform:translateY(-1px);box-shadow:0 6px 20px rgba(46,125,50,0.35)!important}
      .btn-primary:active{transform:translateY(0)}
    `}</style>
  );
}
