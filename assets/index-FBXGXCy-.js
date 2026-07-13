(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const n of e)if(n.type==="childList")for(const c of n.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&o(c)}).observe(document,{childList:!0,subtree:!0});function t(e){const n={};return e.integrity&&(n.integrity=e.integrity),e.referrerPolicy&&(n.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?n.credentials="include":e.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function o(e){if(e.ep)return;e.ep=!0;const n=t(e);fetch(e.href,n)}})();const f={title:"上週趨勢：金融獨強，電子零組件重挫",dateRangeLabel:"2026/07/06（一）～07/09（四）",baselineLabel:"2026/07/03（五）收盤",holidayNote:"7/10（五）因颱風巴威全台股市休市，本週僅 4 個交易日",chartNote:"各分類漲跌幅為分類內成分股「簡單平均」（未依市值加權），以 2026/07/09（本週最後交易日）收盤價對比 2026/07/03（前週最後交易日）收盤價計算。電信類股本週跌幅主要為中華電、台灣大、遠傳集中除息之技術性調整，非全屬實質下跌，詳見週報說明。",sourceNote:"資料來源：台灣證券交易所（TWSE）盤後資料、證券櫃買中心（TPEx）盤後資料，個股漲跌原因另經新聞查證。",reportFile:"006208_類股表現_週報_2026-07-06_至_2026-07-09.md",scaleMax:12,updateCadence:"本儀表板每週五台灣時間下午2點自動更新。"},b={strong:{tag:"上週最強",name:"四、金融",value:2.66,blurb:"7/7 大盤重挫逾千點、電子股全面獲利了結之際，資金轉向基本面穩健、2025年獲利創次高的金控股避險。"},weak:{tag:"上週最弱",name:"三、電子零組件/網通",value:-11,blurb:"國巨等被動元件遭「割韭菜」式獲利了結，加上輝達Kyber機櫃PCB／CCL技術傳聞（後遭否認）重擊高階載板供應鏈。"}},$=[{name:"四、金融",avg:2.66,stocks:[["富邦金","2881",124.5,3.5,2.89],["國泰金","2882",96.3,2.7,2.88],["中信金","2891",69.9,-.7,-.99],["兆豐金","2886",46.7,1.2,2.64],["玉山金","2884",34.75,1.05,3.12],["元大金","2885",68.3,1.1,1.64],["第一金","2892",33.6,1.2,3.7],["華南金","2880",38.85,1.2,3.19],["凱基金","2883",30.05,1.6,5.62],["永豐金","2890",40.45,.75,1.89]]},{name:"八、其他",avg:-1.28,stocks:[["大立光","3008",3950,-280,-6.62],["川湖","2059",8250,250,3.12],["寶成","9904",24.25,-.2,-.82],["中租-KY","5871",114.5,-2,-1.72],["台灣高鐵","2633",26.7,-.1,-.37]]},{name:"五、航運",avg:-1.56,stocks:[["長榮","2603",194.5,-.5,-.26],["陽明","2609",51.6,-.8,-1.53],["萬海","2615",80.4,-2.4,-2.9]]},{name:"二、AI/電子製造/伺服器",avg:-2.23,stocks:[["鴻海","2317",237.5,-3,-1.25],["廣達","2382",373.5,-3.5,-.93],["緯創","3231",144.5,-14.5,-9.12],["緯穎","6669",5040,-225,-4.27],["英業達","2356",69.8,2.2,3.25],["和碩","4938",82.7,-.9,-1.08]]},{name:"一、半導體",avg:-3.18,stocks:[["台積電","2330",2415,-30,-1.23],["聯電","2303",156,-14.5,-8.5],["聯發科","2454",3925,-270,-6.44],["日月光投控","3711",677,-5,-.73],["聯詠","3034",542,4,.74],["瑞昱","2379",840,57,7.28],["世芯-KY","3661",4210,-440,-9.46],["創意","3443",4340,-700,-13.89],["力旺","3529",2605,-165,-5.96],["南亞科","2408",435.5,26,6.35]]},{name:"六、傳產",avg:-3.41,stocks:[["台塑","1301",54.8,-7.3,-11.76],["南亞","1303",181.5,-15.5,-7.87],["台化","1326",60,-8,-11.76],["統一","1216",78.4,2.1,2.75],["統一超","2912",241,10,4.33],["中鋼","2002",18.55,-.4,-2.11],["和泰車","2207",476.5,3.5,.74],["豐泰","9910",67.5,-1.1,-1.6]]},{name:"七、電信",avg:-7.24,stocks:[["中華電","2412",133.5,-7.5,-5.32],["台灣大","3045",108.5,-8,-6.87],["遠傳","4904",95,-10,-9.52]]},{name:"三、電子零組件/網通",avg:-11,stocks:[["台達電","2308",1880,-195,-9.4],["國巨","2327",900,-145,-13.88],["欣興","3037",875,-94,-9.7],["台光電","2383",5295,-785,-12.91],["智邦","2345",2470,-265,-9.69],["健策","3653",3205,-215,-6.29],["致茂","2360",1820,-445,-19.65],["貿聯-KY","3665",1865,-130,-6.52]]}],y={meta:f,headline:b,sectors:$},E=y;function L(s,{strong:a,weak:t}){s.innerHTML=`
    <div class="tile strong">
      <div class="tag">${a.tag}</div>
      <div class="name">${a.name}</div>
      <div class="val">${u(a.value)}</div>
      <div class="sub">${a.blurb}</div>
    </div>
    <div class="tile weak">
      <div class="tag">${t.tag}</div>
      <div class="name">${t.name}</div>
      <div class="val">${u(t.value)}</div>
      <div class="sub">${t.blurb}</div>
    </div>
  `}function u(s){return`${s>0?"+":""}${s.toFixed(2)}%`}function k(s,a,t){s.innerHTML="",a.forEach(o=>{const e=document.createElement("div");e.className="row";const n=Math.max(-t,Math.min(t,o.avg)),c=Math.abs(n)/t*50,r=o.avg>=0;e.innerHTML=`
      <div class="label">${o.name}</div>
      <div class="track">
        <div class="baseline"></div>
        <div class="bar ${r?"up":"down"}" style="left:${r?50:50-c}%; width:${c}%;"></div>
      </div>
      <div class="val ${r?"up":"down"}">${o.avg>0?"+":""}${o.avg.toFixed(2)}%</div>
    `,s.appendChild(e)})}function w(s,a){s.innerHTML="",a.forEach(t=>{const o=document.createElement("details");o.className="sector";const e=t.avg>=0,n=t.stocks.map(([c,r,p,i,l])=>{const m=l>=0;return`<tr>
          <td>${c}</td>
          <td class="num" style="color:var(--text-muted)">${r}</td>
          <td class="num">${p.toLocaleString()}</td>
          <td class="num chg ${m?"up":"down"}">${i>0?"+":""}${i.toFixed(2)}</td>
          <td class="num chg ${m?"up":"down"}">${l>0?"+":""}${l.toFixed(2)}%</td>
        </tr>`}).join("");o.innerHTML=`
      <summary>
        <span class="chev">▶</span>
        <span class="sname">${t.name}</span>
        <span class="savg" style="color:${e?"var(--up)":"var(--down)"}">${t.avg>0?"+":""}${t.avg.toFixed(2)}%</span>
      </summary>
      <div class="table-wrap">
        <table class="stock-table">
          <thead>
            <tr><th>股票</th><th class="num">代號</th><th class="num">收盤</th><th class="num">漲跌</th><th class="num">漲跌%</th></tr>
          </thead>
          <tbody>${n}</tbody>
        </table>
      </div>
    `,s.appendChild(o)})}const v="006208-dashboard-theme";function x(s){const a=localStorage.getItem(v);a&&document.documentElement.setAttribute("data-theme",a),h(s),s.addEventListener("click",()=>{const t=document.documentElement.getAttribute("data-theme"),o=window.matchMedia("(prefers-color-scheme: dark)").matches,n=(t?t==="dark":o)?"light":"dark";document.documentElement.setAttribute("data-theme",n),localStorage.setItem(v,n),h(s)})}function h(s){const a=document.documentElement.getAttribute("data-theme"),t=window.matchMedia("(prefers-color-scheme: dark)").matches,o=a?a==="dark":t;s.textContent=o?"☀︎ 淺色":"☾ 深色"}const{meta:d,headline:C,sectors:g}=E;document.querySelector("h1").textContent=d.title;document.getElementById("date-range").textContent=d.dateRangeLabel;document.getElementById("baseline").textContent=d.baselineLabel;document.getElementById("holiday-note").textContent=d.holidayNote;document.getElementById("chart-note").textContent=d.chartNote;document.getElementById("source-note").innerHTML=`
  ${d.sourceNote}<br>
  完整週報另存於同專案的 <code>${d.reportFile}</code>（若隨附）。<br>
  ${d.updateCadence}
`;x(document.getElementById("theme-toggle"));L(document.getElementById("headline"),C);k(document.getElementById("chart"),g,d.scaleMax);w(document.getElementById("sectors"),g);
