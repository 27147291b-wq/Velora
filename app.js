const STORAGE_KEY = 'velora_mvp_v1';
const defaults = {currency:'EUR', goal:500, transactions:[], recurring:[], saved:0};
let state = loadState();
let currentKind = 'expense';
let activeTab = 'home';
const homeMarkup = document.querySelector('main').innerHTML;
const $ = id => document.getElementById(id);
const money = n => new Intl.NumberFormat('ru-RU',{style:'currency',currency:state.currency,maximumFractionDigits:2}).format(Number(n)||0);
const today = () => new Date().toISOString().slice(0,10);
function loadState(){try{return {...defaults,...JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}')}}catch{return {...defaults}}}
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));render()}
function toast(msg){const el=$('toast');el.textContent=msg;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2300)}
function monthTransactions(){const m=today().slice(0,7);return state.transactions.filter(t=>t.date.slice(0,7)===m)}
function totals(){const ts=monthTransactions();return {income:ts.filter(t=>t.kind==='income').reduce((a,t)=>a+t.amount,0),expense:ts.filter(t=>t.kind==='expense').reduce((a,t)=>a+t.amount,0)}}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
const categoryIcon = c => ({'Продукты':'🛒','Жильё':'🏠','Транспорт':'🚆','Покупки':'🛍️','Здоровье':'＋','Развлечения':'☕','Подписки':'◷','Зарплата':'↗','Другое':'•'}[c]||'•');
function render(){
 const t=totals(), balance=t.income-t.expense, spent=t.expense;
 $('balance').textContent=money(balance);$('incomeTotal').textContent=money(t.income);$('expenseTotal').textContent=money(t.expense);$('spentStat').textContent=money(spent);
 $('goalStat').textContent=money(state.goal);const pct=Math.min(100,Math.round((state.saved/state.goal)*100));$('goalProgress').textContent=`${pct}% накоплено`;
 $('spendBar').style.width=(t.income?Math.min(100,spent/t.income*100):0)+'%';
 $('todayLabel').textContent=new Intl.DateTimeFormat('ru-RU',{weekday:'long',day:'numeric',month:'long'}).format(new Date()).toUpperCase();
 const recent=[...state.transactions].sort((a,b)=>b.date.localeCompare(a.date)||b.created-b.created).slice(0,4);
 $('transactionList').innerHTML=recent.length?recent.map(tx=>`<div class="transaction-row"><div class="tx-icon">${categoryIcon(tx.category)}</div><div class="tx-main"><strong>${esc(tx.description)}</strong><small>${esc(tx.category)} · ${new Date(tx.date+'T12:00:00').toLocaleDateString('ru-RU')}</small></div><div class="tx-amount ${tx.kind}">${tx.kind==='income'?'+':'−'}${money(tx.amount)}</div></div>`).join(''):'<div class="empty-state">Пока нет операций.<br>Добавьте первую, чтобы начать.</div>';
 const rec=[...state.recurring].sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);
 $('recurringPreview').innerHTML=rec.length?rec.map(r=>`<div class="recurring-row"><div class="tx-icon">◷</div><div class="rec-main"><strong>${esc(r.name)}</strong><small>${periodLabel(r.period)} · следующий платёж ${new Date(r.date+'T12:00:00').toLocaleDateString('ru-RU')}</small></div><span class="rec-cost">${money(r.amount)}</span></div>`).join(''):'<div class="empty-state compact">Добавьте регулярные платежи, чтобы отслеживать их стоимость.</div>';
 const monthly=state.recurring.reduce((s,r)=>s+r.amount*(r.period==='weekly'?52/12:r.period==='yearly'?1/12:1),0);
 if(monthly>0){$('insightTitle').textContent=`Регулярные платежи: ${money(monthly)} в месяц`;$('insightText').textContent=`Это примерно ${money(monthly*12)} в год. Проверьте, всеми ли подписками вы пользуетесь.`}
 else {$('insightTitle').textContent='Начните с регулярных платежей';$('insightText').textContent='Добавьте подписки и счета — VELORA покажет, сколько они стоят за год.'}
}
function openModal(id){$(id).hidden=false}
function closeModal(id){$(id).hidden=true}
$('date').value=today();$('recDate').value=today();
$('addMain').addEventListener('click',()=>openModal('modalBackdrop'));
$('modalClose').addEventListener('click',()=>closeModal('modalBackdrop'));
$('recurringClose').addEventListener('click',()=>closeModal('recurringBackdrop'));
$('settingsOpen').addEventListener('click',()=>{ $('currency').value=state.currency;$('goalAmount').value=state.goal;openModal('settingsBackdrop')});
$('settingsClose').addEventListener('click',()=>closeModal('settingsBackdrop'));
$('modalBackdrop').addEventListener('click',e=>{if(e.target.id==='modalBackdrop')closeModal('modalBackdrop')});
$('recurringBackdrop').addEventListener('click',e=>{if(e.target.id==='recurringBackdrop')closeModal('recurringBackdrop')});
$('settingsBackdrop').addEventListener('click',e=>{if(e.target.id==='settingsBackdrop')closeModal('settingsBackdrop')});
document.querySelectorAll('[data-kind]').forEach(b=>b.addEventListener('click',()=>{currentKind=b.dataset.kind;document.querySelectorAll('[data-kind]').forEach(x=>x.classList.toggle('selected',x===b))}));
$('transactionForm').addEventListener('submit',e=>{e.preventDefault();const amount=Number($('amount').value);if(!(amount>0))return toast('Введите корректную сумму');state.transactions.push({id:crypto.randomUUID?.()||String(Date.now()),kind:currentKind,amount,description:$('description').value.trim(),category:$('category').value,date:$('date').value,created:Date.now()});save();e.target.reset();$('date').value=today();closeModal('modalBackdrop');toast('Операция сохранена')});
$('recurringForm').addEventListener('submit',e=>{e.preventDefault();const amount=Number($('recAmount').value);if(!(amount>0))return toast('Введите корректную сумму');state.recurring.push({id:crypto.randomUUID?.()||String(Date.now()),name:$('recName').value.trim(),amount,period:$('recPeriod').value,date:$('recDate').value});save();e.target.reset();$('recDate').value=today();closeModal('recurringBackdrop');toast('Платёж добавлен')});
$('settingsForm').addEventListener('submit',e=>{e.preventDefault();state.currency=$('currency').value;state.goal=Math.max(1,Number($('goalAmount').value)||500);save();closeModal('settingsBackdrop');toast('Настройки сохранены')});
$('exportData').addEventListener('click',()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='velora-backup.json';a.click();URL.revokeObjectURL(url);toast('Резервная копия подготовлена')});
$('allTransactions').addEventListener('click',()=>showActivity());
$('allRecurring').addEventListener('click',()=>showRecurring());
document.querySelectorAll('.nav-item').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.nav-item').forEach(x=>x.classList.toggle('active',x===b));activeTab=b.dataset.tab;if(activeTab==='home'){location.hash='';document.querySelector('main').innerHTML=homeMarkup;render()}else if(activeTab==='activity')showActivity();else if(activeTab==='recurring')showRecurring();else if(activeTab==='goals')showGoals()}));
function showActivity(){activeTab='activity';const main=document.querySelector('main');main.innerHTML=`<section class="section" style="padding-top:25px"><p class="eyebrow">ИСТОРИЯ</p><h2 class="page-title">Все операции</h2><div class="transaction-list">${[...state.transactions].sort((a,b)=>b.date.localeCompare(a.date)||b.created-a.created).map(tx=>`<div class="transaction-row"><div class="tx-icon">${categoryIcon(tx.category)}</div><div class="tx-main"><strong>${esc(tx.description)}</strong><small>${esc(tx.category)} · ${tx.date}</small></div><div class="tx-amount ${tx.kind}">${tx.kind==='income'?'+':'−'}${money(tx.amount)}</div><button class="delete-btn" data-delete-tx="${tx.id}">Удалить</button></div>`).join('')||'<div class="empty-state">Операций пока нет.</div>'}</div></section>`;main.querySelectorAll('[data-delete-tx]').forEach(b=>b.onclick=()=>{state.transactions=state.transactions.filter(t=>t.id!==b.dataset.deleteTx);save();showActivity()})}
function showRecurring(){activeTab='recurring';const main=document.querySelector('main');main.innerHTML=`<section class="section" style="padding-top:25px"><p class="eyebrow">ПОВТОРЯЮЩИЕСЯ РАСХОДЫ</p><h2 class="page-title">Подписки и счета</h2><button class="primary-btn full" id="addRecurring">+ Добавить платёж</button><div class="recurring-list" style="margin-top:14px">${state.recurring.map(r=>`<div class="recurring-row"><div class="tx-icon">◷</div><div class="rec-main"><strong>${esc(r.name)}</strong><small>${periodLabel(r.period)} · ${r.date}</small></div><span class="rec-cost">${money(r.amount)}</span><button class="delete-btn" data-delete-rec="${r.id}">Удалить</button></div>`).join('')||'<div class="empty-state">Регулярных платежей пока нет.</div>'}</div></section>`;$('addRecurring').onclick=()=>openModal('recurringBackdrop');main.querySelectorAll('[data-delete-rec]').forEach(b=>b.onclick=()=>{state.recurring=state.recurring.filter(r=>r.id!==b.dataset.deleteRec);save();showRecurring()})}
function showGoals(){activeTab='goals';const main=document.querySelector('main');const pct=Math.min(100,Math.round(state.saved/state.goal*100));main.innerHTML=`<section class="section" style="padding-top:25px"><p class="eyebrow">ВАШЕ БУДУЩЕЕ</p><h2 class="page-title">Цель экономии</h2><div class="goal-card"><p class="eyebrow">НАКОПЛЕНО</p><h2 style="font:800 28px Manrope;margin:0">${money(state.saved)}</h2><p class="muted">из ${money(state.goal)}</p><div class="goal-track"><span style="width:${pct}%"></span></div><small style="color:#819188">${pct}% от цели</small><form class="goal-form" id="saveGoalForm"><input id="savedAmount" type="number" min="0" step=".01" placeholder="Добавить накопления" required><button>Добавить</button></form></div><p class="fineprint">Указывайте фактическую сумму накоплений. VELORA не перемещает деньги между банковскими счетами.</p></section>`;$('saveGoalForm').onsubmit=e=>{e.preventDefault();state.saved+=Math.max(0,Number($('savedAmount').value));save();showGoals();toast('Прогресс обновлён')}}
function periodLabel(p){return p==='weekly'?'Еженедельно':p==='yearly'?'Ежегодно':'Ежемесячно'}
render();
