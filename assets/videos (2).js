/* videos.js — يضيف زرار «شاهد الشرح» من tools/videos.json
 يظهر بس لو youtube_id مش فاضي. لو حابب تشوف الشكل قبل الفيديوهات: ?video-demo=1 */
(function () {
 var SRC = document.currentScript && document.currentScript.src;
 var JSON_URL = new URL('../tools/videos.json', SRC).href;
 var DEMO = /[?&]video-demo=1/.test(location.search);
 var LANG = ((document.documentElement.getAttribute('lang') || 'ar') + '').toLowerCase().indexOf('en') === 0 ? 'en' : 'ar';
 var LABEL = LANG === 'en' ? 'Watch the walkthrough' : 'شاهد الشرح';
 var CSS = '.watch{display:inline-flex;align-items:center;gap:7px;margin-top:12px;padding:8px 14px;border-radius:8px;' +
 'border:1px solid var(--gold,#B08A3E);color:var(--gold,#B08A3E);font-weight:600;font-size:14px;text-decoration:none;background:transparent}' +
 '.watch:hover{background:var(--gold,#B08A3E);color:#141414}' +
 '.watch.hero-w{margin-top:18px}' +
 '.cd .watch{font-size:13px;padding:6px 12px}' +
 '.card .watch,.tcard .watch{align-self:flex-start;width:auto;margin-top:10px;font-size:13px;padding:7px 14px}' +
 '.hero .watch,.ph .watch{align-self:flex-start}';

 function style() {
 var s = document.createElement('style');
 s.textContent = CSS;
 document.head.appendChild(s);
 }
 function btn(id, label, cls) {
 var a = document.createElement('a');
 a.className = 'watch' + (cls ? ' ' + cls : '');
 a.href = id ? 'https://www.youtube.com/watch?v=' + encodeURIComponent(id) : '#';
 a.target = '_blank'; a.rel = 'noopener';
 a.setAttribute('data-video', id || 'demo');
 a.innerHTML = ' ▶ ' + (label || LABEL);
 return a;
 }
 function dirOf(p) { var i = p.lastIndexOf('/'); return i < 0 ? '' : p.slice(0, i); }

 // الفيديو بيظهر بس لو ميعاد النشر عدّى وفعلًا بقى متاح (مش private)
 function isPublic(id) {
 return new Promise(function (res) {
 var done = false, im = new Image();
 var t = setTimeout(function () { if (!done) { done = true; res(false); } }, 4000);
 im.onload = function () { if (!done) { done = true; clearTimeout(t); res(im.naturalWidth >= 300); } };
 im.onerror = function () { if (!done) { done = true; clearTimeout(t); res(false); } };
 im.src = 'https://i.ytimg.com/vi/' + encodeURIComponent(id) + '/hqdefault.jpg?cb=' + Date.now();
 });
 }
 function gate(e) {
 if (!e || !e.youtube_id) return Promise.resolve(false);
 if (DEMO) return Promise.resolve(true);
 if (e.publishAt) {
 var at = Date.parse(e.publishAt);
 if (!isNaN(at) && Date.now() < at) return Promise.resolve(false);
 return isPublic(e.youtube_id);
 }
 return Promise.resolve(true);
 }

 var EMBEDDED = {"updated":"2027-01-02","note":"youtube_id فاضي = مفيش زرار. حط الـid بس وهو يظهر لوحده.","tools":[{"slug":"deadlines","file":"tools/deadlines.html","title":"مواعيد الإقرارات الضريبية","youtube_id":"","key":"deadlines"},{"slug":"salary","file":"tools/salary.html","title":"حاسبة المرتب والتأمينات","youtube_id":"","key":"salary"},{"slug":"project","file":"tools/project.html","title":"تقييم المشروعات الاستثمارية","youtube_id":"","key":"project"},{"slug":"depreciation","file":"tools/depreciation.html","title":"جداول الإهلاك","youtube_id":"","key":"depreciation"},{"slug":"taxes","file":"tools/taxes.html","title":"حاسبات الضرائب","youtube_id":"Qj4FYR1a_GQ","key":"taxes","publishAt":"2027-01-11T00:00:00+02:00"},{"slug":"library","file":"tools/library.html","title":"بحث المكتبة المحاسبية","youtube_id":"-gaF0G6_F1Y","key":"library","publishAt":"2027-01-18T00:00:00+02:00"},{"slug":"invoice","file":"tools/invoice.html","title":"فحص الفواتير الإلكترونية","youtube_id":"jmGSiVmRhVQ","key":"invoice","publishAt":"2027-01-02T00:00:00+02:00"},{"slug":"zakat","file":"tools/zakat.html","title":"حاسبة الزكاة","youtube_id":"t-7L4WZ0Nng","key":"zakat","publishAt":"2027-01-14T00:00:00+02:00"},{"slug":"audit-sim","file":"tools/audit-sim.html","title":"محاكي المراجعة","youtube_id":"","key":"audit-sim"},{"slug":"taqfeet","file":"tools/taqfeet.html","title":"تفقيط المبلغ","youtube_id":"bFN1SSqfEPQ","key":"taqfeet","publishAt":"2027-01-10T00:00:00+02:00"},{"slug":"loan","file":"tools/loan.html","title":"حاسبة القروض","youtube_id":"DSSmkCQ7pNY","key":"loan","publishAt":"2027-01-05T00:00:00+02:00"},{"slug":"breakeven","file":"tools/breakeven.html","title":"نقطة التعادل","youtube_id":"","key":"breakeven"},{"slug":"journal","file":"tools/journal.html","title":"مساعد القيود","youtube_id":"iUU5orZjFvg","key":"journal","publishAt":"2027-01-04T00:00:00+02:00"},{"slug":"aging","file":"tools/aging.html","title":"أعمار الديون","youtube_id":"JW4jDdSRUnw","key":"aging","publishAt":"2027-01-15T00:00:00+02:00"},{"slug":"landed-cost","file":"tools/landed-cost.html","title":"تكلفة الشحنة","youtube_id":"6khPoJD6Jr4","key":"landed-cost","publishAt":"2027-01-17T00:00:00+02:00"},{"slug":"materiality","file":"tools/materiality.html","title":"الأهمية النسبية","youtube_id":"MHG_6wHy25w","key":"materiality","publishAt":"2027-01-06T00:00:00+02:00"},{"slug":"ratios","file":"tools/ratios.html","title":"تحليل النسب المالية","youtube_id":"P23BENWT8dg","key":"ratios","publishAt":"2027-01-07T00:00:00+02:00"},{"slug":"feasibility","file":"tools/feasibility.html","title":"مؤشرات دراسة الجدوى","youtube_id":"","key":"feasibility"},{"slug":"pricing","file":"tools/pricing.html","title":"التسعير والخصم","youtube_id":"p2EDiSlRrCM","key":"pricing","publishAt":"2027-01-20T00:00:00+02:00"},{"slug":"sampling","file":"tools/sampling.html","title":"عينات المراجعة","youtube_id":"f3ixDETWfgs","key":"sampling","publishAt":"2027-01-09T00:00:00+02:00"},{"slug":"compare-offers","file":"tools/compare-offers.html","title":"مقارنة عرضين","youtube_id":"","key":"compare-offers"},{"slug":"journal-check","file":"tools/journal-check.html","title":"فحص قيود اليومية","youtube_id":"Ee6fJjn6p-Y","key":"journal-check","publishAt":"2027-01-03T00:00:00+02:00"},{"slug":"benford","file":"tools/benford.html","title":"تحليل بنفورد","youtube_id":"","key":"benford"},{"slug":"reconcile","file":"tools/reconcile.html","title":"مطابقة ملفين","youtube_id":"FvOXO6u1OPM","key":"reconcile","publishAt":"2027-01-08T00:00:00+02:00"},{"slug":"clean-data","file":"tools/clean-data.html","title":"تنظيف البيانات","youtube_id":"","key":"clean-data"},{"slug":"vendors","file":"tools/vendors.html","title":"فحص الموردين","youtube_id":"vVwtnn7QgbE","key":"vendors","publishAt":"2027-01-13T00:00:00+02:00"},{"slug":"trial-balance","file":"tools/trial-balance.html","title":"تحليل الميزان","youtube_id":"VpaMUJcAaXA","key":"trial-balance","publishAt":"2027-01-12T00:00:00+02:00"},{"slug":"audit-opinion","file":"tools/audit-opinion.html","title":"مساعد رأي المراجع","youtube_id":"","key":"audit-opinion"},{"slug":"interest","file":"tools/interest.html","title":"الفائدة","youtube_id":"xKnwfVDjugE","key":"interest","publishAt":"2027-01-16T00:00:00+02:00"},{"slug":"percent-change","file":"tools/percent-change.html","title":"نسبة التغير","youtube_id":"0GcCJDmYDwc","key":"percent-change","publishAt":"2027-01-19T00:00:00+02:00"},{"slug":"vat-return","file":"tools/vat-return.html","title":"إقرار القيمة المضافة الشهري","youtube_id":"UxAIYSiUObw","key":"vat-return","publishAt":"2027-01-21T00:00:00+02:00"}],"extensions":[{"id":"tax-portal","file":"tools/tax-portal.html","title":"أدوات المهدي — بوابة الضرائب","youtube_id":"Vb53t8_L9zA","match":"بوابة الضرائب"},{"id":"eta-invoices","file":"nizam/eta-invoices.html","title":"أدوات المهدي — تنزيل الفواتير الإلكترونية","youtube_id":"_A4XPKhCrB8","match":"تنزيل الفواتير"}],"programs":[{"key":"erp-overview","title":"نظرة عامة على نظام الصفوة","match":"","youtube_id":""},{"key":"erp-ocr","title":"صورة الفاتورة تبقى قيد","match":"صورة الفاتورة","youtube_id":"CEnCyUkbcrY","publishAt":"2027-01-02T18:00:00+02:00"},{"key":"erp-aging","title":"أرصدة العملاء وأعمار الديون","match":"أعمار الديون","youtube_id":""},{"key":"erp-deadlines","title":"مواعيد ضريبية لكل عميل","match":"مواعيد ضريبية","youtube_id":""},{"key":"erp-log","title":"سجل تغييرات","match":"سجل تغييرات","youtube_id":"poONZXa2eqU","publishAt":"2027-01-03T18:00:00+02:00"},{"key":"erp-invoice","title":"فاتورة عربية كاملة","match":"فاتورة عربية","youtube_id":"jW9Z77FYNl4","publishAt":"2027-01-04T18:00:00+02:00"},{"key":"erp-expenses","title":"المصروفات وفواتير الشراء في مكان واحد","match":"المصروفات وفواتير الشراء","youtube_id":"FX47hvoVNy8","publishAt":"2027-01-05T18:00:00+02:00"},{"key":"erp-vat","title":"إقرار ض.ق.م","match":"القيمة المضافة","youtube_id":"jT8SHRGaHJQ","publishAt":"2027-01-06T18:00:00+02:00"},{"key":"erp-reports","title":"تقارير","match":"","youtube_id":""},{"key":"erp-portal","title":"بوابة عميل","match":"بوابة عميل","youtube_id":"Q8g3JZeT-iw","publishAt":"2027-01-08T18:00:00+02:00"},{"key":"erp-trial-balance","title":"ميزان المراجعة","match":"ميزان المراجعة","youtube_id":"SG0147O8YqM","publishAt":"2027-01-07T18:00:00+02:00"}]};
 (window.fetch ? fetch(JSON_URL, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function () { return EMBEDDED; }) : Promise.resolve(EMBEDDED)).then(function (data) {
 style();
 var here = location.pathname.replace(/\/$/, '/index.html');
 var page = here.replace(/^\/+/, '');
 if (page.indexOf('site-preview/') === 0) page = page.slice('site-preview/'.length);
 var all = (data.tools || []).concat(data.extensions || []);

 // 1) كارت الأداة في صفحة الأدوات
 var cards = document.querySelectorAll('a.card[href], a.tcard[href]');
 if (cards.length) {
 Array.prototype.forEach.call(cards, function (card) {
 var href = card.getAttribute('href') || '';
 var slug = href.replace(/^.*\//, '').replace(/\.html.*$/, '');
 var dir = dirOf(page);
 var enPage = page.indexOf('en/') === 0;
 var match = null;
 for (var i = 0; i < all.length; i++) {
 var t = all[i];
 if (!t.file) continue;
 var tf = t.file.replace(/^.*\//, '').replace(/\.html$/, '');
 if (tf !== slug) continue;
 if (enPage || dirOf(t.file) === dir) { match = t; break; }
 }
 if (!match) return;
 if (!match.youtube_id && !DEMO) return;
 if (card.querySelector('.watch')) return;
 gate(match).then(function (ok) { if (ok && !card.querySelector('.watch')) card.appendChild(btn(match.youtube_id)); });
 });
 }

 // 2) صفحة الأداة نفسها
 var entry = null;
 var pageSlug = page.replace(/^.*\//, '').replace(/\.html$/, '');
 for (var j = 0; j < all.length; j++) {
 if (!all[j].file) continue;
 if (all[j].file === page) { entry = all[j]; break; }
 if (page.indexOf('en/') === 0 && all[j].file.replace(/^.*\//, '').replace(/\.html$/, '') === pageSlug) { entry = all[j]; break; }
 }
 if (entry && (entry.youtube_id || DEMO)) {
 gate(entry).then(function (ok) {
 if (!ok) return;
 var hero = document.querySelector('.hero p') || document.querySelector('.ph p');
 if (hero && !document.querySelector('.hero .watch, .ph .watch')) {
 hero.parentNode.insertBefore(btn(entry.youtube_id, null, 'hero-w'), hero.nextSibling);
 }
 });
 }

 // 3) أقسام البرامج في /nizam/ — بالمطابقة على نص العنوان (match)
 var cds = document.querySelectorAll('.gr.small .cd');
 var progs = data.programs || [];
 if (cds.length && progs.length) {
 Array.prototype.forEach.call(cds, function (cd) {
 var h = cd.querySelector('h3');
 var txt = h ? h.textContent.replace(/\s+/g, ' ').trim() : '';
 if (!txt) return;
 var p = null;
 for (var k = 0; k < progs.length; k++) {
 var m = progs[k].match;
 if (m && txt.indexOf(m) >= 0) { p = progs[k]; break; }
 }
 if (!p || (!p.youtube_id && !DEMO) || cd.querySelector('.watch')) return;
 gate(p).then(function (ok) { if (ok && !cd.querySelector('.watch')) cd.appendChild(btn(p.youtube_id)); });
 });
 }

 // 4) بلوك الإمتدادات في /nizam/ — الزرار جنب زرار التحميل
 (data.extensions || []).forEach(function (ex) {
 if (!ex.match || (!ex.youtube_id && !DEMO)) return;
 var nodes = document.querySelectorAll('h2, a[download]');
 var active = false, dl = null;
 for (var i = 0; i < nodes.length; i++) {
 var n = nodes[i];
 if (n.tagName === 'H2') { active = n.textContent.replace(/\s+/g, ' ').indexOf(ex.match) >= 0; continue; }
 if (active && !dl) dl = n;
 }
 if (dl && dl.parentNode && !dl.parentNode.querySelector('.watch')) {
 gate(ex).then(function (ok) { if (ok && dl.parentNode && !dl.parentNode.querySelector('.watch')) dl.parentNode.appendChild(btn(ex.youtube_id)); });
 }
 });
 }).catch(function () { /* لو الملف مش موجود، مفيش حاجة تحصل */ });
})();
