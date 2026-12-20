import './style.css';

const nav = [
  ['Overview','layout-dashboard'],['Sales','chart-no-axes-combined'],['Operations','factory'],
  ['Marketing','megaphone'],['Finance','wallet'],['People','users'],['Efficiency','gauge'],
  ['Branches','map-pin'],['Budgets & Goals','target'],['Reports','file-chart-column'],['AI Analyst','sparkles']
];
const state = {
  page:'Overview', period:'This month', query:'', range:'30 days',
  metrics: {
    Overview:[['Total revenue','₹42.8L','+12.8%','positive'],['Gross profit','₹16.4L','+8.2%','positive'],['Net profit','₹7.9L','18.5% margin','positive'],['Target achievement','86.4%','−2.1% vs target','warning']],
    Sales:[['Sales revenue','₹42.8L','+12.8%','positive'],['Orders','1,284','+9.4%','positive'],['Average order value','₹3,333','+3.1%','positive'],['Outstanding','₹8.6L','14 invoices overdue','warning']],
    Operations:[['Orders fulfilled','94.2%','+2.4%','positive'],['On-time delivery','91.8%','−1.2%','warning'],['Quality pass rate','98.1%','+0.6%','positive'],['Capacity utilisation','82.5%','Within target','positive']],
    Marketing:[['Marketing spend','₹3.2L','+6.0%','neutral'],['Leads generated','2,460','+18.2%','positive'],['Cost per lead','₹130','−8.4%','positive'],['ROAS','4.8x','+0.7x','positive']],
    Finance:[['Revenue','₹42.8L','+12.8%','positive'],['Gross margin','38.3%','−0.8 pp','warning'],['Net profit','₹7.9L','18.5% margin','positive'],['Cash balance','₹18.6L','Updated today','neutral']],
    People:[['Headcount','86','+4 this month','positive'],['Attendance','96.4%','+0.8 pp','positive'],['Revenue / employee','₹49.8K','+7.6%','positive'],['Attrition','2.3%','Within threshold','positive']],
    Efficiency:[['Overall efficiency','91.2%','+3.4 pp','positive'],['Revenue / sales cost','6.4x','+0.3x','positive'],['Cost vs budget','103.2%','3.2% over budget','warning'],['Repeat customer rate','42.6%','+2.1 pp','positive']],
    Branches:[['Top branch revenue','₹15.2L','Mangaluru','positive'],['Branches on target','3 / 4','75%','warning'],['Avg. branch margin','18.5%','+1.4 pp','positive'],['Branch variance','−4.6%','vs plan','warning']],
    'Budgets & Goals':[['Annual revenue goal','₹5.4Cr','78% achieved','positive'],['YTD expense budget','102.4%','2.4% over','warning'],['Forecast revenue','₹5.7Cr','+5.6% vs goal','positive'],['Forecast net margin','18.2%','On plan','positive']],
    Reports:[['Reports generated','18','This month','neutral'],['Scheduled reports','6','Next: tomorrow','neutral'],['Open exceptions','7','3 high priority','warning'],['Data completeness','96.8%','4 sources pending','positive']],
    'AI Analyst':[['Data points analysed','18.4K','Last refresh 10:42','neutral'],['Insights found','12','3 high priority','warning'],['Forecast confidence','84%','Based on sample data','neutral'],['Potential savings','₹1.8L','Estimated opportunity','positive']]
  }
};
const money = v => '₹' + v;
const icons = { 'Overview':'⌂','Sales':'↗','Operations':'⚙','Marketing':'◉','Finance':'₹','People':'♙','Efficiency':'◌','Branches':'⌖','Budgets & Goals':'◎','Reports':'▤','AI Analyst':'✦' };
const trend = [25,31,28,38,35,42,39,48,44,53,49,61];
const revenue = [22,27,24,31,35,33,40,38,45,43,51,57];
const profit = [8,10,9,12,13,12,15,14,17,16,19,22];

function linePath(arr, w=640, h=190) {
  const max = Math.max(...arr)*1.12;
  return arr.map((v,i)=>`${i?'L':'M'} ${(i*w/(arr.length-1)).toFixed(1)} ${(h-v/max*h).toFixed(1)}`).join(' ');
}
function chart() {
  return `<div class="chart-wrap">
    <div class="chart-legend"><span><i class="dot blue"></i>Revenue</span><span><i class="dot green"></i>Net profit</span><span class="muted">₹ lakh · illustrative data</span></div>
    <svg viewBox="0 0 640 220" preserveAspectRatio="none" class="chart">
      ${[0,1,2,3].map(i=>`<line x1="0" x2="640" y1="${15+i*55}" y2="${15+i*55}" class="gridline"/>`).join('')}
      <path d="${linePath(revenue,640,190)}" class="line revenue"/>
      <path d="${linePath(profit,640,190)}" class="line profit"/>
      ${['Jul','Aug','Sep','Oct','Nov','Dec'].map((m,i)=>`<text x="${i*128+8}" y="215" class="axis">${m}</text>`).join('')}
    </svg>
  </div>`;
}
function bars() {
 const items=[['Sales',92],['Operations',84],['Marketing',78],['Finance',96],['People',89]];
 return `<div class="bar-list">${items.map(([n,v])=>`<div class="bar-row"><div class="bar-label"><span>${n}</span><b>${v}%</b></div><div class="bar-track"><i style="width:${v}%"></i></div></div>`).join('')}</div>`;
}
function metricCards(page) {
 return state.metrics[page].map(([label,value,delta,status])=>`<article class="metric card"><div class="metric-top"><span>${label}</span><span class="metric-icon">${icons[page]||'•'}</span></div><strong>${value}</strong><small class="${status}">${delta}</small></article>`).join('');
}
function alerts() {
 return `<div class="alert-list">
  <div class="alert-item"><span class="alert-mark red">!</span><div><b>Marketing spend above monthly run rate</b><p>Spend is 8% ahead of plan while attributed revenue is tracking 3% below target.</p></div><time>10:35</time></div>
  <div class="alert-item"><span class="alert-mark amber">!</span><div><b>Two departments below productivity target</b><p>Review Sales West and Dispatch team utilisation.</p></div><time>09:50</time></div>
  <div class="alert-item"><span class="alert-mark green">✓</span><div><b>Monthly revenue target is on track</b><p>Current run rate projects 103% achievement by month end.</p></div><time>Yesterday</time></div>
 </div>`;
}
function tableRows(page) {
 const rows = page==='Sales' ? [
 ['SO-2481','Coastal Retailers','₹2,45,000','In progress','20 Dec'],
 ['SO-2480','Harbour Stores','₹1,82,500','Delivered','19 Dec'],
 ['SO-2479','Mitra Agencies','₹96,000','Pending','19 Dec'],
 ['SO-2478','Bluewave Traders','₹3,12,000','Overdue','18 Dec']
 ] : page==='People' ? [
 ['EMP-014','Ananya Rao','Sales','96%'],
 ['EMP-022','Rohan Shetty','Operations','92%'],
 ['EMP-031','Meera Nair','Finance','98%'],
 ['EMP-046','Kiran Kumar','Marketing','84%']
 ] : [
 ['Mangaluru','₹15.2L','19.4%','104%'],
 ['Udupi','₹11.6L','18.1%','96%'],
 ['Bengaluru','₹9.8L','17.2%','88%'],
 ['Mysuru','₹6.2L','18.7%','82%']
 ];
 const headers = page==='Sales'?['Order ID','Customer','Value','Status','Date']:page==='People'?['Employee ID','Name','Department','Target']:['Branch','Revenue','Net margin','Target'];
 return `<div class="table-scroll"><table><thead><tr>${headers.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td>${i===3 && page==='Sales'?`<span class="pill ${c==='Overdue'?'danger':c==='Delivered'?'success':'pending'}">${c}</span>`:c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function pageContent(page) {
 if(page==='Overview') return `
 <section class="metrics">${metricCards(page)}</section>
 <section class="two-col">
  <article class="card panel"><div class="panel-head"><div><h3>Business performance</h3><p>Revenue and net profit trend</p></div><select id="chartRange"><option>Last 6 months</option><option>Last 12 months</option></select></div>${chart()}</article>
  <article class="card panel"><div class="panel-head"><div><h3>Department scorecard</h3><p>Target achievement</p></div><a href="#" data-page="Efficiency">View details</a></div>${bars()}</article>
 </section>
 <section class="two-col lower">
  <article class="card panel"><div class="panel-head"><div><h3>Management alerts</h3><p>Items requiring attention</p></div><span class="count">3 open</span></div>${alerts()}</article>
  <article class="card panel"><div class="panel-head"><div><h3>Management snapshot</h3><p>Key business indicators</p></div></div><div class="snapshot"><div><span>Orders fulfilled</span><b>94.2%</b></div><div><span>Cash conversion cycle</span><b>38 days</b></div><div><span>Customer retention</span><b>42.6%</b></div><div><span>Data last refreshed</span><b>10:42 AM</b></div></div></article>
 </section>`;
 const desc = {
 Sales:'Track revenue, order flow, customer performance and receivables.',
 Operations:'Monitor fulfilment, quality, capacity, delivery and operating costs.',
 Marketing:'Understand campaign spend, lead generation, acquisition cost and return.',
 Finance:'Monitor profitability, cash position, working capital and budget variance.',
 People:'Understand headcount, attendance, productivity and people cost.',
 Efficiency:'Compare operating performance against goals and identify inefficiencies.',
 Branches:'Compare branch revenue, margins, targets and operating performance.',
 'Budgets & Goals':'Set business goals, monitor budget variance and review forecasts.',
 Reports:'Generate management information reports and monitor reporting exceptions.',
 'AI Analyst':'Ask questions about business performance and get evidence-based insights.'
 };
 return `<div class="page-intro"><p>${desc[page]||'Business performance and management insights.'}</p><div class="filter-row"><select id="detailPeriod"><option>This month</option><option>Last month</option><option>This quarter</option><option>Year to date</option></select><button class="btn secondary" id="exportBtn">Export CSV</button></div></div>
 <section class="metrics">${metricCards(page)}</section>
 <section class="two-col">
  <article class="card panel"><div class="panel-head"><div><h3>${page==='Marketing'?'Campaign performance':page==='Finance'?'Revenue & profitability':page==='Operations'?'Operational trend':'Performance trend'}</h3><p>Monthly view · sample figures</p></div></div>${chart()}</article>
  <article class="card panel"><div class="panel-head"><div><h3>${page==='People'?'Department headcount':page==='Finance'?'Expense allocation':'Performance by department'}</h3><p>Current reporting period</p></div></div>${bars()}</article>
 </section>
 <article class="card panel table-panel"><div class="panel-head"><div><h3>${page==='Sales'?'Recent orders':page==='People'?'Employee performance':page==='Branches'?'Branch comparison':page+' overview'}</h3><p>Illustrative records — replace with connected business data</p></div><button class="btn secondary" id="viewAll">View all</button></div>${tableRows(page)}</article>
 ${page==='AI Analyst'?`<article class="card panel ask-panel"><h3>Ask your business analyst</h3><p>Questions are demonstrated against sample dashboard data only.</p><form id="askForm"><input id="askInput" placeholder="e.g. Why is gross margin declining?" /><button class="btn primary">Analyse</button></form><div id="answer" class="answer hidden"></div></article>`:''}`;
}
function render() {
 const page=state.page;
 document.querySelector('#app').innerHTML = `
 <aside class="sidebar" id="sidebar">
  <div class="brand"><div class="brand-mark">B</div><div><b>BusinessOS</b><small>COMMAND CENTRE</small></div><button class="mobile-close" id="closeNav">×</button></div>
  <div class="workspace"><span class="workspace-dot"></span><div><b>Demo Enterprise</b><small>Sample workspace</small></div><span class="chevron">⌄</span></div>
  <div class="nav-caption">WORKSPACE</div><nav>${nav.map(([n])=>`<button class="nav-item ${page===n?'active':''}" data-page="${n}"><span class="nav-icon">${icons[n]}</span>${n}${n==='AI Analyst'?'<span class="new-tag">AI</span>':''}</button>`).join('')}</nav>
  <div class="sidebar-bottom"><div class="help-card"><span>✦</span><b>Need a business insight?</b><p>Ask the AI analyst to explore your numbers.</p><button data-page="AI Analyst">Open AI Analyst →</button></div><div class="user"><div class="avatar">GP</div><div><b>Business Owner</b><small>Administrator</small></div><span>•••</span></div></div>
 </aside>
 <main class="main">
  <header class="topbar"><button class="hamburger" id="openNav">☰</button><div class="breadcrumbs">Workspace <span>/</span> <b>${page}</b></div><div class="top-actions"><div class="search"><span>⌕</span><input id="globalSearch" placeholder="Search dashboard..." value="${state.query}"/></div><button class="icon-btn" title="Notifications">♧<i></i></button><div class="top-avatar">GP</div></div></header>
  <div class="content"><div class="page-heading"><div><div class="eyebrow">BUSINESS INTELLIGENCE</div><h1>${page==='Overview'?'Good evening, Business Owner':page}</h1><p>${page==='Overview'?'Here is what is happening across your business today.':`Your ${page.toLowerCase()} performance at a glance.`}</p></div><div class="heading-actions"><span class="live-status"><i></i> Demo data</span><button class="btn secondary" id="dateBtn">▦ ${state.period}⌄</button><button class="btn primary" id="refreshBtn">↻ Refresh</button></div></div>
  <div class="notice"><span>ⓘ</span><div><b>Demo workspace</b><p>All figures are fictional sample data for layout demonstration. Connect your accounting, sales, HR and operations systems before using this for decisions.</p></div><button id="dismissNotice">×</button></div>
  ${pageContent(page)}
  <footer>BusinessOS · Management information system <span>Last updated: 20 Dec 2026, 10:42 AM · Sample data</span></footer></div>
 </main>`;
 bind();
}
function bind() {
 document.querySelectorAll('[data-page]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();state.page=el.dataset.page;document.querySelector('#sidebar')?.classList.remove('open');render();}));
 document.querySelector('#openNav')?.addEventListener('click',()=>document.querySelector('#sidebar').classList.add('open'));
 document.querySelector('#closeNav')?.addEventListener('click',()=>document.querySelector('#sidebar').classList.remove('open'));
 document.querySelector('#dismissNotice')?.addEventListener('click',()=>document.querySelector('.notice')?.remove());
 document.querySelector('#refreshBtn')?.addEventListener('click',e=>{e.currentTarget.textContent='✓ Refreshed';setTimeout(()=>{if(e.currentTarget)e.currentTarget.textContent='↻ Refresh'},1200)});
 document.querySelector('#dateBtn')?.addEventListener('click',()=>{const opts=['This month','Last month','This quarter','Year to date'];state.period=opts[(opts.indexOf(state.period)+1)%opts.length];render()});
 document.querySelector('#globalSearch')?.addEventListener('input',e=>{state.query=e.target.value;});
 document.querySelector('#exportBtn')?.addEventListener('click',()=>exportCSV());
 document.querySelector('#viewAll')?.addEventListener('click',()=>alert('Connect a data source to view the complete record set.'));
 document.querySelector('#askForm')?.addEventListener('submit',e=>{e.preventDefault();const q=document.querySelector('#askInput').value;const a=document.querySelector('#answer');a.classList.remove('hidden');a.innerHTML=`<b>Sample analysis</b><p>Your question: “${escapeHTML(q)}”</p><p>To answer reliably, the live version will compare actuals with budget, prior periods and relevant business drivers. This demo cannot access live company data.</p>`;});
}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function exportCSV(){
 const rows=[['Metric','Value','Change'],...state.metrics[state.page].map(x=>[x[0],x[1],x[2]])];
 const csv=rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\n');
 const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));const a=document.createElement('a');a.href=url;a.download=`${state.page.toLowerCase().replaceAll(' ','-')}-sample.csv`;a.click();URL.revokeObjectURL(url);
}
render();
