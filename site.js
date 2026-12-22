:root{--navy:#16082b;--coral:#ff3cac;--sun:#c6ff3d;--foam:#f5eeff}
*{box-sizing:border-box;margin:0}
html{scroll-behavior:smooth;scroll-padding-top:60px}
body{background:var(--navy);color:var(--foam);font:1.05rem/1.6 Figtree,sans-serif}
h1,h2,.logo,.big a{font-family:Unbounded,sans-serif;font-weight:800;line-height:1}
a{color:inherit}
:focus-visible{outline:3px solid var(--sun);outline-offset:3px}
nav{position:fixed;top:0;width:100%;z-index:5;display:flex;flex-wrap:wrap;gap:1.2rem;padding:.8rem 5vw;background:var(--navy)}
nav a{text-decoration:none}
.logo{margin-right:auto;color:var(--sun);font-size:1.4rem}
header{position:relative;overflow:hidden;min-height:100vh;padding:8rem 5vw 12rem;background:#2b0f4e;font-weight:700}
h1{position:relative;font-size:clamp(2.6rem,11vw,8.5rem);margin-bottom:1rem}
header p,#countdown,.button{position:relative}
#countdown{font-size:1.6rem;margin:1rem 0 1.5rem}
.button{display:inline-block;padding:.8rem 1.6rem;border-radius:99px;background:var(--sun);color:var(--navy);text-decoration:none}
.sun{position:absolute;right:6vw;bottom:7rem;width:min(42vw,360px);aspect-ratio:1;border-radius:50%;background:var(--sun)}
.wave{position:absolute;left:0;bottom:-1px;width:100%;height:9rem;background-repeat:repeat-x;background-size:240px 100%;animation:drift 9s linear infinite}
.back{bottom:1.5rem;opacity:.5}
.back,.front{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 100' preserveAspectRatio='none'%3E%3Cpath fill='%2317214d' d='M0 50Q60 10 120 50T240 50V100H0Z'/%3E%3C/svg%3E")}
.front{animation-duration:6s}
@keyframes drift{to{background-position-x:240px}}
section{max-width:56rem;margin:auto;padding:5rem 5vw}
.sub h1{font-size:clamp(2.2rem,6vw,3.5rem);color:var(--sun);margin-bottom:1.5rem}
.acts{list-style:none;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:1.5rem}
.acts li{font-size:1.4rem;font-weight:700}
.acts .big{grid-column:1/-1;font-size:clamp(2rem,7vw,4rem)}
.big a{color:var(--coral)}
.acts span{display:block;font:400 1rem Figtree,sans-serif}
button{font:700 1rem Figtree,sans-serif;padding:.6rem 1.4rem;border:2px solid var(--sun);background:none;color:var(--foam);border-radius:99px;cursor:pointer}
button[aria-pressed=true]{background:var(--sun);color:var(--navy)}
dl{display:grid;grid-template-columns:6rem 1fr;gap:.8rem;margin-top:1.5rem}
dl[hidden]{display:none}
dt{color:var(--coral);font-weight:700}
label{display:flex;justify-content:space-between;padding:1rem 0;border-bottom:1px solid #fff3}
input{width:5rem;font:inherit;padding:.3rem}
.total{font-size:2rem;font-weight:700;margin:1rem 0}
details{margin-top:1rem}
summary{cursor:pointer;font-weight:700}
.hide{opacity:0;transform:translateY(30px)}
.reveal{transition:opacity .6s,transform .6s}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.wave{animation:none}.reveal{transition:none}}
nav a[aria-current]{color:var(--sun);text-decoration:underline}
.sub{min-height:calc(100vh - 9rem);padding-top:3rem}
.sea{position:relative;height:9rem;overflow:hidden;background:#2b0f4e}
h1{animation:rise .8s both}
header p,#countdown,.button{animation:rise .8s .3s both}
@keyframes rise{from{opacity:0;transform:translateY(40px)}}
.lineup-page .big a{display:inline-block;animation:bob 3s ease-in-out infinite}
@keyframes bob{50%{transform:translateY(-8px)}}
.times-page dt,.times-page dd{animation:slide .6s both}
@keyframes slide{from{opacity:0;transform:translateX(-40px)}}
.total.pop{animation:pop .4s}
@keyframes pop{50%{transform:scale(1.15);color:var(--sun)}}
.total{transform-origin:left}
details[open] p{animation:rise .4s both}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
footer{text-align:center;padding:1.2rem 5vw;background:var(--navy);color:var(--foam);font-size:.95rem}
.wave{animation:none;background-size:auto 100%}
.back{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 140'%3E%3Cpath fill='%234a2275' d='M0 120L15 70H9L30 20L51 70H45L60 115L80 55H73L95 5L117 55H110L120 100V140H0Z'/%3E%3C/svg%3E");bottom:2rem;opacity:1}
.front{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 120 140'%3E%3Cpath fill='%2316082b' d='M0 120L15 70H9L30 20L51 70H45L60 115L80 55H73L95 5L117 55H110L120 100V140H0Z'/%3E%3C/svg%3E")}
.sun{background:var(--foam);width:min(30vw,240px);box-shadow:0 0 80px #c9a7ff}
header::before,header::after,.sea::before{content:"";position:absolute;bottom:0;left:25%;width:6px;height:140%;background:linear-gradient(transparent,var(--sun));transform-origin:bottom;animation:sweep 4s ease-in-out infinite alternate}
header::after{left:72%;background:linear-gradient(transparent,var(--coral));animation-delay:-2s}
@keyframes sweep{from{transform:rotate(-40deg)}to{transform:rotate(40deg)}}
nav{align-items:center}
.toggle{padding:.35rem 1.1rem}
.menu{position:absolute;top:100%;right:5vw;display:grid;min-width:12rem;padding:.6rem;background:#2b0f4e;border:2px solid var(--sun);border-radius:18px;box-shadow:0 0 30px #ff3cac66;transform-origin:top right;transform:scale(.4);opacity:0;visibility:hidden;transition:.3s cubic-bezier(.3,1.6,.5,1)}
.menu.open{transform:none;opacity:1;visibility:visible}
.menu a{padding:.5rem .8rem}
.menu.open a{animation:slide .4s calc(var(--i)*60ms) both}
@keyframes slide{from{opacity:0;transform:translateX(30px)}}
.ticker{margin-top:3.5rem;overflow:hidden;white-space:nowrap;background:var(--coral);color:var(--navy);font-weight:700}
.ticker p{display:inline-block;padding:.4rem 0;animation:tick 30s linear infinite}
@keyframes tick{to{transform:translateX(-50%)}}
section h2{font-size:1.8rem;margin:3rem 0 1rem}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(14rem,1fr));gap:1rem}
.cards article,.acts li,dd{background:#ffffff12;border:1px solid #c6ff3d55;border-radius:14px;padding:1rem}
.cards h3{color:var(--coral)}
dt{padding-top:1rem}
.fly{position:fixed;z-index:-1;width:6px;height:6px;border-radius:50%;background:var(--sun);box-shadow:0 0 12px 3px var(--sun);animation:float 8s ease-in-out infinite}
@keyframes float{50%{transform:translate(30px,-50px);opacity:.2}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
