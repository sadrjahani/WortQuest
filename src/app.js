
const $=id=>document.getElementById(id), read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{$('status').textContent+='\nذخیره محلی در این مرورگر در دسترس نیست.'}};let words=read('wq_words',[]),hist=read('wq_hist',{}),queue=[],i=0,score=0,locked=false,mode='fa';const shuffle=a=>{a=[...a];for(let j=a.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[a[j],a[k]]=[a[k],a[j]]}return a},key=w=>w.adjId?'wq-grammar-adj:'+w.adjId:w.w.toLowerCase(),norm=s=>s.trim().normalize('NFC').toLowerCase().replace(/\s+/g,' '),base=w=>w.w.replace(/^(der|die|das)\s+/i,'').split(/[,;(]/)[0].trim();
const translations={"مدیریت واژه‌ها": ["Vocabulary library", "Wortschatz verwalten"], "تمرین کوتاه آلمانی، با واژه‌های خودت": ["Short German practice with your own words", "Kurze Deutschübungen mit eigenen Wörtern"], "فایل واژگان": ["Vocabulary files", "Wortschatzdateien"], "نمونه NVV": ["NVV examples", "NVV-Beispiele"], "◐ روشن / تاریک": ["◐ Light / dark", "◐ Hell / dunkel"], "پشتیبان پیشرفت": ["Export backup", "Sicherung exportieren"], "بازیابی": ["Restore backup", "Sicherung wiederherstellen"], "واژه‌های نمونه": ["Sample words", "Beispielwörter"], "پاک کردن واژه‌های واردشده": ["Clear imported words", "Importierte Wörter löschen"], "درس": ["Lesson", "Lektion"], "نوع بازی": ["Game mode", "Spielmodus"], "تعداد": ["Questions", "Fragen"], "فقط اشتباهات قبلی": ["Previous mistakes only", "Nur frühere Fehler"], "شروع بازی": ["Start game", "Spiel starten"], "بعدی": ["Next", "Weiter"], "🔊 تلفظ": ["🔊 Pronunciation", "🔊 Aussprache"], "همه درس‌ها": ["All lessons", "Alle Lektionen"], "روز متوالی": ["Day streak", "Tage in Folge"], "تمرین امروز": ["Today’s practice", "Heute geübt"], "نمایش پاسخ": ["Show answer", "Antwort anzeigen"], "بلدم": ["I know it", "Gewusst"], "نیاز به مرور": ["Review needed", "Wiederholen"], "پاسخ": ["Answer", "Antwort"], "بررسی": ["Check", "Prüfen"], "✓ درست": ["✓ Correct", "✓ Richtig"], "✗ نیاز به مرور": ["✗ Review needed", "✗ Wiederholen"], "فارسی": ["Persian", "Persisch"], "از اول": ["Reset", "Neu beginnen"], "جفت کارت‌ها را پیدا کن": ["Find matching cards", "Finde die Kartenpaare"], "کلمه و معنی را انتخاب کن": ["Match word and meaning", "Wort und Bedeutung zuordnen"], "تمام شد!": ["Finished!", "Fertig!"], "🔊 گوش کن و بنویس": ["🔊 Listen and type", "🔊 Hören und schreiben"], "واژه مناسب پیدا نشد. درس دیگری انتخاب کن یا نمونه NVV را بارگذاری کن.": ["No eligible words. Choose another lesson or load NVV examples.", "Keine passenden Wörter. Andere Lektion oder NVV-Beispiele wählen."], "فایل Excel خود را وارد کن یا با واژه‌های نمونه شروع کن.": ["Import Excel or start with sample words.", "Excel importieren oder mit Beispielwörtern starten."], "واژه‌های نمونه آماده‌اند.": ["Sample words are ready.", "Beispielwörter sind bereit."], "واژه‌های واردشده پاک شوند؟": ["Clear imported words?", "Importierte Wörter löschen?"], "جایگزینی داده‌های فعلی؟": ["Replace current data?", "Aktuelle Daten ersetzen?"], "فایل پشتیبان معتبر نیست.": ["Invalid backup.", "Ungültige Sicherung."], "NVV از عبارت کامل و برچسب درس نیز تشخیص داده می‌شود. سایر بازی‌های تخصصی ممکن است ستون تکمیلی بخواهند.": ["NVV uses full phrases and lesson tags. Other advanced games may need extra columns.", "NVV nutzt ganze Ausdrücke und Tags. Andere Spiele benötigen ggf. zusätzliche Spalten."], "اطلاعات در مرورگر همین دستگاه ذخیره می‌شود؛ پاک کردن داده‌های مرورگر ممکن است پیشرفت را حذف کند. تلفظ به صدای آلمانی نصب‌شده در مرورگر یا سیستم وابسته است. فایل‌ها به سرور ارسال نمی‌شوند.": ["Data stays in this browser. Clearing browser data may erase progress. Pronunciation depends on installed German voices. Files are not uploaded.", "Daten bleiben im Browser. Löschen der Browserdaten kann Fortschritt entfernen. Aussprache benötigt deutsche Stimmen. Dateien werden nicht hochgeladen."], "آلمانی ← معنی فارسی": ["German → Persian", "Deutsch → Persisch"], "فارسی ← کلمه آلمانی": ["Persian → German", "Persisch → Deutsch"], "تعریف آلمانی": ["German definition", "Deutsche Definition"], "مترادف": ["Synonym", "Synonyme finden"], "آرتیکل": ["Article", "Artikeltraining"], "جای خالی": ["Fill the gap", "Lückentext"], "فلش‌کارت": ["Flashcards", "Lernkarten"], "تایپ کلمه آلمانی": ["Typing", "Tippen"], "تطبیق کلمات": ["Matching", "Wörter zuordnen"], "کارت حافظه": ["Memory", "Gedächtnisspiel"], "حروف به‌هم‌ریخته": ["Scramble", "Buchstabensalat"], "حدس کلمه": ["Guess the word", "Wort erraten"], "شنیدن و تایپ": ["Listen & type", "Hören und tippen"], "جمله‌سازی": ["Sentence builder", "Satzbau"], "چالش سرعت": ["Speed challenge", "Tempo-Challenge"], "متضاد": ["Antonym", "Gegenteile finden"], "Kollokationen": ["Kollokationen", "Kollokationen"], "Nomen-Verb-Verbindungen": ["Nomen-Verb-Verbindungen", "Nomen-Verb-Verbindungen"], "حرف اضافه": ["Preposition training", "Präpositionstraining"], "خانواده کلمات": ["Word family", "Wortfamilie"], "جمع اسم‌ها": ["Plural", "Pluralbildung"], "صرف صفت": ["Adjective endings", "Adjektivendungen"], "اصلاح جمله": ["Error detective", "Fehler finden"], "مرور زمان‌بندی‌شده": ["Scheduled review", "Gezielte Wiederholung"]};let lang=read("wq_lang","en");function tr(t){return lang==="fa"?t:(translations[t]?.[lang==="en"?0:1]||t)}
const activity=read('wq_activity',{});function localDay(d=new Date()){return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')}
function updateDashboard(){let all=Object.values(hist),today=activity[localDay()]||{},streak=0,d=new Date();if(!activity[localDay(d)])d.setDate(d.getDate()-1);while(activity[localDay(d)]?.attempts){streak++;d.setDate(d.getDate()-1)}let box=$('dashboard');box.replaceChildren();for(let [label,value] of [[ux('پاسخ‌های ثبت‌شده','Answers recorded','Erfasste Antworten'),all.reduce((a,h)=>a+(h.attempts||0),0)],[ux('پاسخ‌های درست','Correct answers','Richtige Antworten'),all.reduce((a,h)=>a+(h.correct||0),0)],['روز متوالی',streak],['تمرین امروز',today.attempts||0]]){let el=document.createElement('div');let b=document.createElement('strong');b.textContent=value;let sm=document.createElement('small');sm.textContent=tr(label);el.append(b,sm);box.append(el)}let week=document.createElement('div');week.className='week';for(let j=6;j>=0;j--){let date=new Date();date.setDate(date.getDate()-j);let n=activity[localDay(date)]?.attempts||0;let item=document.createElement('span');item.textContent=date.toLocaleDateString(lang==='fa'?'fa-IR':lang==='de'?'de-DE':'en-GB',{weekday:'short'})+' '+n;week.append(item)}box.append(week)}
const sampleNames=new Set(['نمونه','Präpositionen demo','Kollokationen demo','NVV demo','Pluralbildung · Beispiele','Wortfamilien · Beispiele','Fehler finden · Beispiele']);
let readyWords=__READY_WORDS__;function sourceOf(w){return w.sourceType==='library'?'library':isPractice(w)?'practice':'personal'}
function isPractice(w){return w.sourceType==='practice'||(!w.sourceType&&sampleNames.has(w.l))}
const LESSON_MOVES={"wq-sprechen-gespraech":{"b2-freundschaft-bekanntschaften":3,"b2-freundschaft-vertrauen":2,"b2-freundschaft-lebensphasen":3,"b2-freundschaft-kommunikation":5,"b2-freundschaft-netzwerke":2,"b2-arbeitswelt-aufgabenbereiche":2,"b2-arbeitswelt-kommunikation":8,"b2-arbeitswelt-arbeitsbedingungen":3,"b2-arbeitswelt-arbeitsverhaeltnis":1,"b2-medien-mediennutzung":2,"b2-medien-nachrichten":4,"b2-medien-lesen":3,"b2-medien-unterhaltung":3,"b2-medien-medienkompetenz":5,"b2-bildung-zukunftsplaene":2,"b2-bildung-berufswahl":2,"b2-bildung-auslandserfahrungen":2,"b2-bildung-persoenliche-entwicklung":1,"b2-koerperbewusstsein-aussehen-koerperwahrnehmung":2,"b2-koerperbewusstsein-schoenheitsideale":3,"b2-koerperbewusstsein-mode-stil":1,"b2-koerperbewusstsein-bewegung-wohlbefinden":4,"b2-koerperbewusstsein-selbstbild-selbstvertrauen":8,"b2-stadtleben-staedtereisen-sehenswuerdigkeiten":1,"b2-stadtleben-verkehr-mobilitaet":1,"b2-stadtleben-kultur-freizeit":3,"b2-stadtleben-stadtentwicklung-lebensqualitaet":1,"b2-partnerschaft-familie-partnerschaft-beziehungsformen":3,"b2-partnerschaft-familie-familie-familienmodelle":1,"b2-partnerschaft-familie-zusammenleben-alltag":2,"b2-partnerschaft-familie-gefuehle-beduerfnisse-konflikte":3,"b2-partnerschaft-familie-fernbeziehungen-interkulturelle-familien":1,"b2-ernaehrung-lebensstil-lebensmittel-essgewohnheiten":2,"b2-ernaehrung-lebensstil-konsumverhalten-werbung":4,"b2-ernaehrung-lebensstil-nachhaltigkeit-lebensmittelverschwendung":2,"b2-studium-hochschule-hochschulsystem-studiengaenge":1,"b2-studium-hochschule-studienwahl-bewerbung-zulassung":6,"b2-studium-hochschule-lehrveranstaltungen-studienalltag":7,"b2-studium-hochschule-wissenschaftliches-arbeiten-pruefungen":1,"b2-studium-hochschule-studienfinanzierung-studentisches-leben":1,"b2-service-dienstleistungen-dienstleistungen-serviceangebote":1,"b2-service-dienstleistungen-kundenberatung-kundenzufriedenheit":2,"b2-service-dienstleistungen-bestellungen-vertraege-bezahlung":1,"b2-service-dienstleistungen-beschwerden-reklamationen-rueckgabe":3,"b2-service-dienstleistungen-informationsdienste-digitale-services":1},"wq-sprechen-struktur":{"b2-freundschaft-bekanntschaften":1,"b2-freundschaft-vertrauen":1,"b2-freundschaft-lebensphasen":1,"b2-freundschaft-kommunikation":2,"b2-freundschaft-netzwerke":1,"b2-arbeitswelt-arbeitsbedingungen":2,"b2-medien-medienkompetenz":1,"b2-bildung-zukunftsplaene":4,"b2-bildung-ausbildung":2,"b2-bildung-berufswahl":2,"b2-bildung-auslandserfahrungen":1,"b2-koerperbewusstsein-aussehen-koerperwahrnehmung":1,"b2-koerperbewusstsein-mode-stil":1,"b2-stadtleben-verkehr-mobilitaet":2,"b2-stadtleben-stadtentwicklung-lebensqualitaet":1,"b2-partnerschaft-familie-familie-familienmodelle":1,"b2-partnerschaft-familie-zusammenleben-alltag":3,"b2-partnerschaft-familie-gefuehle-beduerfnisse-konflikte":2,"b2-partnerschaft-familie-fernbeziehungen-interkulturelle-familien":2,"b2-ernaehrung-lebensstil-ernaehrungsformen":1,"b2-ernaehrung-lebensstil-konsumverhalten-werbung":3,"b2-ernaehrung-lebensstil-nachhaltigkeit-lebensmittelverschwendung":2,"b2-studium-hochschule-lehrveranstaltungen-studienalltag":1,"b2-studium-hochschule-studienfinanzierung-studentisches-leben":1,"b2-service-dienstleistungen-dienstleistungen-serviceangebote":1,"b2-service-dienstleistungen-bestellungen-vertraege-bezahlung":2,"b2-service-dienstleistungen-informationsdienste-digitale-services":1},"wq-grammatik-praeposition":{"b2-freundschaft-bekanntschaften":6,"b2-freundschaft-vertrauen":2,"b2-freundschaft-lebensphasen":9,"b2-freundschaft-kommunikation":7,"b2-freundschaft-netzwerke":3,"b2-arbeitswelt-aufgabenbereiche":4,"b2-arbeitswelt-bueroorganisation":2,"b2-arbeitswelt-kommunikation":9,"b2-arbeitswelt-arbeitsbedingungen":2,"b2-medien-mediennutzung":1,"b2-medien-nachrichten":5,"b2-medien-lesen":5,"b2-medien-unterhaltung":3,"b2-medien-medienkompetenz":3,"b2-bildung-ausbildung":1,"b2-bildung-berufswahl":1,"b2-bildung-auslandserfahrungen":1,"b2-bildung-persoenliche-entwicklung":2,"b2-koerperbewusstsein-aussehen-koerperwahrnehmung":3,"b2-koerperbewusstsein-schoenheitsideale":3,"b2-koerperbewusstsein-mode-stil":2,"b2-koerperbewusstsein-bewegung-wohlbefinden":3,"b2-koerperbewusstsein-selbstbild-selbstvertrauen":1,"b2-stadtleben-stadtteile-wohnumfeld":2,"b2-stadtleben-staedtereisen-sehenswuerdigkeiten":2,"b2-stadtleben-verkehr-mobilitaet":2,"b2-stadtleben-kultur-freizeit":1,"b2-stadtleben-stadtentwicklung-lebensqualitaet":2,"b2-partnerschaft-familie-partnerschaft-beziehungsformen":3,"b2-partnerschaft-familie-familie-familienmodelle":4,"b2-partnerschaft-familie-zusammenleben-alltag":2,"b2-partnerschaft-familie-gefuehle-beduerfnisse-konflikte":2,"b2-partnerschaft-familie-fernbeziehungen-interkulturelle-familien":1,"b2-ernaehrung-lebensstil-lebensmittel-essgewohnheiten":2,"b2-ernaehrung-lebensstil-ernaehrungsformen":3,"b2-ernaehrung-lebensstil-lebensmittelproduktion-herkunft":2,"b2-ernaehrung-lebensstil-konsumverhalten-werbung":1,"b2-studium-hochschule-studienwahl-bewerbung-zulassung":3,"b2-studium-hochschule-lehrveranstaltungen-studienalltag":3,"b2-studium-hochschule-wissenschaftliches-arbeiten-pruefungen":4,"b2-studium-hochschule-studienfinanzierung-studentisches-leben":2,"b2-service-dienstleistungen-dienstleistungen-serviceangebote":1,"b2-service-dienstleistungen-kundenberatung-kundenzufriedenheit":1,"b2-service-dienstleistungen-bestellungen-vertraege-bezahlung":1,"b2-service-dienstleistungen-informationsdienste-digitale-services":1},"wq-grammatik-nvv":{"demo-b2-uni-nvv":8,"b2-freundschaft-bekanntschaften":5,"b2-freundschaft-vertrauen":2,"b2-freundschaft-kommunikation":5,"b2-freundschaft-netzwerke":2,"b2-arbeitswelt-aufgabenbereiche":2,"b2-arbeitswelt-bueroorganisation":4,"b2-arbeitswelt-kommunikation":6,"b2-arbeitswelt-arbeitsbedingungen":1,"b2-arbeitswelt-arbeitsverhaeltnis":3,"b2-medien-mediennutzung":2,"b2-medien-nachrichten":4,"b2-medien-lesen":3,"b2-medien-unterhaltung":3,"b2-medien-medienkompetenz":4,"b2-bildung-zukunftsplaene":1,"b2-bildung-berufswahl":1,"b2-bildung-persoenliche-entwicklung":2,"b2-koerperbewusstsein-schoenheitsideale":1,"b2-koerperbewusstsein-selbstbild-selbstvertrauen":1,"b2-stadtleben-verkehr-mobilitaet":1,"b2-stadtleben-kultur-freizeit":1,"b2-stadtleben-stadtentwicklung-lebensqualitaet":2,"b2-partnerschaft-familie-zusammenleben-alltag":1,"b2-partnerschaft-familie-gefuehle-beduerfnisse-konflikte":1,"b2-ernaehrung-lebensstil-konsumverhalten-werbung":2,"b2-studium-hochschule-studienwahl-bewerbung-zulassung":4,"b2-studium-hochschule-lehrveranstaltungen-studienalltag":15,"b2-studium-hochschule-wissenschaftliches-arbeiten-pruefungen":6,"b2-studium-hochschule-studienfinanzierung-studentisches-leben":3,"b2-service-dienstleistungen-dienstleistungen-serviceangebote":1,"b2-service-dienstleistungen-kundenberatung-kundenzufriedenheit":2,"b2-service-dienstleistungen-bestellungen-vertraege-bezahlung":2,"b2-service-dienstleistungen-beschwerden-reklamationen-rueckgabe":2,"b2-service-dienstleistungen-informationsdienste-digitale-services":1},"wq-verbraucher-vertraege":{"b2-service-dienstleistungen-bestellungen-vertraege-bezahlung":23},"wq-verbraucher-beratung":{"b2-service-dienstleistungen-dienstleistungen-serviceangebote":27,"b2-service-dienstleistungen-kundenberatung-kundenzufriedenheit":11,"b2-service-dienstleistungen-beschwerden-reklamationen-rueckgabe":16,"b2-service-dienstleistungen-informationsdienste-digitale-services":17},"wq-verbraucher-konsum":{"b2-ernaehrung-lebensstil-lebensmittel-essgewohnheiten":19,"b2-ernaehrung-lebensstil-konsumverhalten-werbung":22},"wq-unterwegs-verkehr":{"b2-stadtleben-stadtteile-wohnumfeld":25,"b2-stadtleben-verkehr-mobilitaet":18},"wq-unterwegs-reisen":{"b2-bildung-auslandserfahrungen":17,"b2-stadtleben-staedtereisen-sehenswuerdigkeiten":24,"b2-stadtleben-kultur-freizeit":14},"wq-unterwegs-umwelt":{"b2-stadtleben-stadtentwicklung-lebensqualitaet":20,"b2-ernaehrung-lebensstil-lebensmittelproduktion-herkunft":20,"b2-ernaehrung-lebensstil-nachhaltigkeit-lebensmittelverschwendung":27},"wq-beruf-einstieg":{"b2-bildung-zukunftsplaene":11,"b2-bildung-ausbildung":12,"b2-bildung-berufswahl":16,"b2-bildung-persoenliche-entwicklung":11},"wq-beruf-alltag":{"b2-arbeitswelt-aufgabenbereiche":41,"b2-arbeitswelt-bueroorganisation":33,"b2-arbeitswelt-kommunikation":21},"wq-beruf-bedingungen":{"b2-arbeitswelt-arbeitsbedingungen":30,"b2-arbeitswelt-arbeitsverhaeltnis":28},"wq-menschen-kontakte":{"b2-freundschaft-bekanntschaften":21,"b2-freundschaft-vertrauen":37},"wq-menschen-konflikte":{"b2-freundschaft-kommunikation":25,"b2-partnerschaft-familie-gefuehle-beduerfnisse-konflikte":17},"wq-menschen-familie":{"b2-freundschaft-lebensphasen":24,"b2-partnerschaft-familie-partnerschaft-beziehungsformen":17,"b2-partnerschaft-familie-familie-familienmodelle":20,"b2-partnerschaft-familie-zusammenleben-alltag":6,"b2-partnerschaft-familie-fernbeziehungen-interkulturelle-familien":18},"wq-medien-digital":{"b2-freundschaft-netzwerke":20,"b2-medien-mediennutzung":28,"b2-medien-medienkompetenz":26},"wq-medien-nachrichten":{"b2-medien-nachrichten":30},"wq-medien-kultur":{"b2-medien-lesen":30,"b2-medien-unterhaltung":36},"wq-gesundheit-bewegung":{"b2-koerperbewusstsein-bewegung-wohlbefinden":25,"b2-ernaehrung-lebensstil-ernaehrungsformen":24},"wq-gesundheit-auftreten":{"b2-koerperbewusstsein-aussehen-koerperwahrnehmung":11,"b2-koerperbewusstsein-schoenheitsideale":12,"b2-koerperbewusstsein-mode-stil":15,"b2-koerperbewusstsein-selbstbild-selbstvertrauen":6},"wq-lernen-organisation":{"b2-studium-hochschule-hochschulsystem-studiengaenge":44,"b2-studium-hochschule-studienwahl-bewerbung-zulassung":68},"wq-lernen-lehre":{"demo-b2-uni-kollokationen":8,"demo-b2-uni-lesen-1":8,"demo-b2-uni-studium":5,"demo-b2-uni-unterricht":7,"demo-b2-uni-grundwortschatz":6,"demo-b2-uni-erweitert":7,"b2-studium-hochschule-lehrveranstaltungen-studienalltag":93,"b2-studium-hochschule-wissenschaftliches-arbeiten-pruefungen":70},"wq-lernen-leben":{"b2-studium-hochschule-studienfinanzierung-studentisches-leben":54}};
moveSavedSelection();
const savedSelection=read('wq_selected',null),isNewLearner=savedSelection===null&&read('wq_hist',null)===null;let source=read('wq_source','library'),selected=new Set(Array.isArray(savedSelection)?savedSelection:[]);words=words.filter(w=>w.sourceType!=='library').concat(readyWords);applyEdits(words,read('wq_edits',{}));if(source==='library'&&(!Array.isArray(savedSelection)||(selected.size>0&&![...selected].some(l=>readyWords.some(w=>w.l===l)))))selected=new Set([...new Set(readyWords.map(w=>w.l))].slice(0,4));
const lessonLabels=read('wq_lesson_labels',{});
// Presentation metadata: persistent lesson keys remain unchanged.
const bundledCatalog=[{"lessonKey":"wq-sprechen-gespraech","level":"B2","title":"Sprechen & Schreiben · Meinung & Gespräch","topicOrder":1},{"lessonKey":"wq-sprechen-struktur","level":"B2","title":"Sprechen & Schreiben · Sätze verbinden","topicOrder":1},{"lessonKey":"wq-grammatik-praeposition","level":"B2","title":"Grammatik im Wortschatz · Verben mit Präposition","topicOrder":2},{"lessonKey":"wq-grammatik-nvv","level":"B2","title":"Grammatik im Wortschatz · Nomen-Verb-Verbindungen","topicOrder":2},{"lessonKey":"wq-verbraucher-beratung","level":"B2","title":"Einkaufen & Dienstleistungen · Beratung & Reklamation","topicOrder":3},{"lessonKey":"wq-unterwegs-verkehr","level":"B2","title":"Stadt, Reisen & Umwelt · Verkehr & Wohnumfeld","topicOrder":4},{"lessonKey":"wq-beruf-alltag","level":"B2","title":"Arbeit & Karriere · Arbeitsalltag & Teamarbeit","topicOrder":5},{"lessonKey":"wq-menschen-konflikte","level":"B2","title":"Menschen & Zusammenleben · Gefühle & Konflikte","topicOrder":6},{"lessonKey":"wq-medien-digital","level":"B2","title":"Medien & Digitales · Digitale Welt","topicOrder":7},{"lessonKey":"wq-gesundheit-bewegung","level":"B2","title":"Gesundheit & Selbstbild · Bewegung & Ernährung","topicOrder":8},{"lessonKey":"wq-lernen-lehre","level":"B2","title":"Lernen & Wissenschaft · Lehre & Prüfungen","topicOrder":9}];
let libraryCatalog=new Map(bundledCatalog.map(p=>[p.lessonKey,p]));
function inferredLessonLabel(raw){const level=String(raw).replace(/_/g,' ').match(/\b([ABC][12]\b\+?)/i);return level?level[1].toUpperCase():null;}
function catalogLabel(p){return p.level+' · '+p.title;}
function personalLessonLabel(raw,index){const level=inferredLessonLabel(raw);return [level,index>=0?`Vocabulary ${index+1}`:'Vocabulary'].filter(Boolean).join(' · ');}
function lessonLabel(l){if(l==='wq-grammar-adjective-endings')return tr('صرف صفت');if(l==='نمونه')return tr('واژه‌های نمونه');if(libraryCatalog.has(l))return catalogLabel(libraryCatalog.get(l));if(Object.prototype.hasOwnProperty.call(lessonLabels,l))return lessonLabels[l];if(sampleNames.has(l)||words.some(w=>w.l===l&&sourceOf(w)==='practice'))return l;const names=[...new Set(words.filter(w=>sourceOf(w)==='personal').map(w=>w.l))];return personalLessonLabel(l,names.indexOf(l));}
function eligibleLesson(w){return sourceOf(w)===source&&selected.has(w.l)}


 // BEGIN EDIT POLICIES
// Learner edits are stored apart from the vocabulary, so a data update does not erase them.
const EDITABLE=['en','fa','ex','note','mine'];
function editKey(w){return w.id||w.l+'|'+w.w}
function applyEdits(list,edits){
  for(const w of list){
    const edit=edits&&edits[editKey(w)];
    if(!edit||!edit.values)continue;
    // Literal list: this function runs before later constants are initialised.
    for(const field of ['en','fa','ex','note','mine'])if(typeof edit.values[field]==='string')w[field]=edit.values[field];
  }
  return list;
}
// Changes one word and moves its review cards when the meaning, and with it the card key, changes.
function editWord(word,values,edits,reviews,keyFor){
  const slots=[];
  for(const target of ['en','fa'])for(const direction of ['forward','reverse'])slots.push([target,direction,keyFor(word,target,direction)]);
  const id=editKey(word),original=edits[id]?{...Object.fromEntries(EDITABLE.map(f=>[f,''])),...edits[id].original}:Object.fromEntries(EDITABLE.map(f=>[f,word[f]||'']));
  for(const field of EDITABLE)if(typeof values[field]==='string')word[field]=values[field].trim();
  if(EDITABLE.every(f=>(word[f]||'')===original[f]))delete edits[id];
  else edits[id]={original,values:Object.fromEntries(EDITABLE.map(f=>[f,word[f]||'']))};
  for(const [target,direction,before] of slots){
    const after=keyFor(word,target,direction);
    if(after!==before&&reviews[before]){reviews[after]=reviews[before];delete reviews[before]}
  }
}
function searchText(value){return String(value||'').toLowerCase().normalize('NFC').replace(/ي/g,'ی').replace(/ك/g,'ک').trim()}
function searchWords(list,query,limit){
  const q=searchText(query);
  if(q.length<2)return [];
  const found=[];
  for(const word of list){
    const term=searchText(word.w),bare=term.replace(/^(der|die|das)\s+/,'');
    const rank=bare.startsWith(q)||term.startsWith(q)?0:term.includes(q)?1:searchText(word.en).includes(q)||searchText(word.fa).includes(q)?2:-1;
    if(rank>=0)found.push({word,rank});
  }
  return found.sort((a,b)=>a.rank-b.rank).slice(0,limit).map(x=>x.word);
}
// Words forgotten most often, then those the scheduler rates as difficult.
function hardestWords(list,reviews,target,limit,keyFor){
  const found=[];
  for(const word of list){
    const cards=['forward','reverse'].map(d=>reviews[keyFor(word,target,d)]).filter(Boolean);
    const lapses=cards.reduce((sum,c)=>sum+c.lapses,0),failed=cards.some(c=>c.rating==='again'),difficulty=Math.max(0,...cards.map(c=>c.difficulty));
    if(lapses||failed||difficulty>=7)found.push({word,lapses,failed,difficulty});
  }
  return found.sort((a,b)=>b.lapses-a.lapses||b.failed-a.failed||b.difficulty-a.difficulty).slice(0,limit).map(x=>x.word);
}
// END EDIT POLICIES
// BEGIN REGROUP POLICIES
// Selections saved before 1.9.4 name sections that no longer exist.
function movedSelection(saved,moves){
  const sources=new Set(Object.values(moves).flatMap(counts=>Object.keys(counts)));
  const old=new Set(saved.filter(key=>sources.has(key)));
  if(!old.size)return saved;
  const scores=Object.entries(moves).map(([key,counts])=>{
    const all=Object.values(counts).reduce((a,b)=>a+b,0),hit=Object.entries(counts).reduce((sum,[from,n])=>sum+(old.has(from)?n:0),0);
    return {key,hit,share:hit/all};
  });
  let chosen=scores.filter(x=>x.share>=0.25);
  if(!chosen.length)chosen=[scores.reduce((a,b)=>b.hit>a.hit?b:a)];
  return [...new Set([...saved.filter(key=>!sources.has(key)),...chosen.map(x=>x.key)])];
}
// Map removed public sections to their remaining topic; preserve personal keys.
function reducedSelection(saved,aliases){
  return [...new Set(saved.map(key=>Object.hasOwn(aliases,key)?aliases[key]:key))];
}
// END REGROUP POLICIES
function moveSavedSelection(){
  const saved=read('wq_selected',null);
  if(!Array.isArray(saved))return;
  if(read('wq_source','library')!=='library')return;
  const moved=reducedSelection(movedSelection(saved,LESSON_MOVES),{"wq-verbraucher-vertraege":"wq-verbraucher-beratung","wq-verbraucher-konsum":"wq-verbraucher-beratung","wq-unterwegs-reisen":"wq-unterwegs-verkehr","wq-unterwegs-umwelt":"wq-unterwegs-verkehr","wq-beruf-einstieg":"wq-beruf-alltag","wq-beruf-bedingungen":"wq-beruf-alltag","wq-menschen-kontakte":"wq-menschen-konflikte","wq-menschen-familie":"wq-menschen-konflikte","wq-medien-nachrichten":"wq-medien-digital","wq-medien-kultur":"wq-medien-digital","wq-gesundheit-auftreten":"wq-gesundheit-bewegung","wq-lernen-organisation":"wq-lernen-lehre","wq-lernen-leben":"wq-lernen-lehre"});
  if(JSON.stringify(moved)!==JSON.stringify(saved))save('wq_selected',moved);
}
// BEGIN LIBRARY GROUP POLICIES
// Topic names are presentation metadata; games and storage keep using leaf lesson keys.
function lessonGroups(entries,source){
  const blocks=[],topics=new Map();
  // Catalogue display order is independent of persisted selection and the vocabulary pool.
  const rank=entry=>Number.isSafeInteger(entry.topicOrder)&&entry.topicOrder>=0?entry.topicOrder:Number.MAX_SAFE_INTEGER;
  const ordered=source==='library'?[...entries].sort((a,b)=>rank(a)-rank(b)):entries;
  for(const entry of ordered){
    const parts=entry.label.split('·').map(part=>part.trim().normalize('NFC'));
    if(source==='practice'||parts.length<3||!parts.every(Boolean)||!/^([ABC][12]\+?)$/i.test(parts[0])){
      blocks.push({kind:'lesson',entry});continue;
    }
    const level=parts[0].toUpperCase(),theme=parts[1].replace(/\s+/g,' ');
    const key=JSON.stringify([source,level,theme.toLocaleLowerCase('de')]);
    let group=topics.get(key);
    if(!group){
      group={kind:'topic',key,title:level+' · '+theme,entries:[]};
      topics.set(key,group);blocks.push(group);
    }
    group.entries.push({...entry,shortLabel:parts.slice(2).join(' · ')});
  }
  return blocks;
}
function topicSelection(group,chosen){
  const selectedEntries=group.entries.filter(entry=>chosen.has(entry.key));
  return {count:selectedEntries.length,total:group.entries.length,
    words:selectedEntries.reduce((sum,entry)=>sum+entry.count,0),
    totalWords:group.entries.reduce((sum,entry)=>sum+entry.count,0),
    all:selectedEntries.length===group.entries.length&&group.entries.length>0,
    partial:selectedEntries.length>0&&selectedEntries.length<group.entries.length};
}
function setTopicSelection(group,chosen,checked){
  for(const entry of group.entries) checked?chosen.add(entry.key):chosen.delete(entry.key);
}
// END LIBRARY GROUP POLICIES
const openLessonGroups=new Set();

// Session policies (kept inline so the standalone HTML works without a server).
/*@domain:review*/
// BEGIN SESSION POLICIES
function normalizeTranslation(value){return value==='fa'?'fa':'en'}
function meaning(w,target='fa'){const v=w[normalizeTranslation(target)];return typeof v==='string'?v.trim():''}
function usesTranslation(game){return ['fa','de','type','review','match','memory','speed','flash'].includes(game)}
function translationQuestion(w,game,target){
  const value=meaning(w,target);
  if(['fa','match','memory','speed'].includes(game))return value?[w.w,value]:null;
  if(['de','type','review'].includes(game))return value?[value,w.w]:null;
  return null;
}
function studyDetails(w,target){
  return [target==='fa'?meaning(w,'fa'):'',meaning(w,'en'),w.def,w.syn,w.ex,w.mine,w.note,w.forms?[w.forms.present,w.forms.past,w.forms.participle].join(' · '):'',Array.isArray(w.grammar)?w.grammar.join(' · '):''].filter(v=>typeof v==='string'&&v.trim());
}
function journalTranslation(entry){return entry.translation==='en'?'en':'fa'}
function journalModeKey(entry){return usesTranslation(entry.mode)?entry.mode+'|'+journalTranslation(entry):entry.mode}

/** @param {string|number} value @param {string} game @returns {number} */
function sessionLimit(value,game){
  const n=Number(value),requested=[5,10,20,30,50,100].includes(n)?n:10;
  return ['memory','match'].includes(game)?Math.min(requested,8):requested;
}
/** @typedef {{w:string, l:string, fa?:string, en?:string, def?:string, syn?:string, ex?:string}} StudyWord */
/** @param {StudyWord[]} pool @returns {StudyWord[]} */
function uniqueStudyWords(pool){
  const seen=new Set(),result=[];
  for(const w of pool){
    const details=[w.fa,w.en,w.def,w.syn,w.ex];
    if(!w.w?.trim()||!details.some(x=>typeof x==='string'&&x.trim()))continue;
    const id=JSON.stringify([norm(w.w),...details.map(x=>norm(typeof x==='string'?x:''))]);
    if(!seen.has(id)){seen.add(id);result.push(w)}
  }
  return result;
}
/** @param {StudyWord[]} pool @returns {StudyWord[]} */
function uniquePairs(pool,target='fa'){
  const terms=new Set(),meanings=new Set(),result=[];
  for(const w of pool){const t=norm(w.w),m=norm(meaning(w,target));if(!t||!m||terms.has(t)||meanings.has(m))continue;terms.add(t);meanings.add(m);result.push(w)}
  return result;
}
function makeStudySession(cards){return {cards,index:0,revealed:false,viewed:new Set(),marked:new Set(),ratings:new Map(),done:false}}
function normalizeStudyDirection(value){return value==='reverse'?'reverse':'forward'}
function eligibleStudyWord(w,target,direction){return normalizeStudyDirection(direction)==='reverse'?!!meaning(w,target):studyDetails(w,target).length>0}
function studyReviewKey(w,target,direction){return JSON.stringify([normalizeTranslation(target),normalizeStudyDirection(direction),norm(w.w),norm(meaning(w,target)||(target==='fa'?meaning(w,'en'):'')||[w.def,w.ex,w.syn].find(v=>typeof v==='string'&&v.trim())||'')])}
function cleanStudyReviews(raw){
  const valid=Object.entries(raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{}).map(([k,r])=>[k,studyReviewRecord(r)?r:fromLegacyReview(r)]).filter(([k,r])=>k.startsWith('[')&&k.length<=4096&&studyReviewRecord(r));
  return Object.fromEntries(valid.sort((a,b)=>b[1].updated-a[1].updated).slice(0,8000));
}
function studyQueue(pool,reviews,target,direction,now,dueOnly=false){
  const seen=new Set(),due=[],fresh=[],later=[];
  for(const w of pool){
    const key=studyReviewKey(w,target,direction);if(seen.has(key))continue;seen.add(key);
    const r=reviews[key];
    if(!studyReviewRecord(r))fresh.push(w);else if(r.due<=now)due.push(w);else later.push(w);
  }
  due.sort((a,b)=>reviews[studyReviewKey(a,target,direction)].due-reviews[studyReviewKey(b,target,direction)].due);
  return dueOnly?due:due.concat(fresh,later);
}
function applyStudyRating(session,rating,reviews,now){
  if(!session||session.done||!session.revealed||!session.cards[session.index])return false;
  const key=studyReviewKey(session.cards[session.index],session.translation,session.direction);
  const old=reviews[key],prior=session.ratings.get(session.index);
  // Re-rating an earlier card in a session replaces its decision rather than inflating the streak.
  const next=nextStudyReview(prior?prior.previous:old,rating,now);if(!next)return false;
  session.ratings.set(session.index,{rating,previous:prior?prior.previous:old});reviews[key]=next;
  if(rating==='good')session.marked.delete(session.index);else session.marked.add(session.index);
  moveStudy(session,1);return true;
}
function moveStudy(session,delta){
  if(session.done&&delta<0){session.done=false;session.index=session.cards.length-1}
  else if(session.index+delta>=session.cards.length){session.done=true}
  else {session.index=Math.max(0,session.index+delta)}
  session.revealed=false;
}
// END SESSION POLICIES
/*@domain:answer*/
// BEGIN VIEW POLICIES
const setupViews=['home','library','activities','learn','practice','progress'];
const sessionViews=['game','study','today','results','study-results'];
function isFocusView(view){return ['game','study','today'].includes(view)}
function resolveView(requested,hasSelection,allowSession=false){
  if(sessionViews.includes(requested)&&!allowSession)requested=requested==='today'?'home':requested.startsWith('study')?'learn':'practice';
  if(!setupViews.includes(requested)&&!(allowSession&&sessionViews.includes(requested)))return 'home';
  return !hasSelection&&['activities','learn','practice'].includes(requested)?'library':requested;
}
function navView(view){return view==='today'?'home':view==='study'||view==='study-results'?'learn':view==='game'||view==='results'?'practice':setupViews.includes(view)&&view!=='activities'?view:null}
// END VIEW POLICIES
const firstTranslation=read('wq_source',null)!==null||lang==='fa'?'fa':'en';
let translationLang=normalizeTranslation(read('wq_translation',firstTranslation)),sessionTranslation=translationLang;
let studySession=null, gameActive=false, sessionChoices=[];
let studyDirection=normalizeStudyDirection(read('wq_study_direction','forward'));
let studyReviews=cleanStudyReviews(read('wq_memory_v1',null)||read('wq_study_reviews_v1',{}));
function persistStudyReviews(){
  studyReviews=cleanStudyReviews(studyReviews);
  try{localStorage.setItem('wq_memory_v1',JSON.stringify(studyReviews));return true}
  catch{return false}
}
if(!read('wq_memory_v1',null)){migrateHistory(words,hist,studyReviews,translationLang);persistStudyReviews()}
let currentView="home", navigationReady=false, nextAfterLibrary="activities", gameResult=null, showAllResults=false;
function gamePool(game){
  const previous=mode;
  let pool;
  try {mode=game;pool=game==='adj'?[...adjectiveExercises]:words.filter(w=>eligibleLesson(w)&&question(w,translationLang))}
  finally {mode=previous}
  if($('miss').checked)pool=pool.filter(w=>hist[key(w)]?.missed);
  if(game==='review')pool=pool.filter(w=>dueForRecall(w,translationLang,studyReviews,Date.now()));
  return ['memory','match'].includes(game)?uniquePairs(pool,translationLang):pool;
}
function studyPool(){return uniqueStudyWords(words.filter(w=>eligibleLesson(w)&&eligibleStudyWord(w,translationLang,studyDirection)))}
function updateSessionControls(n){
  const game=$('mode').value,limit=sessionLimit($('count').value,game),pool=studyPool(),studyCount=Math.min(pool.length,sessionLimit($('count').value,'study'));
  updateTranslationLabels();
  $('countLabel').textContent=reviewText('تعداد کارت / سؤال','Cards / questions per session','Karten / Fragen pro Runde');
  $('sessionAvailability').textContent=reviewText('این دور: ','This round: ','Diese Runde: ')+Math.min(n,limit)+' / '+n+reviewText(' مورد قابل تمرین',' eligible',' verfügbar')+(['memory','match'].includes(game)?reviewText(' · حداکثر ۸ جفت',' · max. 8 pairs',' · max. 8 Paare'):'');
  $('learnLaunchTitle').textContent=reviewText('یادگیری با فلش‌کارت','Study flashcards','Mit Lernkarten lernen');
  $('learnLaunchText').textContent=reviewText('قبل از بازی، واژه‌ها و مثال‌ها را بدون امتیاز و زمان مرور کن.','Learn words and examples at your pace, without a timer or score.','Lerne Wörter und Beispiele in deinem Tempo – ohne Zeitlimit oder Punkte.');
  if(!studyCount)$('learnLaunchText').textContent=studyDirection==='reverse'?reviewText('درسی با ترجمه به زبان انتخابی انتخاب کن.','Choose a lesson with translations in the selected language.','Wähle eine Lektion mit Übersetzungen in der gewählten Sprache.'):reviewText('درسی با معنی یا مثال انتخاب کن.','Choose a lesson with meanings or examples.','Wähle eine Lektion mit Bedeutungen oder Beispielen.');
  $('learnStart').textContent=reviewText('شروع یادگیری','Start studying','Lernen starten')+' ('+studyCount+')';
  $('learnStart').disabled=studyCount===0;
  const due=studyQueue(pool,studyReviews,translationLang,studyDirection,Date.now(),true).length;
  $('learnDue').textContent=reviewText('مرور کارت‌های موعدرسیده','Review due cards','Fällige Karten wiederholen')+' ('+Math.min(due,sessionLimit($('count').value,'study'))+')';
  $('learnDue').disabled=due===0;
  $('learnDue').title=due?'':reviewText('هنوز کارتی برای مرور موعدرسیده نیست.','No cards are due yet.','Noch keine Karten fällig.');
  $('studyDirectionLabel').textContent=reviewText('جهت فلش‌کارت','Card direction','Lernrichtung');
  $('studyDirection').options[0].textContent=modeName('fa',translationLang);
  $('studyDirection').options[1].textContent=modeName('de',translationLang);
  $('studyDirection').value=studyDirection;
}
function selectSample(l){source='practice';selected=new Set([l]);refresh();highlight()}
function libraryUI(){
  const list=$('lessonList');list.replaceChildren();
  const pool=words.filter(w=>sourceOf(w)===source),counts=new Map();
  for(const w of pool)counts.set(w.l,(counts.get(w.l)||0)+1);
  const entries=[...counts].map(([key,count])=>({key,count,label:lessonLabel(key),topicOrder:source==='library'?libraryCatalog.get(key)?.topicOrder:undefined}));
  const blocks=lessonGroups(entries,source),sync=[];
  const localized=(fa,en,de)=>lang==='fa'?fa:lang==='de'?de:en;
  function updateSelection(){
    for(const apply of sync)apply();
    $('selection').textContent=entries.filter(entry=>selected.has(entry.key)).length+' '+tr('درس')+' · '+pool.filter(w=>selected.has(w.l)).length+' '+tr('واژه');
    save('wq_source',source);save('wq_selected',[...selected]);
  }
  function changed(){updateSelection();highlight()}
  function leaf(entry){
    const l=entry.key,row=document.createElement('div'),label=document.createElement('label'),check=document.createElement('input'),text=document.createElement('span');
    row.className='lessonRow';check.type='checkbox';check.onchange=()=>{check.checked?selected.add(l):selected.delete(l);changed()};
    sync.push(()=>{check.checked=selected.has(l)});
    text.dir='auto';text.textContent=(entry.shortLabel||entry.label)+' · '+entry.count;
    label.append(check,text);row.append(label);
    if(source==='personal'){
      for(const action of ['rename','delete']){
        const b=document.createElement('button');b.type='button';b.className='quiet';b.textContent=tr(action==='rename'?'تغییر نام':'حذف');
        b.onclick=async()=>{
          if(action==='rename'){
            const n=(await ask(tr('نام جدید درس'),lessonLabel(l)))?.trim();if(!n)return;
            Object.defineProperty(lessonLabels,l,{value:n,writable:true,enumerable:true,configurable:true});
            save('wq_lesson_labels',lessonLabels);
          }else{
            const before=words,chosen=new Set(selected);
            words=words.filter(w=>sourceOf(w)!=='personal'||w.l!==l);selected.delete(l);offerUndo(()=>{words=before;selected=chosen;refresh()});
          }
          refresh();
        };
        row.append(b);
      }
    }
    return row;
  }
  function icon(paths,className){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');
    svg.setAttribute('stroke-width','1.65');svg.setAttribute('stroke-linecap','round');svg.setAttribute('stroke-linejoin','round');svg.setAttribute('aria-hidden','true');
    if(className)svg.setAttribute('class',className);
    for(const d of paths){const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d',d);svg.append(path)}
    return svg;
  }
  function topic(group,index){
    const card=document.createElement('div'),head=document.createElement('div'),toggle=document.createElement('button'),symbol=document.createElement('span'),copy=document.createElement('span'),title=document.createElement('span'),meta=document.createElement('span'),panel=document.createElement('div');
    card.className='lessonTopic';head.className='topicHead';toggle.className='topicToggle';toggle.type='button';symbol.className='topicIcon';copy.className='topicCopy';title.className='topicTitle';meta.className='topicMeta';
    title.dir='auto';title.textContent=group.title;
    symbol.append(icon(['M3.5 6.5a2 2 0 0 1 2-2H10l2 2h6.5a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z','M7 12h10M7 15.5h7']));
    copy.append(title,meta);toggle.append(symbol,copy,icon(['m6 9 6 6 6-6'],'topicChevron'));
    panel.className='topicChildren';panel.id='wq-topic-panel-'+index;toggle.setAttribute('aria-controls',panel.id);
    function disclosure(open){panel.hidden=!open;toggle.setAttribute('aria-expanded',String(open))}
    disclosure(openLessonGroups.has(group.key));
    toggle.onclick=()=>{const open=panel.hidden;if(open)openLessonGroups.add(group.key);else openLessonGroups.delete(group.key);disclosure(open)};
    const label=document.createElement('label'),check=document.createElement('input'),labelText=document.createElement('span');
    label.className='topicSelect';check.type='checkbox';
    labelText.textContent=localized('کل مبحث','Select topic','Thema wählen');
    check.setAttribute('aria-label',localized('انتخاب کل مبحث: ','Select whole topic: ','Ganzes Thema auswählen: ')+group.title);
    check.onchange=()=>{setTopicSelection(group,selected,check.checked);changed()};
    sync.push(()=>{
      const state=topicSelection(group,selected);
      check.checked=state.all;check.indeterminate=state.partial;
      card.dataset.state=state.all?'all':state.partial?'partial':'none';
      meta.textContent=state.count+' / '+state.total+' '+localized('بخش','sections','Bereiche')+' · '+state.words+' / '+state.totalWords+' '+tr('واژه');
    });
    label.append(check,labelText);head.append(toggle,label);
    for(const entry of group.entries)panel.append(leaf(entry));
    card.append(head,panel);return card;
  }
  blocks.forEach((block,index)=>list.append(block.kind==='topic'?topic(block,index):leaf(block.entry)));
  if(!entries.length)list.textContent=tr('هنوز درسی وجود ندارد.');
  $('readyLibrary').setAttribute('aria-pressed',String(source==='library'));
  $('personal').setAttribute('aria-pressed',String(source==='personal'));
  $('practice').setAttribute('aria-pressed',String(source==='practice'));
  updateSelection();
}
function updateStats(){$('stats').textContent=lang==="fa"?` ${words.length} واژه | ${Object.values(hist).filter(x=>x.missed).length} نیازمند مرور`:`${words.length} ${lang==="de"?"Wörter":"words"} · ${Object.values(hist).filter(x=>x.missed).length} ${lang==="de"?"zu wiederholen":"to review"}`}
function refresh(){libraryUI();updateDashboard();let old=$('lesson').value;$('lesson').replaceChildren(new Option(tr('همه درس‌ها'),''));for(let l of [...new Set(words.map(w=>w.l))])$('lesson').add(new Option(lessonLabel(l),l));$('lesson').value=[...$('lesson').options].some(o=>o.value===old)?old:'';updateStats();save('wq_words',words.filter(w=>sourceOf(w)!=='library'));if(typeof highlight==='function' && $('menu').querySelector('[data-mode]'))highlight()}
const demo=[{"w":"nachvollziehbar","fa":"قابل درک و پیگیری","en":"understandable","ex":"Dein Einwand ist für mich nachvollziehbar, auch wenn ich anders entscheiden würde.","syn":"verständlich","pos":"adjective","level":"B2","l":"نمونه","sourceType":"practice","def":"so erklärt, dass andere den Gedankengang verstehen können","ant":"unverständlich","id":"practice-wq103-8641b6c782d7fcb2","tag":"B2 · Sprechen & Schreiben · Meinung & Gespräch · Wortschatz"},{"w":"die Sichtweise","fa":"دیدگاه","en":"point of view","ex":"Deine Sichtweise macht deutlich, warum der Plan zu eng ist.","syn":"die Perspektive","pos":"noun","level":"B2","l":"نمونه","sourceType":"practice","def":"die persönliche Art, eine Situation zu beurteilen","article":"die","plural":"Sichtweisen","id":"practice-wq103-45c05aca10ccf1c7","tag":"B2 · Sprechen & Schreiben · Meinung & Gespräch · Wortschatz"},{"w":"die Rückfrage","fa":"سؤال تکمیلی","en":"follow-up question","ex":"Nach der kurzen Erklärung hatte ich noch eine Rückfrage.","syn":"","pos":"noun","level":"B2","l":"نمونه","sourceType":"practice","def":"eine Frage, mit der man einen Teil der Antwort genauer verstehen will","article":"die","plural":"Rückfragen","id":"practice-wq103-c9d9bdbbe0a88c4c","tag":"B2 · Sprechen & Schreiben · Meinung & Gespräch · Wortschatz"},{"w":"der Vorbehalt","fa":"ملاحظه یا تردید","en":"reservation","ex":"Trotz ihrer Vorbehalte stimmte sie dem Versuch zu.","syn":"","pos":"noun","level":"B2","l":"نمونه","sourceType":"practice","def":"ein Grund, einer Sache noch nicht vollständig zuzustimmen","article":"der","plural":"Vorbehalte","id":"practice-wq103-16084c19a1e8c8f9","tag":"B2 · Sprechen & Schreiben · Meinung & Gespräch · Wortschatz"},{"w":"sachlich","fa":"واقع‌بینانه و بی‌طرفانه","en":"matter-of-fact","ex":"Auch bei Kritik blieb der Moderator sachlich.","syn":"","pos":"adjective","level":"B2","l":"نمونه","sourceType":"practice","def":"auf die Sache bezogen, ohne persönliche Angriffe","ant":"unsachlich","id":"practice-wq103-d2ca73949fd16841","tag":"B2 · Sprechen & Schreiben · Meinung & Gespräch · Wortschatz"},{"w":"der Kostenvoranschlag","fa":"برآورد هزینه","en":"cost estimate","ex":"Der Mechaniker schickte mir vor der Reparatur einen Kostenvoranschlag.","syn":"","pos":"noun","level":"B2","l":"نمونه","sourceType":"practice","def":"eine voraussichtliche Berechnung der Kosten vor einem Auftrag","article":"der","plural":"Kostenvoranschläge","id":"practice-wq103-5164ddc42d8de96f","tag":"B2 · Einkaufen & Dienstleistungen · Beratung & Reklamation · Wortschatz"},{"w":"die Lieferfrist","fa":"مهلت تحویل","en":"delivery period","ex":"Auf dem Angebot stand eine Lieferfrist von sieben Werktagen.","syn":"","pos":"noun","level":"B2","l":"نمونه","sourceType":"practice","def":"der vereinbarte Zeitraum bis zur Lieferung","article":"die","plural":"Lieferfristen","id":"practice-wq103-2fd18e8b3b03b7bb","tag":"B2 · Einkaufen & Dienstleistungen · Beratung & Reklamation · Wortschatz"}];$('demo').onclick=()=>{words=words.filter(w=>w.l!=='نمونه').concat(demo);selectSample('نمونه');$('status').textContent=tr('واژه‌های نمونه آماده‌اند.')};$('clear').onclick=()=>{{const before=words,chosen=new Set(selected);words=words.filter(w=>sourceOf(w)!=='personal');refresh();offerUndo(()=>{words=before;selected=chosen;refresh()})}};
// Minimal XLSX reader: ZIP central directory, XML worksheets, shared strings.
async function unzip(buf){let d=new DataView(buf),b=new Uint8Array(buf),end=-1;for(let p=b.length-22;p>=Math.max(0,b.length-65557);p--)if(d.getUint32(p,true)===0x06054b50){end=p;break}if(end<0)throw Error('فایل XLSX معتبر نیست');let p=d.getUint32(end+16,true),n=d.getUint16(end+10,true),out={};for(let j=0;j<n;j++){if(d.getUint32(p,true)!==0x02014b50)throw Error('ZIP نامعتبر');let method=d.getUint16(p+10,true),size=d.getUint32(p+20,true),nl=d.getUint16(p+28,true),el=d.getUint16(p+30,true),cl=d.getUint16(p+32,true),off=d.getUint32(p+42,true),name=new TextDecoder().decode(b.slice(p+46,p+46+nl));let start=off+30+d.getUint16(off+26,true)+d.getUint16(off+28,true);if(name.endsWith('.xml')||name.endsWith('.rels')){let data=b.slice(start,start+size);if(method===8)data=new Uint8Array(await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());else if(method!==0)throw Error('فشرده‌سازی پشتیبانی نمی‌شود');out[name]=new TextDecoder().decode(data)}p+=46+nl+el+cl}return out}
const xml=s=>new DOMParser().parseFromString(s||'<empty/>','application/xml'),els=(x,n)=>[...x.getElementsByTagNameNS('*',n)],txt=x=>els(x,'t').map(t=>t.textContent).join('');async function parse(f){let z=await unzip(await f.arrayBuffer()),ss=els(xml(z['xl/sharedStrings.xml']),'si').map(txt),rels=Object.fromEntries(els(xml(z['xl/_rels/workbook.xml.rels']),'Relationship').map(r=>[r.getAttribute('Id'),r.getAttribute('Target')])),out=[];for(let sh of els(xml(z['xl/workbook.xml']),'sheet')){let path=rels[sh.getAttribute('r:id')];if(!path)continue;path=path.startsWith('/')?path.slice(1):'xl/'+path;let rows=els(xml(z[path]),'row').map(r=>{let a=[];for(let c of els(r,'c')){let col=0;for(let ch of (c.getAttribute('r')||'A').match(/^[A-Z]+/)[0])col=col*26+ch.charCodeAt(0)-64;let v=els(c,'v')[0]?.textContent||'';a[col-1]=c.getAttribute('t')==='s'?ss[+v]||'':c.getAttribute('t')==='inlineStr'?txt(c):v}return a});let hi=rows.findIndex(r=>r.some(v=>/deutsch\s*wort|wortschatz|^wort$|^german$/i.test(v||'')));if(hi<0)continue;let h=rows[hi].map(v=>norm(v||'')),idx=(re)=>h.findIndex(v=>re.test(v||'')),wi=idx(/deutsch\s*wort|wortschatz|^wort$|^german$/),fi=idx(/فارسی|persian|farsi/),di=idx(/definition/),si=idx(/synonym/),ei=idx(/beispiel|example/);for(let r of rows.slice(hi+1)){let w=(r[wi]||'').trim();if(w)out.push({w,fa:r[fi]||'',en:r[idx(/^english$|^englisch$|انگلیسی/)]||'',def:r[di]||'',syn:r[si]||'',ex:r[ei]||'',tag:r[idx(/tag|بخش کتاب/)]||'',...Object.fromEntries(Object.entries({ant:/antonym|gegenteil/,coll:/collocation|kollokation/,nvv:/nomen.verb|^nvv$/,prep:/präposition|preposition/,family:/wortfamilie|word family/,plural:/plural/,error:/fehler|incorrect sentence/,correction:/korrektur|correct sentence/}).map(([k,re])=>[k,r[idx(re)]||''])),l:f.name.replace(/\.xlsx$/i,'')+' · '+sh.getAttribute('name')})}}return out}
// BEGIN PRIVATE LIBRARY IMPORT
function parsePrivateLibrary(input,reserved=new Set()){
  if(!input||input.format!=='wortquest-private-library-v1'||!Array.isArray(input.words)||!input.words.length||input.words.length>20000)throw Error('Invalid vocabulary library');
  const records=[],keys=new Set(),allowed=['w','l','fa','en','def','syn','ex','tag','ant','coll','nvv','prep','family','plural','error','correction','verbLemma'];
  for(const raw of input.words){
    if(!raw||typeof raw!=='object'||Array.isArray(raw)||typeof raw.w!=='string'||!raw.w.trim()||typeof raw.l!=='string'||!raw.l.trim()||raw.l.length>300||reserved.has(raw.l))throw Error('Invalid or reserved lesson key');
    const record={};for(const k of allowed){if(Object.prototype.hasOwnProperty.call(raw,k)){if(typeof raw[k]!=='string'||raw[k].length>12000)throw Error('Invalid vocabulary field');record[k]=raw[k]}}
    keys.add(record.l);records.push({...record,sourceType:'personal'});
  }
  const labels=Object.create(null),rawLabels=input.labels;
  if(rawLabels&&typeof rawLabels==='object'&&!Array.isArray(rawLabels))for(const l of keys){
    if(Object.prototype.hasOwnProperty.call(rawLabels,l)&&typeof rawLabels[l]==='string'&&rawLabels[l].trim()&&rawLabels[l].length<=300)labels[l]=rawLabels[l].trim();
  }
  return {records,labels};
}
function mergePersonalWords(existing,incoming){
  const lessons=new Set(incoming.map(w=>w.l)),seen=new Set(),dedup=[];
  for(const w of incoming){const id=JSON.stringify([w.l,norm(w.w),norm(w.fa||''),norm(w.en||'')]);if(seen.has(id))continue;seen.add(id);dedup.push({...w,sourceType:'personal'})}
  return {words:existing.filter(w=>sourceOf(w)!=='personal'||!lessons.has(w.l)).concat(dedup),selected:new Set(dedup.map(w=>w.l)),count:dedup.length};
}
// END PRIVATE LIBRARY IMPORT
$('file').onchange=async e=>{let msg=[];for(let f of e.target.files){try{
    let a,labels={};
    if(/\.json$/i.test(f.name)){
      if(f.size>20*1024*1024)throw Error('Vocabulary library is too large');
      const parsed=parsePrivateLibrary(JSON.parse(await f.text()),new Set([...readyWords.map(w=>w.l),...sampleNames]));
      a=parsed.records;labels=parsed.labels;
    }else a=await parse(f);
    if(!a.length)throw Error('No vocabulary found');
    if(!await ask(f.name+' · '+a.length+' '+tr('واژه')+'\n'+a.slice(0,5).map(w=>w.w).join(' · ')+'\n'+tr('ورود فایل را تأیید می‌کنی؟')))continue;
    const merged=mergePersonalWords(words,a);words=merged.words;source='personal';selected=merged.selected;
    for(const [key,value] of Object.entries(labels))if(!Object.prototype.hasOwnProperty.call(lessonLabels,key))Object.defineProperty(lessonLabels,key,{value,writable:true,enumerable:true,configurable:true});
    save('wq_lesson_labels',lessonLabels);
    msg.push([...selected].map(lessonLabel).join(', ')+': '+merged.count+' '+tr('واژه'));
  }catch(err){msg.push(f.name+': '+err.message)}}refresh();highlight();$('status').textContent=msg.join('\n');e.target.value=''};
const knownNVV=["eine Zusage|erhalten","in Kraft|treten","einen Eindruck|gewinnen","zur Sprache|bringen","in Verbindung|bleiben","eine Vereinbarung|treffen","zur Kenntnis|nehmen","ins Gespräch|kommen","einen Beitrag|leisten","in Zweifel|ziehen","Anklang|finden","eine Rückmeldung|geben","Rücksicht|nehmen"];
const nvvTranslations=[["تأیید یا پاسخ مثبت دریافت کردن","receive an acceptance"],["لازم‌الاجرا شدن","come into effect"],["تصوری به دست آوردن","gain an impression"],["مطرح کردن","bring up"],["در ارتباط ماندن","stay in touch"],["به توافقی رسیدن","reach an arrangement"],["مطلع شدن، توجه کردن","take note of"],["وارد گفت‌وگو شدن","get talking"],["سهمی ایفا کردن","make a contribution"],["زیر سؤال بردن","call into question"],["مورد استقبال قرار گرفتن","be well received"],["بازخورد دادن","give feedback"],["ملاحظه کردن","be considerate"]];
function nvvPair(w){if(w.nvv&&w.nvv.includes('|'))return w.nvv.split('|').map(x=>x.trim());let t=norm(w.w).replace(/[.,;].*$/,'');for(let pair of knownNVV){let [a,b]=pair.split('|');if(t===norm(a+' '+b)||t.startsWith(norm(a+' '+b)+' '))return [a,b];}if(/nvv|nomen.verb|def\.\s*nv/i.test(w.tag||'')){let m=w.w.trim().match(/^(.+\p{Lu}[\p{L}-]+.*?)\s+([\p{Ll}]+(?:en|ern|eln|n))(?:\s+(?:auf|über|mit|zu|von|für))?$/u);if(m&&!/[,;()]/.test(m[1]))return [m[1],m[2]];}return null;}
const collBank=[["ein Missverständnis","ausräumen","سوءتفاهم را برطرف کردن","clear up a misunderstanding"],["einen Vorschlag","begründen","دلیل یک پیشنهاد را توضیح دادن","justify a proposal"],["eine Zusage","erhalten","تأیید یا پاسخ مثبت دریافت کردن","receive an acceptance"],["in Kraft","treten","لازم‌الاجرا شدن","come into effect"],["einen Eindruck","gewinnen","تصوری به دست آوردن","gain an impression"],["zur Sprache","bringen","مطرح کردن","bring up"],["in Verbindung","bleiben","در ارتباط ماندن","stay in touch"],["eine Vereinbarung","treffen","به توافقی رسیدن","reach an arrangement"],["zur Kenntnis","nehmen","مطلع شدن، توجه کردن","take note of"],["ins Gespräch","kommen","وارد گفت‌وگو شدن","get talking"],["einen Beitrag","leisten","سهمی ایفا کردن","make a contribution"],["in Zweifel","ziehen","زیر سؤال بردن","call into question"],["Anklang","finden","مورد استقبال قرار گرفتن","be well received"],["eine Rückmeldung","geben","بازخورد دادن","give feedback"],["eine Beschwerde","einreichen","شکایت رسمی ثبت کردن","submit a complaint"],["eine Strecke","zurücklegen","مسافتی را طی کردن","cover a distance"],["eine Frist","verlängern","مهلت را تمدید کردن","extend a deadline"],["eine Aufgabe","delegieren","کاری را واگذار کردن","delegate a task"],["Rücksicht","nehmen","ملاحظه کردن","be considerate"],["eine Quelle","prüfen","منبعی را بررسی کردن","check a source"],["eine Pause","einlegen","وقفه‌ای برای استراحت گرفتن","take a break"],["eine These","aufstellen","یک فرضیه یا گزاره مطرح کردن","put forward a thesis"]];
function collPair(w){let explicit=(w.coll||'').split('|').map(x=>x.trim());if(explicit.length===2&&explicit.every(Boolean))return explicit;let t=norm(w.w).replace(/[,;].*$/,'').replace(/\s*\([^)]*\)\s*$/,'').trim();let hit=collBank.find(([a,b])=>t===norm(a+' '+b));if(hit)return hit.slice(0,2);let n=nvvPair(w);if(n)return n;return null;}
function collInfo(pair){return collBank.find(([a,b])=>norm(a+' '+b)===norm(pair.join(' ')));}
const prepBank=[["teilnehmen","an","Dat.","در چیزی شرکت کردن","take part in","Am Freitag nimmt Noor an einem Stadtteilgespräch teil."],["rechnen","mit","Dat.","انتظار چیزی را داشتن","expect something","Wegen der Baustelle rechnen wir mit einer längeren Fahrt."],["sich erkundigen","nach","Dat.","درباره چیزی پرس‌وجو کردن","inquire about","Lena erkundigt sich nach der Abholzeit für das Paket."],["verzichten","auf","Akk.","از چیزی صرف‌نظر کردن","do without","Für den kurzen Weg verzichtet Amir auf das Auto."],["beitragen","zu","Dat.","به چیزی کمک کردن","contribute to","Jede kleine Rückmeldung trägt zu einer besseren Anleitung bei."],["sich verlassen","auf","Akk.","به کسی یا چیزی اعتماد کردن","rely on","Bei der Organisation kann ich mich auf unsere Gruppe verlassen."],["sich einsetzen","für","Akk.","برای چیزی تلاش و حمایت کردن","stand up for","Die Bewohner setzen sich für barrierefreie Haltestellen ein."],["warnen","vor","Dat.","درباره خطری هشدار دادن","warn against","Die Stadt warnt vor glatten Wegen am frühen Morgen."],["sich gewöhnen","an","Akk.","به چیزی عادت کردن","get used to","Nach dem Umzug gewöhnte ich mich an den neuen Arbeitsweg."],["überzeugen","von","Dat.","کسی را به چیزی قانع کردن","convince someone of","Ihre Zahlen überzeugten den Ausschuss von dem Nutzen des Plans."],["streiten","über","Akk.","درباره چیزی بحث و جدل کردن","argue about","Die Nachbarn streiten über die Nutzung des Hofes."],["sich wenden","an","Akk.","به کسی مراجعه کردن","turn to someone","Bei Fragen zum Kurs wende ich mich an die Verwaltung."]];
function prepInfo(w){let raw=norm(w.w).replace(/\s*\((?:akk\.?|dat\.?|akkusativ|dativ)\)\s*$/i,'').trim();return prepBank.find(([v,p])=>raw===norm(v+' '+p)||norm(w.prep||'')===norm(v+'|'+p));}
function prepPair(w){let a=(w.prep||'').split('|').map(x=>x.trim());if(a.length===2&&a.every(Boolean))return a;let hit=prepInfo(w);return hit?[hit[5].replace(new RegExp('\\b'+hit[1]+'\\b','i'),'_____'),hit[1]]:null;}

// BEGIN GRAMMAR PAIR POLICIES
// Explicit fields are authoritative; do not infer missing plural or family forms.
function pluralPair(w){
  const term=typeof w.w==='string'?w.w.trim():'';
  if(!term)return null;
  const plural=typeof w.plural==='string'?w.plural.trim():'';
  if(plural)return [term,plural];
  // Legacy imported nouns: explicit full plural after a comma/semicolon.
  const match=term.match(/^(der|die|das)\s+([^,;()]+?)\s*[,;]\s*(?:Pl\.?\s*:?\s*)?(?:die\s+)?([\p{Lu}][\p{L}-]+)\s*$/u);
  return match?[match[1]+' '+match[2],'die '+match[3]]:null;
}
function familyPair(w){
  const term=typeof w.w==='string'?w.w.trim():'';
  const family=typeof w.family==='string'?w.family.trim():'';
  return term&&family?[term,family]:null;
}
// END GRAMMAR PAIR POLICIES

// BEGIN ADJECTIVE ENDING POLICIES
// Original, self-contained sentences. The grammar bank is not a vocabulary pack.
const adjectiveCases=['Nominativ','Akkusativ','Dativ','Genitiv'];
const adjectiveGenders=['Maskulinum','Femininum','Neutrum','Plural'];
const adjectiveEndings={
  weak:[['e','e','e','en'],['en','e','e','en'],['en','en','en','en'],['en','en','en','en']],
  mixed:[['er','e','es','en'],['en','e','es','en'],['en','en','en','en'],['en','en','en','en']],
  strong:[['er','e','es','e'],['en','e','es','e'],['em','er','em','en'],['en','er','en','er']]
};
const adjectiveDefinite=[['der','die','das','die'],['den','die','das','die'],['dem','der','dem','den'],['des','der','des','der']];
const adjectiveIndefinite=[['ein','eine','ein','meine'],['einen','eine','ein','meine'],['einem','einer','einem','meinen'],['eines','einer','eines','meiner']];
const adjectivePossessive=[['mein','meine','mein','unsere'],['meinen','meine','mein','unsere'],['meinem','meiner','meinem','unseren'],['meines','meiner','meines','unserer']];
const adjectiveContexts=[
  [
    {stem:'frisch',noun:['Kaffee','Kaffee','Kaffee','Kaffees'],frame:['Heute steht @ bereit.','Wir trinken @ in der Pause.','Mit @ beginnen wir den Tag.','Der Duft @ erfüllt den Raum.']},
    {stem:'professionell',noun:['Beratung','Beratung','Beratung','Beratung'],frame:['In dieser Situation hilft @.','Viele Menschen brauchen @.','Mit @ fällt die Entscheidung leichter.','Die Kosten @ hängen vom Umfang ab.']},
    {stem:'passend',noun:['Material','Material','Material','Materials'],frame:['Für den Kurs ist @ wichtig.','Wir suchen @ für den Kurs.','Mit @ geht die Arbeit leichter.','Die Auswahl @ kostet Zeit.']},
    {stem:'neu',noun:['Geräte','Geräte','Geräten','Geräte'],frame:['Im Labor stehen @ bereit.','Das Team testet @.','Mit @ arbeitet das Team schneller.','Die Qualität @ wird regelmäßig geprüft.']}
  ],[
    {stem:'warm',noun:['Tee','Tee','Tee','Tees'],frame:['Auf dem Tisch steht @.','Nach dem Spaziergang trinke ich @.','Mit @ wärme ich mich auf.','Der Geschmack @ ist angenehm.']},
    {stem:'klar',noun:['Kommunikation','Kommunikation','Kommunikation','Kommunikation'],frame:['Im Team verhindert @ Missverständnisse.','Wir fördern @.','Mit @ vermeiden wir Konflikte.','Die Wirkung @ ist im Alltag spürbar.']},
    {stem:'regelmäßig',noun:['Training','Training','Training','Trainings'],frame:['Für mich ist @ wichtig.','Ich schätze @.','Mit @ verbessere ich meine Technik.','Die Vorteile @ zeigen sich mit der Zeit.']},
    {stem:'konkret',noun:['Vorschläge','Vorschläge','Vorschlägen','Vorschläge'],frame:['Heute helfen uns @ weiter.','Wir besprechen @.','Mit @ erleichtern wir die Planung.','Die Umsetzung @ braucht Zeit.']}
  ]
];
function buildAdjectiveExercises(){
  const bank=[];
  for(const [set,contexts] of adjectiveContexts.entries())for(const [g,c] of contexts.entries())for(const [k,kasus] of adjectiveCases.entries())for(const type of ['weak','mixed','strong']){
    const ending=adjectiveEndings[type][k][g];
    const determiner=type==='weak'?adjectiveDefinite[k][g]:type==='mixed'?(set===0?adjectiveIndefinite:adjectivePossessive)[k][g]:'';
    const phrase=adj=>[determiner,adj,c.noun[k]].filter(Boolean).join(' ');
    const prompt=c.frame[k].replace('@',phrase(c.stem+'___'));
    const answer=c.stem+ending;
    bank.push({adjId:'v1-'+set+'-'+g+'-'+k+'-'+type,w:prompt,l:'wq-grammar-adjective-endings',adjStem:c.stem,adjEnding:ending,adjType:type,adjCase:kasus,adjGender:adjectiveGenders[g],adjDeterminer:determiner,adjAnswer:answer,ex:c.frame[k].replace('@',phrase(answer))});
  }
  return bank;
}
const adjectiveExercises=buildAdjectiveExercises();
function adjectiveQuestion(w){return w&&w.adjId?[w.w,w.adjAnswer]:null}
function isCorrectAdjective(given,w){
  if(!w||!w.adjAnswer)return false;
  const input=norm(given);
  return input===norm(w.adjAnswer)||input===w.adjEnding||input==='-'+w.adjEnding;
}
function isCorrectPlural(given,expected){
  // The prompt asks for nominative plural. Only its optional definite article is ignored.
  const bare=s=>norm(s).replace(/^die\s+/,'');
  const answer=bare(expected);
  return !!answer&&bare(given)===answer;
}
function adjectiveRule(w,language){
  if(!w||!w.adjId)return '';
  const types={
    weak:['صرف ضعیف؛ بعد از آرتیکل معین','Weak declension after a definite article','Schwache Deklination nach bestimmtem Artikel'],
    mixed:['صرف مختلط؛ بعد از آرتیکل نامعین یا ملکی','Mixed declension after an ein-word or possessive','Gemischte Deklination nach ein-Wort oder Possessivartikel'],
    strong:['صرف قوی؛ بدون آرتیکل','Strong declension without an article','Starke Deklination ohne Artikel']
  };
  const cues={
    Nominativ:['فاعل','subject','Subjekt'],
    Akkusativ:['مفعول مستقیم','direct object','direktes Objekt'],
    Dativ:['بعد از mit','after mit','nach mit'],
    Genitiv:['وابستگی اسمی','noun relationship','Genitivattribut']
  };
  const index=language==='fa'?0:language==='de'?2:1;
  return w.adjCase+' ('+cues[w.adjCase][index]+') · '+w.adjGender+' · '+types[w.adjType][index]+' → -'+w.adjEnding;
}
function grammarAnswerCorrect(game,given,expected,exercise){
  return game==='plural'?isCorrectPlural(given,expected):game==='adj'?isCorrectAdjective(given,exercise):norm(given)===norm(expected);
}
function journalAnswerCorrect(entry,given){
  const exercise=entry.mode==='adj'?adjectiveExercises.find(w=>w.w===entry.q&&w.adjAnswer===entry.a):undefined;
  return entry.mode==='adj'&&!exercise?norm(given)===norm(entry.a):grammarAnswerCorrect(entry.mode,given,entry.a,exercise);
}
// END ADJECTIVE ENDING POLICIES


const grammarExamples={"plural":[["die Sichtweise","die Sichtweisen"],["die Rückfrage","die Rückfragen"],["der Vorbehalt","die Vorbehalte"],["der Kostenvoranschlag","die Kostenvoranschläge"],["die Lieferfrist","die Lieferfristen"],["die Abweichung","die Abweichungen"],["die Quittung","die Quittungen"],["der Mangel","die Mängel"]],"family":[["etwas verdeutlichen","die Verdeutlichung"],["sich einigen","die Einigung"],["erstatten","die Erstattung"],["kündigen","die Kündigung"],["entlasten","die Entlastung"],["priorisieren","die Priorisierung"],["zuverlässig","die Zuverlässigkeit"],["entscheiden","die Entscheidung"]],"error":[["Ich nehme an einen Workshop teil.","Ich nehme an einem Workshop teil."],["Wir rechnen auf einer kurzen Wartezeit.","Wir rechnen mit einer kurzen Wartezeit."],["Gestern hat der Bus spät angekommen.","Gestern ist der Bus spät angekommen."],["Ich wende mich an der Verwaltung.","Ich wende mich an die Verwaltung."],["Der Umweg war länger wie erwartet.","Der Umweg war länger als erwartet."],["Weil es regnet, wir bleiben hier.","Weil es regnet, bleiben wir hier."],["Die Berichte wurde gestern fertig.","Die Berichte wurden gestern fertig."],["Sie hat mir den Vorschlag erklart.","Sie hat mir den Vorschlag erklärt."]]};
function grammarDemo(m){let l={plural:'Pluralbildung · Beispiele',family:'Wortfamilien · Beispiele',error:'Fehler finden · Beispiele'}[m];words=words.filter(w=>w.l!==l).concat(grammarExamples[m].map(([q,a])=>m==='error'?{w:q,error:q,correction:a,l}:{w:q,[m]:a,l}));refresh();$('mode').value=m;selectSample(l);}

const verbBank={
'machen':['mache|machst|macht|machen|macht|machen','machte|machtest|machte|machten|machtet|machten','haben','gemacht'],
'lernen':['lerne|lernst|lernt|lernen|lernt|lernen','lernte|lerntest|lernte|lernten|lerntet|lernten','haben','gelernt'],
'gehen':['gehe|gehst|geht|gehen|geht|gehen','ging|gingst|ging|gingen|gingt|gingen','sein','gegangen'],
'kommen':['komme|kommst|kommt|kommen|kommt|kommen','kam|kamst|kam|kamen|kamt|kamen','sein','gekommen'],
'sprechen':['spreche|sprichst|spricht|sprechen|sprecht|sprechen','sprach|sprachst|sprach|sprachen|spracht|sprachen','haben','gesprochen'],
'lesen':['lese|liest|liest|lesen|lest|lesen','las|lasest|las|lasen|last|lasen','haben','gelesen'],
'schreiben':['schreibe|schreibst|schreibt|schreiben|schreibt|schreiben','schrieb|schriebst|schrieb|schrieben|schriebt|schrieben','haben','geschrieben'],
'arbeiten':['arbeite|arbeitest|arbeitet|arbeiten|arbeitet|arbeiten','arbeitete|arbeitetest|arbeitete|arbeiteten|arbeitetet|arbeiteten','haben','gearbeitet'],
 'teilnehmen':['nehme teil|nimmst teil|nimmt teil|nehmen teil|nehmt teil|nehmen teil','nahm teil|nahmst teil|nahm teil|nahmen teil|nahmt teil|nahmen teil','haben','teilgenommen'],
 'sich bewerben':['bewerbe mich|bewirbst dich|bewirbt sich|bewerben uns|bewerbt euch|bewerben sich','bewarb mich|bewarbst dich|bewarb sich|bewarben uns|bewarbt euch|bewarben sich','haben','beworben'],
 'entscheiden':['entscheide|entscheidest|entscheidet|entscheiden|entscheidet|entscheiden','entschied|entschiedest|entschied|entschieden|entschiedet|entschieden','haben','entschieden']};
Object.assign(verbBank,{"sein": ["bin|bist|ist|sind|seid|sind", "war|warst|war|waren|wart|waren", "sein", "gewesen"], "haben": ["habe|hast|hat|haben|habt|haben", "hatte|hattest|hatte|hatten|hattet|hatten", "haben", "gehabt"], "werden": ["werde|wirst|wird|werden|werdet|werden", "wurde|wurdest|wurde|wurden|wurdet|wurden", "sein", "geworden"], "wissen": ["weiß|weißt|weiß|wissen|wisst|wissen", "wusste|wusstest|wusste|wussten|wusstet|wussten", "haben", "gewusst"], "können": ["kann|kannst|kann|können|könnt|können", "konnte|konntest|konnte|konnten|konntet|konnten", "haben", "gekonnt"], "müssen": ["muss|musst|muss|müssen|müsst|müssen", "musste|musstest|musste|mussten|musstet|mussten", "haben", "gemusst"], "wollen": ["will|willst|will|wollen|wollt|wollen", "wollte|wolltest|wollte|wollten|wolltet|wollten", "haben", "gewollt"], "sollen": ["soll|sollst|soll|sollen|sollt|sollen", "sollte|solltest|sollte|sollten|solltet|sollten", "haben", "gesollt"], "dürfen": ["darf|darfst|darf|dürfen|dürft|dürfen", "durfte|durftest|durfte|durften|durftet|durften", "haben", "gedurft"], "mögen": ["mag|magst|mag|mögen|mögt|mögen", "mochte|mochtest|mochte|mochten|mochtet|mochten", "haben", "gemocht"], "sehen": ["sehe|siehst|sieht|sehen|seht|sehen", "sah|sahst|sah|sahen|saht|sahen", "haben", "gesehen"], "geben": ["gebe|gibst|gibt|geben|gebt|geben", "gab|gabst|gab|gaben|gabt|gaben", "haben", "gegeben"], "nehmen": ["nehme|nimmst|nimmt|nehmen|nehmt|nehmen", "nahm|nahmst|nahm|nahmen|nahmt|nahmen", "haben", "genommen"], "finden": ["finde|findest|findet|finden|findet|finden", "fand|fandest|fand|fanden|fandet|fanden", "haben", "gefunden"], "bleiben": ["bleibe|bleibst|bleibt|bleiben|bleibt|bleiben", "blieb|bliebst|blieb|blieben|bliebt|blieben", "sein", "geblieben"], "stehen": ["stehe|stehst|steht|stehen|steht|stehen", "stand|standest|stand|standen|standet|standen", "haben", "gestanden"], "verstehen": ["verstehe|verstehst|versteht|verstehen|versteht|verstehen", "verstand|verstandest|verstand|verstanden|verstandet|verstanden", "haben", "verstanden"], "helfen": ["helfe|hilfst|hilft|helfen|helft|helfen", "half|halfst|half|halfen|halft|halfen", "haben", "geholfen"], "essen": ["esse|isst|isst|essen|esst|essen", "aß|aßest|aß|aßen|aßt|aßen", "haben", "gegessen"], "trinken": ["trinke|trinkst|trinkt|trinken|trinkt|trinken", "trank|trankst|trank|tranken|trankt|tranken", "haben", "getrunken"], "schlafen": ["schlafe|schläfst|schläft|schlafen|schlaft|schlafen", "schlief|schliefst|schlief|schliefen|schlieft|schliefen", "haben", "geschlafen"], "fahren": ["fahre|fährst|fährt|fahren|fahrt|fahren", "fuhr|fuhrst|fuhr|fuhren|fuhrt|fuhren", "sein", "gefahren"], "laufen": ["laufe|läufst|läuft|laufen|lauft|laufen", "lief|liefst|lief|liefen|lieft|liefen", "sein", "gelaufen"], "tragen": ["trage|trägst|trägt|tragen|tragt|tragen", "trug|trugst|trug|trugen|trugt|trugen", "haben", "getragen"], "treffen": ["treffe|triffst|trifft|treffen|trefft|treffen", "traf|trafst|traf|trafen|traft|trafen", "haben", "getroffen"], "vergessen": ["vergesse|vergisst|vergisst|vergessen|vergesst|vergessen", "vergaß|vergaßest|vergaß|vergaßen|vergaßt|vergaßen", "haben", "vergessen"], "verlieren": ["verliere|verlierst|verliert|verlieren|verliert|verlieren", "verlor|verlorst|verlor|verloren|verlort|verloren", "haben", "verloren"], "gewinnen": ["gewinne|gewinnst|gewinnt|gewinnen|gewinnt|gewinnen", "gewann|gewannst|gewann|gewannen|gewannt|gewannen", "haben", "gewonnen"], "beginnen": ["beginne|beginnst|beginnt|beginnen|beginnt|beginnen", "begann|begannst|begann|begannen|begannt|begannen", "haben", "begonnen"], "bekommen": ["bekomme|bekommst|bekommt|bekommen|bekommt|bekommen", "bekam|bekamst|bekam|bekamen|bekamt|bekamen", "haben", "bekommen"], "bringen": ["bringe|bringst|bringt|bringen|bringt|bringen", "brachte|brachtest|brachte|brachten|brachtet|brachten", "haben", "gebracht"], "denken": ["denke|denkst|denkt|denken|denkt|denken", "dachte|dachtest|dachte|dachten|dachtet|dachten", "haben", "gedacht"], "kennen": ["kenne|kennst|kennt|kennen|kennt|kennen", "kannte|kanntest|kannte|kannten|kanntet|kannten", "haben", "gekannt"], "empfehlen": ["empfehle|empfiehlst|empfiehlt|empfehlen|empfehlt|empfehlen", "empfahl|empfahlst|empfahl|empfahlen|empfahlt|empfahlen", "haben", "empfohlen"], "bestehen": ["bestehe|bestehst|besteht|bestehen|besteht|bestehen", "bestand|bestandest|bestand|bestanden|bestandet|bestanden", "haben", "bestanden"], "bieten": ["biete|bietest|bietet|bieten|bietet|bieten", "bot|botest|bot|boten|botet|boten", "haben", "geboten"], "fragen": ["frage|fragst|fragt|fragen|fragt|fragen", "fragte|fragtest|fragte|fragten|fragtet|fragten", "haben", "gefragt"], "sagen": ["sage|sagst|sagt|sagen|sagt|sagen", "sagte|sagtest|sagte|sagten|sagtet|sagten", "haben", "gesagt"], "kaufen": ["kaufe|kaufst|kauft|kaufen|kauft|kaufen", "kaufte|kauftest|kaufte|kauften|kauftet|kauften", "haben", "gekauft"], "suchen": ["suche|suchst|sucht|suchen|sucht|suchen", "suchte|suchtest|suchte|suchten|suchtet|suchten", "haben", "gesucht"], "brauchen": ["brauche|brauchst|braucht|brauchen|braucht|brauchen", "brauchte|brauchtest|brauchte|brauchten|brauchtet|brauchten", "haben", "gebraucht"], "wohnen": ["wohne|wohnst|wohnt|wohnen|wohnt|wohnen", "wohnte|wohntest|wohnte|wohnten|wohntet|wohnten", "haben", "gewohnt"], "studieren": ["studiere|studierst|studiert|studieren|studiert|studieren", "studierte|studiertest|studierte|studierten|studiertet|studierten", "haben", "studiert"], "organisieren": ["organisiere|organisierst|organisiert|organisieren|organisiert|organisieren", "organisierte|organisiertest|organisierte|organisierten|organisiertet|organisierten", "haben", "organisiert"], "erklären": ["erkläre|erklärst|erklärt|erklären|erklärt|erklären", "erklärte|erklärtest|erklärte|erklärten|erklärtet|erklärten", "haben", "erklärt"], "erzählen": ["erzähle|erzählst|erzählt|erzählen|erzählt|erzählen", "erzählte|erzähltest|erzählte|erzählten|erzähltet|erzählten", "haben", "erzählt"], "besuchen": ["besuche|besuchst|besucht|besuchen|besucht|besuchen", "besuchte|besuchtest|besuchte|besuchten|besuchtet|besuchten", "haben", "besucht"], "bezahlen": ["bezahle|bezahlst|bezahlt|bezahlen|bezahlt|bezahlen", "bezahlte|bezahltest|bezahlte|bezahlten|bezahltet|bezahlten", "haben", "bezahlt"], "verdienen": ["verdiene|verdienst|verdient|verdienen|verdient|verdienen", "verdiente|verdientest|verdiente|verdienten|verdientet|verdienten", "haben", "verdient"], "erreichen": ["erreiche|erreichst|erreicht|erreichen|erreicht|erreichen", "erreichte|erreichtest|erreichte|erreichten|erreichtet|erreichten", "haben", "erreicht"], "entwickeln": ["entwickle|entwickelst|entwickelt|entwickeln|entwickelt|entwickeln", "entwickelte|entwickeltest|entwickelte|entwickelten|entwickeltet|entwickelten", "haben", "entwickelt"], "prüfen": ["prüfe|prüfst|prüft|prüfen|prüft|prüfen", "prüfte|prüftest|prüfte|prüften|prüftet|prüften", "haben", "geprüft"], "planen": ["plane|planst|plant|planen|plant|planen", "plante|plantest|plante|planten|plantet|planten", "haben", "geplant"], "forschen": ["forsche|forschst|forscht|forschen|forscht|forschen", "forschte|forschtest|forschte|forschten|forschtet|forschten", "haben", "geforscht"], "verbessern": ["verbessere|verbesserst|verbessert|verbessern|verbessert|verbessern", "verbesserte|verbessertest|verbesserte|verbesserten|verbessertet|verbesserten", "haben", "verbessert"], "hören": ["höre|hörst|hört|hören|hört|hören", "hörte|hörtest|hörte|hörten|hörtet|hörten", "haben", "gehört"], "spielen": ["spiele|spielst|spielt|spielen|spielt|spielen", "spielte|spieltest|spielte|spielten|spieltet|spielten", "haben", "gespielt"], "zeigen": ["zeige|zeigst|zeigt|zeigen|zeigt|zeigen", "zeigte|zeigtest|zeigte|zeigten|zeigtet|zeigten", "haben", "gezeigt"], "stellen": ["stelle|stellst|stellt|stellen|stellt|stellen", "stellte|stelltest|stellte|stellten|stelltet|stellten", "haben", "gestellt"], "fehlen": ["fehle|fehlst|fehlt|fehlen|fehlt|fehlen", "fehlte|fehltest|fehlte|fehlten|fehltet|fehlten", "haben", "gefehlt"], "erleben": ["erlebe|erlebst|erlebt|erleben|erlebt|erleben", "erlebte|erlebtest|erlebte|erlebten|erlebtet|erlebten", "haben", "erlebt"], "erfüllen": ["erfülle|erfüllst|erfüllt|erfüllen|erfüllt|erfüllen", "erfüllte|erfülltest|erfüllte|erfüllten|erfülltet|erfüllten", "haben", "erfüllt"], "erwarten": ["erwarte|erwartest|erwartet|erwarten|erwartet|erwarten", "erwartete|erwartetest|erwartete|erwarteten|erwartetet|erwarteten", "haben", "erwartet"], "warten": ["warte|wartest|wartet|warten|wartet|warten", "wartete|wartetest|wartete|warteten|wartetet|warteten", "haben", "gewartet"], "antworten": ["antworte|antwortest|antwortet|antworten|antwortet|antworten", "antwortete|antwortetest|antwortete|antworteten|antwortetet|antworteten", "haben", "geantwortet"], "arbeiten": ["arbeite|arbeitest|arbeitet|arbeiten|arbeitet|arbeiten", "arbeitete|arbeitetest|arbeitete|arbeiteten|arbeitetet|arbeiteten", "haben", "gearbeitet"]});
const pronouns=['ich','du','er / sie / es','wir','ihr','sie / Sie'];
function verbForms(w,t){let lemma=norm(w.verbLemma||w.w);if(!Object.prototype.hasOwnProperty.call(verbBank,lemma))return null;let v=verbBank[lemma];if(t!=='Perfekt')return v[t==='Präsens'?0:1].split('|');let aux=(v[2]==='sein'?'bin|bist|ist|sind|seid|sind':'habe|hast|hat|haben|habt|haben').split('|');return aux.map((a,j)=>a+' '+(lemma.startsWith('sich ')?['mich','dich','sich','uns','euch','sich'][j]+' ':'')+v[3])}
function verbQuestion(w){let t=$('verbTense').value,forms=verbForms(w,t);return forms?[(w.verbLemma||w.w)+' · '+t+' · '+pronouns[2],forms[2]]:null}

function question(w,target=sessionTranslation){if(mode==='adj')return adjectiveQuestion(w);if(mode==='verb')return verbQuestion(w);let b=base(w),m=mode;if(m==='flash'){const details=studyDetails(w,target);return details.length?[w.w,details.join('\n')]:null}if(usesTranslation(m))return translationQuestion(w,m,target);if(m==='ant')return w.ant&&[w.w,w.ant];if(m==='family')return familyPair(w);if(m==='plural')return pluralPair(w);if(m==='error')return w.error&&w.correction&&[w.error,w.correction];if(m==='nvv')return nvvPair(w);if(m==='coll')return collPair(w);if(m==='prep')return prepPair(w);if(m==='scramble')return /^\p{L}{3,}$/u.test(b)&&[shuffle([...b]).join(' · '),b];if(m==='guess')return w.def&&[w.def+' ('+[...b].length+' Buchstaben)',b];if(m==='listen')return b&&[tr('🔊 گوش کن و بنویس'),b];if(m==='sentence')return w.ex&&w.ex.trim().split(/\s+/).length>2&&[w.w,w.ex.trim()];if(m==='def')return w.def&&[w.def,w.w];if(m==='syn')return w.syn&&[w.w,w.syn];if(m==='article'){let a=w.w.match(/^(der|die|das)\s/i);return a&&[b,a[1].toLowerCase()]}if(m==='blank'){if(!b||!w.ex)return null;let re=new RegExp('(^|[^\\p{L}])('+b.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?=$|[^\\p{L}])','iu');return re.test(w.ex)&&[w.ex.replace(re,'$1_____'),b]}return null}
let sessionAnswers=[],sessionStarted=0,currentQuestion=null,sessionTotal=0;
const reviewText=(fa,en,de)=>lang==='fa'?fa:lang==='de'?de:en;
// Local journal: immutable question snapshots, independent of the current vocabulary selection.
const journalKey='wq_journal_v1', journalLimit=2000;
function validJournal(x){return Array.isArray(x)?x.filter(e=>e&&typeof e==='object'&&['lesson','mode','q','a','given','word','fa','en','ex'].every(k=>typeof e[k]==='string')&&Number.isFinite(e.at)).slice(0,journalLimit):[]}
let journal=validJournal(read(journalKey,[])),journalPage=30;
function journalEntry(w,q,a,given,game,at=Date.now()){return {translation:sessionTranslation,lesson:String(w.l||''),mode:String(game),word:String(w.w||''),q:String(q??''),a:String(a??''),given:String(given??''),fa:String(w.fa||''),en:String(w.en||''),ex:String(w.ex||''),at}}
function journalSave(){save(journalKey,journal)}
function logAnswer(w,q,a,given,ok){sessionAnswers.push({w,q,a,given,ok});if(!ok){journal.unshift(journalEntry(w,q,a,given,mode));journal=journal.slice(0,journalLimit);journalSave();drawJournal()}}
function journalFilter(items,lesson,game){return items.filter(e=>(!lesson||e.lesson===lesson)&&(!game||journalModeKey(e)===game))}
function translationName(target){return target==='fa'?reviewText('فارسی','Persian','Persisch'):reviewText('انگلیسی','English','Englisch')}
function modeName(m,target=translationLang){
  if(m==='fa'||m==='de'){
    const german=reviewText('آلمانی','German','Deutsch'),meaningName=translationName(target);
    return m==='fa'?german+' → '+meaningName:meaningName+' → '+german;
  }
  return [...$('mode').options].find(o=>o.value===m)?.textContent||m;
}
function journalModeName(key){
  const [m,target]=key.split('|');
  return modeName(m,target||'fa')+(target&&m!=='fa'&&m!=='de'?' · '+translationName(target):'');
}
function updateTranslationLabels(){
  $('translationLabel').textContent=reviewText('زبان معنی واژه‌ها','Meaning language','Übersetzungssprache');
  $('translationLanguage').value=translationLang;
  for(const m of ['fa','de']){
    const label=modeName(m),option=[...$('mode').options].find(o=>o.value===m);
    if(option)option.textContent=label;
    const button=$('menu').querySelector('[data-mode="'+m+'"]');
    if(button){const node=[...button.childNodes].find(n=>n.nodeType===3);if(node)node.textContent=label;else button.append(document.createTextNode(label))}
  }
}
function drawJournal(){let t=reviewText; $('journalTitle').textContent=t('دفترچه اشتباهات','My mistake journal','Mein Fehlerheft')+' · '+journal.length;$('journalNote').textContent=t('آخرین ۲۰۰۰ اشتباه در همین مرورگر؛ حتی بعد از بستن برنامه.','Latest 2,000 mistakes on this browser, even after closing the app.','Die letzten 2.000 Fehler bleiben in diesem Browser gespeichert.');$('journalLessonLabel').textContent=t('درس','Lesson','Lektion');$('journalModeLabel').textContent=t('بازی','Game','Spiel');for(let [id,field] of [['journalLesson','lesson'],['journalMode','mode']]){let el=$(id),prev=el.value;el.replaceChildren();for(let v of ['',...new Set(journal.map(e=>field==='mode'?journalModeKey(e):e[field]).filter(Boolean))]){let o=document.createElement('option');o.value=v;o.textContent=v?(field==='mode'?journalModeName(v):lessonLabel(v)):t('همه','All','Alle');el.append(o)}el.value=[...el.options].some(o=>o.value===prev)?prev:''}let items=journalFilter(journal,$('journalLesson').value,$('journalMode').value),list=$('journalList');list.replaceChildren();if(!items.length){let p=document.createElement('p');p.textContent=t('هنوز اشتباهی در این بخش ثبت نشده.','No mistakes recorded here yet.','Hier sind noch keine Fehler erfasst.');list.append(p)}for(let e of items.slice(0,journalPage)){let card=document.createElement('article');card.className='review-card';for(let [label,value] of [[lessonLabel(e.lesson),journalModeName(journalModeKey(e))],[t('سؤال','Question','Aufgabe'),e.q],[t('پاسخ تو','Your answer','Deine Antwort'),e.given],[t('پاسخ صحیح','Correct answer','Richtige Antwort'),e.a],['فارسی',journalTranslation(e)==='fa'?e.fa:''],['English',e.en],['Beispiel',e.ex]]){if(!value)continue;let p=document.createElement('p'),l=document.createElement('small');l.textContent=label;p.dir='auto';p.append(l,document.createTextNode(value));card.append(p)}let b=document.createElement('button');b.textContent=t('تمرین این سؤال','Practice this question','Diese Aufgabe üben');b.onclick=()=>{let input=document.createElement('input');input.dir='auto';input.setAttribute('aria-label',t('پاسخ','Answer','Antwort'));let check=document.createElement('button');check.textContent=t('بررسی','Check','Prüfen');let result=document.createElement('p');result.setAttribute('role','status');check.onclick=()=>{result.textContent=journalAnswerCorrect(e,input.value)?t('آفرین!','Well done!','Gut gemacht!'):t('پاسخ صحیح: ','Correct answer: ','Richtige Antwort: ')+e.a};card.replaceChildren();let q=document.createElement('p');q.textContent=e.q;card.append(q,input,check,result);input.focus()};card.append(b);list.append(card)}$('journalMore').hidden=items.length<=journalPage;$('journalMore').textContent=t('نمایش بیشتر','Show more','Mehr anzeigen');$('journalClear').hidden=!journal.length;$('journalClear').textContent=t('پاک کردن دفترچه','Clear journal','Fehlerheft leeren')}
$('journal').ontoggle=()=>{if($('journal').open)drawJournal()};for(let id of ['journalLesson','journalMode'])$(id).onchange=()=>{journalPage=30;drawJournal()};$('journalMore').onclick=()=>{journalPage+=30;drawJournal()};$('journalClear').onclick=()=>{{const before=journal;journal=[];journalSave();drawJournal();offerUndo(()=>{journal=before;journalSave();drawJournal()})}};

function showResults(){
  clearInterval(timer);round++;locked=true;gameActive=false;
  if(window.speechSynthesis)speechSynthesis.cancel();
  gameResult={answers:sessionAnswers.slice(),total:sessionTotal,elapsed:Math.max(0,Math.floor((Date.now()-sessionStarted)/1000)),game:mode,translation:sessionTranslation,verbStudy:mode==='verb'&&$('verbStyle').value==='learn',reviewed:Math.min(i+1,queue.length)};
  showAllResults=false;renderGameResults();
  navigate('results',{internal:true,replace:true});
  updateDashboard();updateStats();if($('miss').checked||$('mode').value==='review')highlight();
}
function renderGameResults(){
  if(!gameResult)return;
  const r=gameResult,answers=r.answers,total=answers.length,right=answers.filter(x=>x.ok).length,wrong=answers.filter(x=>!x.ok);
  const t=reviewText,summary=$('resultSummary');summary.replaceChildren();
  const metrics=document.createElement('div');metrics.className='result-metrics';
  const elapsed=Math.floor(r.elapsed/60)+':'+String(r.elapsed%60).padStart(2,'0');
  const items=r.verbStudy?[[r.reviewed+'/'+r.total,t('فعل مرورشده','Verbs reviewed','Verben wiederholt')],[elapsed,t('زمان','Time','Zeit')]]:[[right+'/'+total,t('پاسخ درست','Correct','Richtig')],[total?Math.round(right/total*100)+'%':'—',t('دقت','Accuracy','Genauigkeit')],[elapsed,t('زمان','Time','Zeit')]];
  for(const [value,name] of items){const card=document.createElement('div');card.className='result-metric';const strong=document.createElement('strong');strong.textContent=value;const sm=document.createElement('small');sm.textContent=name;card.append(strong,sm);metrics.append(card)}
  summary.append(metrics);
  if(usesTranslation(r.game)){const context=document.createElement('small');context.textContent=modeName(r.game,r.translation)+(r.game==='fa'||r.game==='de'?'':' · '+translationName(r.translation));summary.append(context)}
  if(!r.verbStudy&&r.total>total){const note=document.createElement('p');note.textContent=t('بدون پاسخ: ','Unanswered: ','Unbeantwortet: ')+(r.total-total);summary.append(note)}
  $('resultRetry').hidden=!wrong.length;
  $('resultRetry').textContent=t('تمرین دوباره اشتباهات','Retry mistakes','Fehler erneut üben')+(r.game==='speed'?t(' (بدون زمان)',' (untimed)',' (ohne Zeitlimit)'):'');
  $('resultToggle').hidden=!total;$('resultToggle').setAttribute('aria-pressed',String(showAllResults));
  $('resultToggle').textContent=showAllResults?t('فقط اشتباهات','Mistakes only','Nur Fehler'):t('نمایش همه پاسخ‌ها','Show all answers','Alle Antworten anzeigen');
  const list=$('resultList');list.replaceChildren();let visible=showAllResults?answers:wrong;
  if(!visible.length&&!r.verbStudy){let p=document.createElement('p');p.textContent=total?t('آفرین! اشتباهی ثبت نشد.','Well done! No mistakes recorded.','Gut gemacht! Keine Fehler erfasst.'):t('پاسخی ثبت نشد.','No answers recorded.','Keine Antworten erfasst.');list.append(p)}
  for(const x of visible){let card=document.createElement('article');card.className='review-card';for(let [label,value] of [[t('سؤال','Question','Aufgabe'),x.q],[t('پاسخ تو','Your answer','Deine Antwort'),x.given],[t('پاسخ صحیح','Correct answer','Richtige Antwort'),x.a],['فارسی',r.translation==='fa'?x.w.fa:''],['English',x.w.en],[t('قاعده','Rule','Regel'),r.game==='adj'?adjectiveRule(x.w,lang):''],['Beispiel',x.w.ex]]){if(!value)continue;let p=document.createElement('p');p.dir='auto';let l=document.createElement('small');l.textContent=label;p.append(l,document.createTextNode(value));if(value===x.given&&!x.ok)p.className='wrong-answer';card.append(p)}list.append(card)}
}
function retryGameResults(){
  if(!gameResult)return;
  const wrong=gameResult.answers.filter(x=>!x.ok);
  if(!wrong.length)return;
  mode=gameResult.game;sessionTranslation=gameResult.translation;queue=[...new Map(wrong.map(x=>[key(x.w),x.w])).values()];
  if(['match','memory'].includes(mode))queue=uniquePairs(queue,sessionTranslation).slice(0,8);
  if(!queue.length)return;
  sessionAnswers=[];sessionStarted=Date.now();sessionTotal=queue.length;i=score=0;round++;gameActive=true;
  navigate('game',{internal:true,replace:true});
  if(['match','memory'].includes(mode))pairGame();else render();
}

let timer=null,round=0;
$('start').onclick=()=>{
  const game=$('mode').value,pool=gamePool(game);
  if(['memory','match'].includes(game)&&pool.length<2){highlight();return}
  const nextQueue=shuffle(pool).slice(0,sessionLimit($('count').value,game));
  if(!nextQueue.length){highlight();return}
  clearInterval(timer);round++;mode=game;sessionTranslation=translationLang;queue=nextQueue;
  const choiceGames=['fa','de','def','syn','ant','blank','speed'];
  sessionChoices=choiceGames.includes(mode)?words.filter(eligibleLesson).map(w=>({value:question(w)?.[1],kind:wordClass(w),lesson:w.l})).filter(c=>c.value):[];
  i=score=0;sessionAnswers=[];sessionStarted=Date.now();sessionTotal=queue.length;
  gameActive=true;navigate('game',{internal:true});
  if(['match','memory'].includes(mode))pairGame();
  else{
    render();
    if(mode==='speed'&&!read('wq_no_timer',true)){
      let left=60;
      timer=setInterval(()=>{left--;$('counter').textContent=left+'s · '+Math.min(i+1,queue.length)+' / '+queue.length;if(left<=0||i>=queue.length){clearInterval(timer);i=queue.length;render()}},1000);
    }
  }
};
function btn(label,fn,primary=false){let b=document.createElement('button');b.textContent=label;b.dir='auto';b.className='option';if(primary)b.dataset.primary='true';b.onclick=fn;$('options').append(b);return b}function render(){locked=false;$('options').replaceChildren();$('feedback').textContent='';delete $('feedback').dataset.ok;delete $('feedback').dataset.feedback;$('next').hidden=true;$('progress').max=queue.length;$('progress').value=i;$('counter').textContent=`${Math.min(i+1,queue.length)} / ${queue.length}`;if(i===queue.length){showResults();return}$('speak').hidden=mode==='adj';let w=queue[i],[q,a]=question(w);currentQuestion=[q,a];$('question').textContent=q;if(mode==='verb'&&$('verbStyle').value==='learn'){let forms=verbForms(w,$('verbTense').value);$('question').textContent=(w.verbLemma||w.w)+' · '+$('verbTense').value;let table=document.createElement('div');table.className='verb-table';forms.forEach((f,j)=>{let r=document.createElement('p');r.textContent=pronouns[j]+' — '+f;table.append(r)});$('options').append(table);btn(tr('بعدی'),()=>{i++;render()},true);return;}$('question').dir=['de','type','review','listen'].includes(mode)?'auto':(/[\u0600-\u06ff]/.test(q)?'rtl':'ltr');if(mode==='flash'){btn(tr('نمایش پاسخ'),()=>{$('options').replaceChildren();$('feedback').textContent=a;btn(tr('بلدم'),()=>finish(true,reviewText('بلدم','Known','Gewusst')));btn(tr('نیاز به مرور'),()=>finish(false,reviewText('نیاز به مرور','Needs review','Noch üben')))},true);return}let opts=mode==='article'?['der','die','das']:pickDistractors(w,a,sessionChoices,shuffle);if(mode!=='article')opts=shuffle([a,...opts]);if(mode==='sentence'){sentenceGame(a);return}if(['type','scramble','guess','listen','error','review','plural','prep','coll','nvv','family','verb','adj'].includes(mode)||opts.length<2){let inp=document.createElement('input');const answerLabel=mode==='adj'?ux('پسوند یا صفت کامل','Ending or full adjective','Endung oder ganzes Adjektiv'):tr('پاسخ');inp.placeholder=answerLabel;inp.setAttribute('aria-label',answerLabel);inp.dir='auto';if(mode==='error'){const help=document.createElement('p');help.className='task-help';help.textContent=reviewText('کل جمله را به شکل درست بنویس، نه فقط واژهٔ غلط.','Type the whole sentence correctly, not just the wrong word.','Schreibe den ganzen Satz richtig, nicht nur das falsche Wort.');const copy=document.createElement('button');copy.type='button';copy.dataset.secondary='true';copy.textContent=reviewText('جمله را در کادر بیاور','Copy the sentence into the box','Satz ins Feld übernehmen');copy.onclick=()=>{inp.value=currentQuestion[0];inp.focus()};$('options').append(help,copy);inp.setAttribute('aria-label',help.textContent)}$('options').append(inp);let check=()=>{const bare=s=>norm(s).replace(/[.!?]+$/,'');const typed=['type','review','guess','listen'].includes(mode),answers=mode==='type'?[a,base(w)]:[a];const ok=typed?isCorrectTyped(inp.value,answers):grammarAnswerCorrect(mode,inp.value,a,w)||(mode==='error'&&bare(inp.value)===bare(a));finish(ok,inp.value,!ok&&typed?nearHint(inp.value,answers):'')};btn(tr('بررسی'),check,true);inp.onkeydown=e=>{if(e.key==='Enter')check()};return}for(let o of opts){let b=btn(o,()=>{b.classList.add(o===a?'good':'bad');for(let x of $('options').children)if(x.textContent===a)x.classList.add('good');finish(o===a,o)})}}
function record(w,ok){let day=localDay();let d=activity[day]||{attempts:0,correct:0};d.attempts++;d.correct+=+ok;activity[day]=d;save('wq_activity',activity);const h={attempts:0,correct:0,...hist[key(w)]};h.attempts++;h.correct+=+ok;h.missed=!ok;h.streak=ok?(h.streak||0)+1:0;hist[key(w)]=h;if(applyGameReview(w,mode,ok,sessionTranslation,studyReviews,Date.now()))persistStudyReviews();save('wq_hist',hist)}
function finish(ok,given,hint=''){if(locked)return;$('feedback').dataset.ok=String(ok);$('feedback').dataset.feedback=practiceFeedbackKind(ok,hint);locked=true;let w=queue[i],[q,a]=currentQuestion;logAnswer(w,q,a,given||reviewText("بدون پاسخ","No answer","Keine Antwort"),ok);if(ok)score++;record(w,ok);for(let x of $('options').children)x.disabled=true;$('feedback').replaceChildren();let pair=mode==='nvv'?nvvPair(w):mode==='coll'?collPair(w):null;let nvvTr=pair?nvvTranslations[knownNVV.indexOf(pair.join('|'))]:null;let ct=mode==='coll'&&pair?collInfo(pair):null;let pt=mode==='prep'?prepInfo(w):null;for(let [label,value,dir] of [['',ok?ux('✓ درست','✓ Correct','✓ Richtig'):hint?('≈ '+hint):ux('✗ نیاز به تمرین دوباره','✗ Try again','✗ Noch einmal üben'),'auto'],[ux('پاسخ صحیح','Correct answer','Richtige Antwort'),pt?pt[0]+' '+pt[1]+' + '+pt[2]:pair?pair.join(' '):a,'auto'],[ux('فارسی','Persian','Persisch'),sessionTranslation==='fa'?(w.fa||pt?.[3]||ct?.[2]||nvvTr?.[0]||''):'','rtl'],[ux('انگلیسی','English','Englisch'),w.en||pt?.[4]||ct?.[3]||nvvTr?.[1]||'','ltr'],[mode==='adj'?ux('قاعده','Rule','Regel'):ux('تعریف','Definition','Definition'),mode==='adj'?adjectiveRule(w,lang):w.def,'auto'],[ux('مثال','Example','Beispiel'),w.ex||pt?.[5],'ltr']]){if(!value)continue;let line=document.createElement('div');line.dir=dir;line.className='feedback-line';let title=document.createElement('small');title.textContent=label;if(label)line.append(title,document.createElement('br'));line.append(document.createTextNode(value));$('feedback').append(line)};$('next').hidden=false;$('feedback').focus({preventScroll:true});$('feedback').scrollIntoView({block:'nearest'});updateDashboard();updateStats();if($('miss').checked||$('mode').value==='review')highlight()}$('stop').onclick=()=>{if(gameActive)showResults()};$('next').onclick=()=>{if(!locked)return;i++;render()};$('speak').onclick=()=>{if(!window.speechSynthesis||!queue[i])return;let u=new SpeechSynthesisUtterance(base(queue[i]));u.lang='de-DE';let v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('de'));if(v)u.voice=v;speechSynthesis.cancel();speechSynthesis.speak(u)};refresh();if(!words.length)$('status').textContent=tr('فایل Excel خود را وارد کن یا با واژه‌های نمونه شروع کن.');

function sentenceGame(a){let tokens=shuffle(a.split(/\s+/).map((t,j)=>({t,j}))),chosen=[];let line=document.createElement('p');line.className='sentence-line';$('options').append(line);let tiles=document.createElement('div');tiles.className='tiles';tiles.dir='ltr';$('options').append(tiles);for(let token of tokens){let b=document.createElement('button');b.textContent=token.t;b.dir='ltr';b.onclick=()=>{chosen.push(token.t);line.textContent=chosen.join(' ');b.disabled=true};tiles.append(b)}btn(tr('از اول'),()=>{chosen=[];line.textContent='';for(let b of tiles.children)b.disabled=false});btn(tr('بررسی'),()=>{for(let b of tiles.children)b.disabled=true;const given=chosen.join(' '),ok=acceptsOrder(given,a);finish(ok,given);if(!ok&&sameWords(given,a))$('feedback').append(' · '+say('ترتیب دیگری هم ممکن است درست باشد؛ با مثال مقایسه کن.','Another word order may also be correct; compare with the example.','Auch eine andere Wortstellung kann richtig sein.'))},true)}
function pairGame(){let r=round;queue=uniquePairs(queue,sessionTranslation).slice(0,8);sessionTotal=0;let cards=shuffle(queue.flatMap((w,j)=>[{j,side:0,t:w.w},{j,side:1,t:meaning(w,sessionTranslation)}])),first=null,busy=false,done=0,missed=new Set();$('question').dir='auto';$('question').textContent=mode==='memory'?tr('جفت کارت‌ها را پیدا کن'):tr('کلمه و معنی را انتخاب کن');$('options').replaceChildren();$('feedback').textContent='';delete $('feedback').dataset.ok;delete $('feedback').dataset.feedback;$('next').hidden=true;$('speak').hidden=true;$('progress').max=queue.length;$('progress').value=0;$('counter').textContent=`0 / ${queue.length}`;let grid=document.createElement('div');grid.className='tiles pair-grid';$('options').append(grid);for(let c of cards){let b=document.createElement('button');let hidden=mode==='memory';b.dir='auto';b.textContent=hidden?(lang==='fa'?'؟':'?'):c.t;b.classList.toggle('revealed',!hidden);b.setAttribute('aria-label',hidden?`${lang==='fa'?'کارت بسته':lang==='de'?'Verdeckte Karte':'Hidden card'} ${grid.children.length+1}`:c.t);grid.append(b);b.onclick=()=>{if(busy||b.disabled||first?.b===b)return;b.textContent=c.t;b.setAttribute('aria-label',c.t);b.classList.add('picked','revealed');if(!first){first={c,b};return}let f=first;first=null;if(f.c.j===c.j&&f.c.side!==c.side){b.disabled=f.b.disabled=true;b.classList.add('good');f.b.classList.add('good');record(queue[c.j],!missed.has(c.j));logAnswer(queue[c.j],queue[c.j].w,meaning(queue[c.j],sessionTranslation),meaning(queue[c.j],sessionTranslation),true);done++;$('feedback').dataset.feedback='correct';$('feedback').textContent=ux('✓ جفت درست','✓ Matching pair','✓ Richtiges Paar');$('progress').value=done;$('counter').textContent=`${done} / ${queue.length}`;if(done===queue.length){showResults()}}else{missed.add(c.j);missed.add(f.c.j);logAnswer(queue[f.c.j],f.c.t,f.c.side===0?meaning(queue[f.c.j],sessionTranslation):queue[f.c.j].w,c.t,false);busy=true;$('feedback').dataset.feedback='again';$('feedback').textContent=ux('✗ دوباره تلاش کن','✗ Try another pair','✗ Versuche ein anderes Paar');b.classList.add('bad');f.b.classList.add('bad');setTimeout(()=>{if(r!==round)return;for(let x of [b,f.b]){x.classList.remove('picked','bad');if(hidden){x.textContent=lang==='fa'?'؟':'?';x.classList.remove('revealed');x.setAttribute('aria-label',`${lang==='fa'?'کارت بسته':lang==='de'?'Verdeckte Karte':'Hidden card'} ${[...grid.children].indexOf(x)+1}`)}}busy=false},1100)}}}}
for(let o of $('mode').options){let b=document.createElement('button');b.textContent=o.textContent;b.onclick=()=>{$('mode').value=o.value;highlight();$('chosenGame').scrollIntoView({block:'nearest'});if(!$('start').disabled)$('start').focus()};b.dataset.mode=o.value;$('menu').append(b)}function highlight(){$('verbControls').hidden=$('mode').value!=='verb';let n=gamePool($('mode').value).length;let limit=sessionLimit($('count').value,$('mode').value);$('start').textContent=tr('شروع بازی')+' ('+Math.min(n,limit)+')';$('start').disabled=!n;$('eligibility').textContent=n?'':$('miss').checked?reviewText('اشتباه قبلیِ مناسب در انتخاب فعلی وجود ندارد.','No previous mistakes match the current selection.','Keine passenden früheren Fehler in der aktuellen Auswahl.'):$('mode').value==='review'?reviewText('در انتخاب فعلی واژه‌ای برای مرور آماده نیست.','No words due for review in the current selection.','In der aktuellen Auswahl sind keine Wörter zur Wiederholung fällig.'):(usesTranslation($('mode').value)&&$('mode').value!=='flash'?reviewText('برای زبان انتخابی معنی کافی نیست. زبان معنی یا درس را تغییر بده.','No eligible translations in this language. Choose another lesson or meaning language.','Keine passenden Übersetzungen in dieser Sprache. Wähle eine andere Lektion oder Übersetzungssprache.'):tr('برای این بازی داده کافی نیست. درس دیگری یا نمونه آموزشی انتخاب کن.'));$('suggestDemo').hidden=!!n;updateSessionControls(n);for(let b of gameButtons()){b.classList.toggle('active',b.dataset.mode===$('mode').value);b.setAttribute('aria-pressed',String(b.dataset.mode===$('mode').value))}if(document.getElementById("categories").children.length&&currentView==='practice')updatePicker();if(navigationReady)updateNavigationStatus()}$('mode').onchange=highlight;$('lesson').onchange=highlight;$('miss').onchange=highlight;$('count').value=String(sessionLimit(read('wq_count',10),'study'));$('count').onchange=()=>{save('wq_count',+$('count').value);highlight()};
$('translationLanguage').onchange=()=>{translationLang=normalizeTranslation($('translationLanguage').value);save('wq_translation',translationLang);highlight()};
$('studyDirection').onchange=()=>{studyDirection=normalizeStudyDirection($('studyDirection').value);save('wq_study_direction',studyDirection);highlight()};
save('wq_translation',translationLang);highlight();
for(const m of ['plural','family','error']) $(m+'demo').onclick=()=>grammarDemo(m);
$('prepdemo').onclick=()=>{words=words.filter(w=>w.l!=='Präpositionen demo').concat(prepBank.map(([v,p,k,fa,en,ex])=>({w:v+' '+p,fa,en,ex,l:'Präpositionen demo'})));refresh();$('mode').value='prep';selectSample('Präpositionen demo')};
$('colldemo').onclick=()=>{words=words.filter(w=>w.l!=='Kollokationen demo').concat(collBank.map(([a,b,fa,en])=>({w:a+' '+b,coll:a+'|'+b,fa,en,l:'Kollokationen demo'})));refresh();$('mode').value='coll';selectSample('Kollokationen demo')};
$('nvvdemo').onclick=()=>{words=words.filter(w=>w.l!=='NVV demo').concat(knownNVV.map((p,j)=>({w:p.replace('|',' '),nvv:p,l:'NVV demo',fa:nvvTranslations[j][0],en:nvvTranslations[j][1],ex:''})));refresh();$('mode').value='nvv';selectSample('NVV demo')};
function themeLabel(){const dark=document.body.classList.contains('dark');$('theme').textContent=dark?(lang==='fa'?'☀ حالت روشن':lang==='de'?'☀ Heller Modus':'☀ Light mode'):(lang==='fa'?'☾ حالت تیره':lang==='de'?'☾ Dunkler Modus':'☾ Dark mode');$('theme').setAttribute('aria-pressed',String(dark));document.documentElement.style.colorScheme=dark?'dark':'light'} $('theme').onclick=()=>{document.body.classList.toggle('dark');themeLabel();save('wq_dark',document.body.classList.contains('dark'))};document.body.classList.toggle('dark',read('wq_dark',matchMedia('(prefers-color-scheme: dark)').matches)===true);themeLabel();
$('backup').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({words,hist,activity,journal,studyReviews,edits:read('wq_edits',{})})],{type:'application/json'}));a.download='wortquest-backup.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
$('restore').onchange=async e=>{try{let x=JSON.parse(await e.target.files[0].text());if(!Array.isArray(x.words)||!x.words.every(w=>typeof w.w==='string'&&typeof w.l==='string')||!x.hist||typeof x.hist!=='object'||Array.isArray(x.hist))throw Error('Invalid backup');if(await ask(tr('جایگزینی داده‌های فعلی؟'))){words=x.words.filter(w=>sourceOf(w)!=='library').concat(readyWords);if(x.edits&&typeof x.edits==='object'&&!Array.isArray(x.edits))save('wq_edits',x.edits);applyEdits(words,read('wq_edits',{}));hist=x.hist;if(x.studyReviews&&typeof x.studyReviews==='object'&&!Array.isArray(x.studyReviews)){studyReviews=cleanStudyReviews(x.studyReviews)}migrateHistory(words,hist,studyReviews,translationLang);persistStudyReviews();if(Array.isArray(x.journal)){journal=validJournal(x.journal);journalSave();drawJournal()}if(x.activity&&typeof x.activity==='object'&&!Array.isArray(x.activity)){for(let k of Object.keys(activity))delete activity[k];Object.assign(activity,x.activity);save('wq_activity',activity)}save('wq_hist',hist);refresh();highlight()}}catch(err){$('status').textContent=tr('فایل پشتیبان معتبر نیست.')}e.target.value=''};



// BEGIN ACTIVITY HUB POLICIES
// Existing mode IDs are stable; only presentation order and grouping change.
const groups={
  vocab:['flash','fa','de','def','syn','ant','type','guess','listen','speed'],
  memory:['memory','match'],
  grammar:['article','plural','verb','prep','adj'],
  connections:['coll','nvv'],
  language:['sentence','error','blank'],
  formation:['family','scramble'],
  review:['review']
};
const groupNames={vocab:['واژگان','Vocabulary','Wortschatz'],memory:['حافظه و تطبیق','Memory & matching','Gedächtnis & Zuordnung'],grammar:['گرامر','Grammar','Grammatik'],connections:['ترکیبات','Collocations','Kollokationen'],language:['تمرین جمله','Sentence practice','Satztraining'],formation:['واژه‌سازی و املا','Word formation & spelling','Wortbildung & Rechtschreibung'],review:['مرور زمان‌بندی‌شده','Review due words','Fällige Wörter wiederholen']};
function activityVisibility(getCount){
  const result={};
  for(const modes of Object.values(groups))for(const m of modes){
    result[m]=getCount(m)>=(['match','memory'].includes(m)?2:1);
  }
  return result;
}
function visibleActivities(group,available){
  return (groups[group]||[]).filter(m=>available[m]);
}
function practiceFeedbackKind(ok,hint){return ok?'correct':hint?'near':'again'}
// END ACTIVITY HUB POLICIES
function gameButtons(){return [...$('menu').querySelectorAll('button[data-mode]')]}
for(let [g,ms] of Object.entries(groups))for(let m of ms){
  let b=$('menu').querySelector('[data-mode="'+m+'"]');b.dataset.group=g;
}
function groupLabels(){for(let b of gameButtons()){let g=groupNames[b.dataset.group];if(g)b.dataset.category=g[lang==='fa'?0:lang==='en'?1:2]}}
for(let x of ['personal','practice','readyLibrary'])$(x).onclick=()=>{source=x==='readyLibrary'?'library':x;selected=new Set(words.filter(w=>sourceOf(w)===source).map(w=>w.l));libraryUI();highlight()};$('allLessons').onclick=()=>{selected=new Set(words.filter(w=>sourceOf(w)===source).map(w=>w.l));libraryUI();highlight()};$('noLessons').onclick=()=>{selected.clear();libraryUI();highlight()};$('suggestDemo').onclick=()=>{let m=$('mode').value;let id=({plural:'pluraldemo',family:'familydemo',error:'errordemo',prep:'prepdemo',coll:'colldemo',nvv:'nvvdemo',verb:'verbdemo'})[m]||'demo';$(id).click();$('mode').value=m;highlight()};
Object.assign(translations,{'کتابخانه شخصی':['My library','Meine Bibliothek'],'افزودن فایل و تنظیمات':['Add files & settings','Dateien hinzufügen & Einstellungen'],'کتابخانه تمرینی':['Practice library','Übungsbibliothek'],'انتخاب درس':['Choose lessons','Lektionen auswählen'],'درس‌های من':['My lessons','Meine Lektionen'],'انتخاب همه':['Select all','Alle auswählen'],'لغو انتخاب':['Clear selection','Auswahl aufheben'],'انتخاب بازی':['Choose a game','Lernspiel auswählen'],'تمرین با نمونه‌ها':['Practice with examples','Mit Beispielen üben'],'واژه':['words','Wörter'],'تغییر نام':['Rename','Umbenennen'],'حذف':['Delete','Löschen'],'نام جدید درس':['New lesson name','Neuer Lektionsname'],'این درس حذف شود؟':['Delete this lesson?','Diese Lektion löschen?'],'هنوز درسی وجود ندارد.':['No lessons yet.','Noch keine Lektionen vorhanden.'],'ورود فایل را تأیید می‌کنی؟':['Confirm import?','Import bestätigen?'],'برای این بازی داده کافی نیست. درس دیگری یا نمونه آموزشی انتخاب کن.':['Not enough eligible words. Choose another lesson or practice examples.','Nicht genügend passende Wörter. Wähle eine andere Lektion oder Übungsbeispiele.']});

Object.assign(translations,{'زبان رابط':['Interface language','Sprache der Benutzeroberfläche'],'صرف فعل':['Verb conjugation','Verbkonjugation'],'زمان فعل':['Tense','Zeitform'],'روش تمرین':['Practice mode','Lernmodus']});
$('verbdemo').onclick=()=>{let l='Verbkonjugation · Beispiele';words=words.filter(w=>!(isPractice(w)&&w.l===l)).concat(Object.keys(verbBank).map(w=>({w,l,sourceType:'practice',fa:'',en:''})));refresh();$('mode').value='verb';selectSample(l)};
$('verbTense').onchange=highlight;
const iconPaths={
  vocab:'M12 6Q7 3 3 5v14q5-2 9 1 4-3 9-1V5q-5-2-9 1v14',
  memory:'M9 3H4a1 1 0 0 0-1 1v5h2a2 2 0 1 1 0 4H3v7h7v-2a2 2 0 1 1 4 0v2h7v-7h-2a2 2 0 1 1 0-4h2V3h-7v2a2 2 0 1 1-4 0V3z',
  grammar:'M2 9l10-5 10 5-10 5-10-5z M6 11v6q6 5 12 0v-6 M22 9v7',
  connections:'M10 13a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-2 2 M14 11a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l2-2',
  language:'M4 20l5-1 12-12-5-5L4 14z M13 5l5 5',
  formation:'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z M5 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M19 16a3 3 0 1 0 0 6 3 3 0 0 0 0-6z M10 10l-4 6 M14 10l4 6',
  review:'M20 11a8 8 0 1 0-3 7 M20 4v7h-7'
};
function categoryIcon(group){
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.classList.add('game-icon');
  const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',iconPaths[group]);svg.append(path);return svg;
}
const staticNodes=[];const walker=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT);while(walker.nextNode()){let n=walker.currentNode;if(n.parentElement.closest('#language,#dashboard,#menu,#status,#stats,#game,#lesson'))continue;let t=n.textContent.trim();if(translations[t])staticNodes.push([n,t]);}function applyLanguage(){$('heroTitle').textContent=lang==='de'?'Kleine Schritte. Große Fortschritte.':lang==='en'?'Small steps. Meaningful progress.':'قدم‌های کوچک، پیشرفت بزرگ';document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';$('language').value=lang;for(let [n,t] of staticNodes)n.textContent=tr(t);for(let b of gameButtons()){let o=[...$('mode').options].find(o=>o.value===b.dataset.mode);if(o)b.textContent=o.textContent} groupLabels();$('next').textContent=tr('بعدی');$('speak').textContent=tr('🔊 تلفظ');refresh();highlight();drawJournal()}$('language').onchange=()=>{lang=$('language').value;save('wq_lang',lang);applyLanguage()};applyLanguage();drawJournal();$("library").open=!words.length;

let openGroup=null;
function ux(f,e,d){return lang==='fa'?f:lang==='en'?e:d}
function updatePicker(){
  const current=$('mode').value, buttons=gameButtons();
  const available=activityVisibility(m=>gamePool(m).length);
  // All modes remain discoverable; eligibility controls starting, not visibility.
  const visible=new Set(groups[openGroup]||[]);
  for(const b of buttons){
    const m=b.dataset.mode;
    b.hidden=!visible.has(m);
    b.dataset.available=String(available[m]);
    b.textContent=modeName(m)+(available[m]?'':ux(' · فعلاً آماده نیست',' · Not ready',' · Noch nicht verfügbar'));
  }
  $('menu').hidden=!visible.size;
  for(const b of $('categories').children){
    const group=b.dataset.group,total=groups[group].length,count=visibleActivities(group,available).length;
    b.hidden=false;
    b.setAttribute('aria-expanded',String(group===openGroup));
    b.querySelector('small').textContent=count===total?total+' '+ux('بازی','games','Spiele'):ux(count+' از '+total+' آماده',count+' of '+total+' available',count+' von '+total+' verfügbar');
  }
  $('activityEmpty').hidden=Object.values(available).some(Boolean);
  $('activityEmpty').textContent=ux('برای انتخاب فعلی تمرینی وجود ندارد. زبان معنی یا واژه‌ها و فیلترها را تغییر بده.','No activities match this selection. Change the meaning language, lessons or filters.','Keine passenden Übungen. Ändere Übersetzungssprache, Lektionen oder Filter.');
  const selected=visible.has(current), ready=selected&&available[current];
  $('chosenGame').textContent=selected?ux('بازی انتخاب‌شده: ','Selected game: ','Gewähltes Spiel: ')+modeName(current):openGroup?ux('یک بازی از این دسته انتخاب کن.','Choose a game in this category.','Wähle ein Spiel in dieser Kategorie.'):'';
  $('chosenGame').hidden=!openGroup;
  $('start').disabled=!ready;
  $('start').hidden=!ready;
  $('eligibility').hidden=!selected;
  if(selected&&!ready){
    $('eligibility').textContent=current==='review'?ux('هنوز واژه‌ای در این انتخاب برای مرور موعدرسیده نیست.','No words are due for review in this selection yet.','In dieser Auswahl sind noch keine Wörter zur Wiederholung fällig.'):
      ['memory','match'].includes(current)?ux('حداقل دو جفت واژه و معنی متفاوت لازم است. انتخابت را گسترش بده.','At least two distinct word–meaning pairs are needed. Expand your selection.','Mindestens zwei eindeutige Wort-Bedeutungs-Paare sind nötig. Erweitere deine Auswahl.'):
      $('miss').checked?ux('اشتباه قبلی مناسبی نیست. فیلتر اشتباهات را بردار.','No matching mistakes. Turn off the mistakes filter.','Keine passenden Fehler. Deaktiviere den Fehlerfilter.'):
      ux('برای این بازی داده کافی نیست. درس، زبان معنی یا نمونه‌های تمرینی را تغییر بده.','Not enough eligible data. Change lessons, meaning language or use practice examples.','Nicht genügend passende Daten. Wähle andere Lektionen, eine andere Übersetzungssprache oder Übungsbeispiele.');
  }
  if(selected&&ready&&current==='adj')$('eligibility').textContent=ux('تمرین مستقل با مثال‌های آماده؛ پسوند یا صفت کامل را بنویس.','Independent grammar examples. Enter the ending or the full adjective.','Eigenständige Grammatikbeispiele. Gib die Endung oder das ganze Adjektiv ein.');
  if(!ready)$('sessionAvailability').textContent='';
  $('suggestDemo').hidden=!selected||ready||current==='review'||current==='adj'||$('miss').checked;
  $('verbControls').hidden=current!=='verb'||!selected;
  $('stepHelp').textContent=ux('کتابخانه عمومی نمونه‌های مستقل تازه دارد. برای تمرین واژگان کلاس، فایل شخصی‌ات را وارد کن.','The public starter library has independent examples. Import your own vocabulary for class-specific practice.','Die öffentliche Einstiegsbibliothek enthält eigenständige Beispiele. Importiere eigenen Wortschatz zum Üben für den Kurs.');
  $('quickDemo').hidden=false;
}
function buildPicker(){
  const buttons=gameButtons();
  $('categories').replaceChildren();
  for(const [g,ms] of Object.entries(groups)){
    const b=document.createElement('button');b.type='button';b.className='activity-category';b.dataset.group=g;
    b.setAttribute('aria-controls','menu');b.setAttribute('aria-expanded','false');
    const icon=document.createElement('span');icon.className='category-icon';icon.append(categoryIcon(g));
    const label=document.createElement('strong');label.textContent=ux(...groupNames[g]);
    const count=document.createElement('small');b.append(icon,label,count);
    b.onclick=()=>{openGroup=openGroup===g?null:g;highlight()};
    $('categories').append(b);
    for(const m of ms)$('menu').append(buttons.find(b=>b.dataset.mode===m));
  }
  for(let [id,t] of Object.entries({quickReady:['شروع با واژگان آماده','Start with ready-made vocabulary','Mit fertigem Wortschatz starten'],readyLibrary:['کتابخانه آماده','Ready-to-use vocabulary','Lernbibliothek'],stepOne:['۱. انتخاب واژگان','1. Choose vocabulary','1. Wortschatz auswählen'],stepTwo:['۲. یادگیری و تمرین','2. Learn or practice','2. Lernen oder üben'],pickerHelp:['دسته‌ای را باز کن و بازی دلخواهت را انتخاب کن.','Open a category and choose a game.','Öffne eine Kategorie und wähle ein Spiel.'],quickDemo:['شروع با نمونه‌ها','Try sample words','Mit Beispielwörtern starten'],quickImport:['افزودن فایل واژگان','Add vocabulary file','Wortschatzdatei hinzufügen'],settingsTitle:['فیلترهای بازی','Game filters','Spielfilter'],progressTitle:['پیشرفت من','My progress','Mein Lernfortschritt'],practiceLinksTitle:['تمرین من','Your practice','Deine Übungen'],practiceMistakes:['مرور اشتباهات','Review mistakes','Fehler wiederholen'],practiceProgress:['مشاهده پیشرفت','View progress','Fortschritt ansehen']}))$(id).textContent=ux(...t);
  updatePicker();
}
$('quickReady').onclick=()=>{$('readyLibrary').click();$('mode').value='def';highlight()};$('quickDemo').onclick=()=>{$('demo').click();$('mode').value='fa';highlight()};$('quickImport').onclick=()=>{$('library').open=true;$('file').click()};
const oldApplyLanguage=applyLanguage;applyLanguage=function(){oldApplyLanguage();buildPicker()};buildPicker();

function guideVisibility(show){$('welcomeGuide').hidden=!show;$('guideToggle').setAttribute('aria-expanded',String(show));save('wq_guide_seen',!show)}
function guideLabels(){for(const [id,t] of Object.entries({guideToggle:['راهنمای شروع','Getting started','Kurzanleitung'],guideTitle:['در سه قدم شروع کن','Start in three steps','In drei Schritten starten'],guide1:['با شروع سریع یادگیری را آغاز کن یا از کتابخانه واژه انتخاب کن.','Use Quick start immediately, or choose vocabulary in the library.','Starte direkt oder wähle Wortschatz in der Bibliothek.'],guide2:['درس را انتخاب کن و سپس یادگیری یا تمرین را شروع کن.','Choose lessons, then continue to learning or practice.','Wähle Lektionen und fahre mit Lernen oder Üben fort.'],guide3:['تعداد کلمات را تعیین کن؛ در پایان نتیجه را ببین.','Choose a session size and review your results at the end.','Wähle den Umfang der Runde und sieh dir am Ende das Ergebnis an.'],guidePrivacy:['پیشرفت فقط در همین مرورگر ذخیره می‌شود. برای انتقال آن پشتیبان بگیر.','Progress stays in this browser. Export a backup to transfer it.','Dein Fortschritt bleibt in diesem Browser. Exportiere eine Sicherung für die Übertragung.'],guideClose:['آماده‌ام','Ready to start','Los geht’s']}))$(id).textContent=ux(...t)}
$('guideToggle').onclick=()=>guideVisibility($('welcomeGuide').hidden);$('guideClose').onclick=()=>{guideVisibility(false);navigate('library')};const guideApply=applyLanguage;applyLanguage=function(){guideApply();guideLabels()};guideLabels();guideVisibility(false);

const brandApply=applyLanguage;function brandLabels(){themeLabel();$('credit').textContent=ux('توسعه‌دهنده: سارا صدرجهانی','Developed by Sara Sadr Jahani','Entwickelt von Sara Sadr Jahani');$('portfolioLink').textContent=ux('پورتفولیو','Portfolio','Portfolio');$('issueLink').textContent=ux('گزارش مشکل','Report an issue','Problem melden')}applyLanguage=function(){brandApply();brandLabels()};brandLabels();

async function loadLessonLibrary(){if(location.protocol==='file:')return;try{const root=new URL('data/library/',location.href);const response=await fetch(new URL('manifest.json',root));if(!response.ok)throw Error('Manifest unavailable');const manifest=await response.json();const reviewOnly=manifest.releaseStatus==='local-review-candidate'&&manifest.reviewRequired===true;if(!reviewOnly&&manifest.catalogueGeneration!=='independent-v1')throw Error('Older catalogue; using bundled data');if(manifest.version!==2||!Array.isArray(manifest.lessons)||!manifest.lessons.length||manifest.lessons.some(p=>p.rightsStatus!==(manifest.releaseStatus==='local-review-candidate'&&manifest.reviewRequired===true?'reviewed-candidate':'original-demo')))throw Error('Invalid public catalog');const packs=await Promise.all(manifest.lessons.map(async p=>{const r=await fetch(new URL(p.path,root));if(!r.ok)throw Error(p.path);const data=await r.json();if(!Array.isArray(data)||data.length!==p.count||!data.length)throw Error('Invalid pack');if(!reviewOnly&&(!p.contentOrigin||data.some(w=>w.contentOrigin!==p.contentOrigin)))throw Error('Mixed catalogue generations');const lessonKey=data[0].l;if(typeof lessonKey!=='string'||!data.every(w=>w.l===lessonKey))throw Error('Invalid pack key');const meta=p;if(!meta||meta.lessonKey!==lessonKey||typeof meta.level!=='string'||!/^([ABC][12]\+?)$/.test(meta.level)||typeof meta.title!=='string'||!meta.title.trim())throw Error('Invalid pack metadata');return {data,meta}}));const nextCatalog=new Map(packs.map(({meta})=>[meta.lessonKey,meta]));if(nextCatalog.size!==packs.length)throw Error('Duplicate pack key');libraryCatalog=nextCatalog;readyWords=packs.flatMap(({data})=>data);words=words.filter(w=>w.sourceType!=='library').concat(readyWords);applyEdits(words,read('wq_edits',{}));refresh()}catch(e){console.warn('Using bundled vocabulary',e)}}
// Independent, unscored learning mode. It never writes to the game history or mistake journal.
function studyLabels(){
  const labels={studyTitle:['یادگیری با فلش‌کارت','Study flashcards','Mit Lernkarten lernen'],studyPrev:['قبلی','Previous','Zurück'],studySpeak:['تلفظ','Pronunciation','Aussprache'],studyClose:['پایان مطالعه','End study session','Lernen beenden'],studyAgain:['مرور دوباره','Study again','Nochmal lernen'],ratingPrompt:['چقدر واژه را به خاطر داشتی؟','How well did you remember?','Wie gut hast du dich erinnert?'],rateAgain:['بلد نبودم','Did not know','Nicht gewusst'],rateHard:['مطمئن نبودم','Not sure','Unsicher'],rateGood:['بلد بودم','Knew it','Gewusst']};
  for(const [id,t] of Object.entries(labels))$(id).textContent=reviewText(...t);
  $('studyProgress').setAttribute('aria-label',reviewText('کارت‌های پاسخ‌داده شده','Cards revealed','Aufgedeckte Karten'));
}
function studyField(label,value,language,dir,parent=$('studyFields'),answer=false){
  if(typeof value!=='string'||!value.trim())return;
  const field=document.createElement('div');field.className='study-field';
  const heading=document.createElement('small');heading.textContent=label;
  const text=document.createElement('p');text.lang=language;text.dir=dir;text.textContent=value;if(answer)text.className='study-answer';if(label==='Plural')text.className='ruhig-plural';
  field.append(heading,text);if(typeof words!=='undefined'&&words.some(w=>(w.ex&&w.ex===text.textContent)||(w.mine&&w.mine===text.textContent)))field.append(listenButton(text.textContent));parent.append(field);
}
function renderStudy(){
  if(!studySession)return;
  studyLabels();
  const st=studySession,total=st.cards.length;
  $('studyProgress').max=total;$('studyProgress').value=st.viewed.size;
  $('learnMeta').textContent=reviewText('کارت ','Card ','Karte ')+(st.done?total:st.index+1)+' / '+total;
  $('studyCard').hidden=st.done;$('studyActions').hidden=st.done;$('studyRating').hidden=st.done||!st.revealed;
  if(st.done){
    const ratings=[...st.ratings.values()].map(r=>r.rating),good=ratings.filter(r=>r==='good').length,hard=ratings.filter(r=>r==='hard').length,again=ratings.filter(r=>r==='again').length;
    $('studySummary').textContent=reviewText('کارت‌های دیده‌شده: ','Cards revealed: ','Aufgedeckte Karten: ')+st.viewed.size+' / '+total+' · '+reviewText('بلد بودم: ','Knew it: ','Gewusst: ')+good+' · '+reviewText('مطمئن نبودم: ','Not sure: ','Unsicher: ')+hard+' · '+reviewText('بلد نبودم: ','Did not know: ','Nicht gewusst: ')+again+' · '+reviewText('بدون ارزیابی: ','Not rated: ','Nicht bewertet: ')+(total-ratings.length);
    $('studyRetry').hidden=!st.marked.size;
    $('studyRetry').textContent=reviewText('مرور کارت‌های دشوار','Review difficult cards','Schwierige Karten wiederholen')+' ('+st.marked.size+')';
    return;
  }
  const w=st.cards[st.index],reverse=st.direction==='reverse',target=st.translation,term=$('studyTerm');
  term.textContent=reverse?meaning(w,target):w.w;term.lang=reverse?(target==='fa'?'fa':'en'):'de';term.dir=reverse&&target==='fa'?'rtl':'ltr';
  $('studyPromptLanguage').textContent=reverse?translationName(target):'Deutsch';
  $('studyRecallHint').hidden=st.revealed;
  $('studyRecallHint').textContent=reviewText('پیش از نمایش پاسخ، سعی کن آن را به خاطر بیاوری.','Try to recall the answer before revealing it.','Versuche dich an die Antwort zu erinnern.');
  $('studySpeak').hidden=reverse&&!st.revealed;$('studySpeak').disabled=!window.speechSynthesis;
  $('studyFields').replaceChildren();$('studyFields').hidden=!st.revealed;
  $('studyFlip').textContent=st.revealed?reviewText('پنهان کردن پاسخ','Hide answer','Antwort verbergen'):reviewText('نمایش پاسخ','Show answer','Antwort anzeigen');
  $('studyFlip').setAttribute('aria-expanded',String(st.revealed));
  $('studyPrev').disabled=st.index===0;
  $('studyNext').textContent=st.revealed?reviewText('ادامه بدون ارزیابی','Next without rating','Weiter ohne Bewertung'):reviewText('رد کردن کارت','Skip card','Karte überspringen');
  const marked=st.marked.has(st.index);
  $('studyMark').textContent=marked?reviewText('✓ نشان‌شده برای این جلسه','✓ Marked for this session','✓ Für diese Runde markiert'):reviewText('نشان برای این جلسه','Mark for this session','Für diese Runde markieren');
  $('studyMark').setAttribute('aria-pressed',String(marked));
  if(st.revealed){
    if(reverse)studyField('Deutsch',w.w,'de','ltr',$('studyFields'),true);
    else if(target==='fa')studyField('فارسی',w.fa,'fa','rtl',$('studyFields'),true);
    else studyField('English',w.en,'en','ltr',$('studyFields'),true);
    if(typeof w.plural==='string'&&w.plural.trim())studyField('Plural',w.plural,'de','ltr');
    if(target==='fa'&&w.en)studyField('English',w.en,'en','ltr');
    studyField('Beispiel',w.ex,'de','ltr');
    const extra=[];
    if(w.def)extra.push(reviewText('تعریف','Definition','Definition'));
    if(w.syn)extra.push(reviewText('مترادف','Synonyms','Synonyme'));
    // Keep English-only study usable and the optional Persian translation out of the primary English answer.
    if(target==='en'&&w.fa)extra.push('فارسی');
    if(extra.length){
      const details=document.createElement('details'),summary=document.createElement('summary');
      summary.textContent=extra.join(reviewText('، ', ', ', ', '));
      details.append(summary);$('studyFields').append(details);
      if(!reverse&&!meaning(w,target))details.open=true;
      studyField('Definition',w.def,'de','ltr',details);studyField('Synonyme',w.syn,'de','ltr',details);
      if(target==='en'&&w.fa)studyField('فارسی',w.fa,'fa','rtl',details);
    }
  }
}
function beginStudy(cards,target=translationLang,direction=studyDirection){
  if(!cards.length)return;
  if(gameActive&&!confirm(reviewText('بازی فعلی متوقف شود؟ پاسخ‌های ثبت‌شده حفظ می‌شوند.','Stop the current game? Recorded answers will be kept.','Laufendes Spiel beenden? Gespeicherte Antworten bleiben erhalten.')))return;
  clearInterval(timer);round++;locked=true;gameActive=false;
  studySession=makeStudySession(cards);studySession.translation=target;studySession.direction=normalizeStudyDirection(direction);renderStudy();navigate('study',{internal:true,replace:currentView==='study-results'});
}
function startConfiguredStudy(dueOnly=false){
  const cards=studyQueue(shuffle(studyPool()),studyReviews,translationLang,studyDirection,Date.now(),dueOnly).slice(0,sessionLimit($('count').value,'study'));
  beginStudy(cards);
}
$('learnStart').onclick=()=>startConfiguredStudy(false);
$('learnDue').onclick=()=>startConfiguredStudy(true);
$('studyFlip').onclick=()=>{if(!studySession||studySession.done)return;studySession.revealed=!studySession.revealed;if(studySession.revealed)studySession.viewed.add(studySession.index);renderStudy();if(studySession.revealed)$('ratingPrompt').focus({preventScroll:true})};
$('studyMark').onclick=()=>{const st=studySession;if(!st||st.done)return;st.marked.has(st.index)?st.marked.delete(st.index):st.marked.add(st.index);renderStudy()};
$('studyPrev').onclick=()=>{moveStudy(studySession,-1);renderStudy();$('studyFlip').focus({preventScroll:true})};
function advanceStudy(){renderStudy();if(studySession.done)finishStudy();else $('studyFlip').focus({preventScroll:true})}
$('studyNext').onclick=()=>{moveStudy(studySession,1);advanceStudy()};
for(const [id,rating] of [['rateAgain','again'],['rateHard','hard'],['rateGood','good']])$(id).onclick=()=>{if(!applyStudyRating(studySession,rating,studyReviews,Date.now()))return;const persisted=persistStudyReviews();advanceStudy();if(!persisted){$('studyProgress').setAttribute('title',reviewText('ذخیره مرور در دسترس نیست.','Review storage unavailable.','Speichern nicht möglich.'));alert(reviewText('مرور در این مرورگر ذخیره نشد.','Review could not be saved in this browser.','Wiederholung konnte nicht gespeichert werden.'))}};
$('studyRetry').onclick=()=>beginStudy(studySession.cards.filter((_,idx)=>studySession.marked.has(idx)),studySession.translation,studySession.direction);
$('studyAgain').onclick=()=>beginStudy(shuffle(studySession.cards),studySession.translation,studySession.direction);
$('studyClose').onclick=()=>{if(studySession)finishStudy()};
$('studySpeak').onclick=()=>{
  if(!window.speechSynthesis||!studySession||studySession.done||(studySession.direction==='reverse'&&!studySession.revealed))return;
  const u=new SpeechSynthesisUtterance(studySession.cards[studySession.index].w);u.lang='de-DE';
  const v=speechSynthesis.getVoices().find(v=>v.lang.startsWith('de'));if(v)u.voice=v;
  speechSynthesis.cancel();speechSynthesis.speak(u);
};
document.addEventListener('keydown',e=>{
  if(currentView!=='study'||!studySession||studySession.done||e.ctrlKey||e.altKey||e.metaKey||e.repeat||e.target.closest?.('input,textarea,select,summary,[contenteditable=true]'))return;
  if(studySession.revealed&&['1','2','3'].includes(e.key)){e.preventDefault();$(['rateAgain','rateHard','rateGood'][Number(e.key)-1]).click()}
  else if(e.code==='Space'&&!e.target.closest?.('button,a')){e.preventDefault();$('studyFlip').click()}
});
const studyApply=applyLanguage;
applyLanguage=function(){studyApply();studyLabels();if(studySession&&!$('learnPanel').hidden)renderStudy()};
studyLabels();

// Lightweight view controller: only navigation state, not another application or data store.
function selectionLabel(){
  const eligible=words.filter(eligibleLesson),lessons=[...new Set(eligible.map(w=>w.l))];
  const count=lessons.length+' '+(lessons.length===1?reviewText('درس','lesson','Lektion'):reviewText('درس','lessons','Lektionen'))+' · '+eligible.length+' '+reviewText('واژه','words','Wörter');
  return count+(lessons.length===1?' · '+lessonLabel(lessons[0]):'');
}
function updateNavigationStatus(){
  const hasSelection=words.some(eligibleLesson), label=selectionLabel();
  for(const id of ['activitiesSelection','activitySelection'])$(id).textContent=label;
  if(currentView==='home'){
  todayHome();
  $('homeSelection').textContent=label+' · '+modeName(studyDirection==='reverse'?'de':'fa',translationLang);
  $('quickIntro').textContent=reviewText('بدون تنظیمات، یک جلسه کوتاه را شروع کن.','Start a short flashcard session without setup.','Starte eine kurze Lernrunde ohne Einstellungen.');
  }
  $('libraryContinue').disabled=!hasSelection;
  $('libraryContinue').textContent=reviewText('ادامه','Continue','Weiter');
  $('stepTwo').textContent=currentView==='learn'?reviewText('تنظیم جلسه یادگیری','Set up flashcards','Lernkarten vorbereiten'):reviewText('انتخاب فعالیت','Choose an activity','Aktivität auswählen');
  $('learnLaunch').hidden=currentView!=='learn';$('studyDirectionControl').hidden=currentView!=='learn';

  $('practiceConfig').hidden=currentView!=='practice';$('practiceLinks').hidden=currentView!=='practice';
  $('gameHeading').textContent=modeName(mode,sessionTranslation)+(usesTranslation(mode)&&mode!=='fa'&&mode!=='de'?' · '+translationName(sessionTranslation):'');
}
function navigationLabels(){
  const labels={
    navHomeText:['امروز','Today','Heute'],navLibraryText:['کتابخانه','Library','Bibliothek'],navLearnText:['فلش‌کارت','Flashcards','Lernkarten'],navPracticeText:['بازی‌ها','Games','Spiele'],navProgressText:['پیشرفت','Progress','Fortschritt'],
    heroTitle:['هر روز، کمی آلمانی','Learn a little, every day.','Jeden Tag ein bisschen Deutsch.'],
     homeChooseText:['کتابخانه واژگان','Vocabulary library','Wortschatzbibliothek'],homeLearnText:['فلش‌کارت','Flashcards','Lernkarten'],homePracticeText:['تمرین و بازی','Practice games','Lernspiele'],homeProgressText:['پیشرفت من','My progress','Mein Fortschritt'],
    activitiesHeading:['انتخاب فعالیت','Choose an activity','Aktivität auswählen'],activitiesEdit:['تغییر درس‌ها','Change lessons','Lektionen ändern'],
    chooseLearnTitle:['یادگیری','Learn','Lernen'],chooseLearnDesc:['با فلش‌کارت، معنی و مثال را مرور کن.','Explore meanings and examples with flashcards.','Bedeutungen und Beispiele mit Lernkarten erkunden.'],
    choosePracticeTitle:['تمرین','Practice','Üben'],choosePracticeDesc:['با یکی از ۲۴ بازی، خودت را بسنج.','Test yourself with one of 24 games.','Teste dich mit einem von 24 Lernspielen.'],
    pickerBack:['فعالیت‌ها','Activities','Aktivitäten'],pickerEdit:['تغییر درس‌ها','Change lessons','Lektionen ändern'],
    resultHeading:['نتیجه تمرین','Session review','Übungsrückblick'],resultBack:['بازگشت به بازی‌ها','Back to games','Zurück zu den Spielen'],
    studyResultTitle:['نتیجه یادگیری','Study summary','Lernrückblick'],studyResultBack:['بازگشت به یادگیری','Back to learning','Zurück zum Lernen'],studyToPractice:['شروع تمرین','Practice games','Lernspiele üben'],
    stop:['پایان تمرین','End session','Runde beenden']
  };
  for(const [id,t] of Object.entries(labels))$(id).textContent=reviewText(...t);
  $('mainNav').setAttribute('aria-label',reviewText('منوی اصلی','Main navigation','Hauptnavigation'));
  $('progress').setAttribute('aria-label',reviewText('پیشرفت تمرین','Practice progress','Übungsfortschritt'));
  $('stepOne').textContent=reviewText('انتخاب واژگان','Choose vocabulary','Wortschatz auswählen');
  updateNavigationStatus();
}
function updateStudyProgress(){
  const records=Object.values(studyReviews),now=Date.now();
  $('flashProgressTitle').textContent=reviewText('مرور فلش‌کارت','Flashcard review','Lernkarten-Wiederholung');
  $('flashProgressSummary').textContent=records.length+' '+reviewText('کارت ارزیابی‌شده','rated cards','bewertete Karten')+' · '+records.filter(r=>r.due<=now).length+' '+reviewText('آماده مرور','due for review','fällig');
  $('flashProgressLearn').textContent=reviewText('انتخاب فلش‌کارت','Choose flashcards','Lernkarten auswählen');
}
$('flashProgressLearn').onclick=()=>navigate('learn');
function hashView(){return location.hash.slice(1).toLowerCase()||'home'}
function writeViewHistory(view,replace){
  try{history[replace?'replaceState':'pushState']({wortquestView:view},'', '#'+view)}catch(_){/* navigation still works if browser denies URL updates */}
}
function activateView(view,{focus=true}={}){
  if(view==='practice'&&currentView!=='practice')openGroup=null;
  currentView=view;document.body.dataset.view=view;document.body.dataset.focus=String(isFocusView(view));
  for(const panel of document.querySelectorAll('[data-view]')){
    if(panel===document.body)continue;
    panel.hidden=!panel.dataset.view.split(' ').includes(view);
  }
  $('mainNav').hidden=isFocusView(view);
  const active=navView(view);
  for(const b of $('mainNav').querySelectorAll('[data-route]')){
    if(b.dataset.route===active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');
  }
  navigationLabels();
  if(view==='learn')updateSessionControls(gamePool($('mode').value).length);
  if(view==='practice')highlight();
  if(view==='progress'){updateDashboard();drawJournal();updateStudyProgress()}
  if(focus){
    window.scrollTo(0,0);
    const heading={home:'heroTitle',today:'todayTitle',library:'stepOne',activities:'activitiesHeading',learn:'stepTwo',practice:'stepTwo',study:'studyTitle',game:'gameHeading',results:'resultHeading','study-results':'studyResultTitle',progress:'progressTitle'}[view];
    $(heading).setAttribute('tabindex','-1');$(heading).focus({preventScroll:true});
  }
}
function abandonActiveView(){
  if(!isFocusView(currentView))return true;
  const message=currentView==='study'?reviewText('از جلسه یادگیری خارج می‌شوی؟ ارزیابی‌ها ذخیره شده‌اند، اما این جلسه پایان می‌یابد.','Leave studying? Ratings are saved, but this session ends.','Lernrunde verlassen? Bewertungen bleiben gespeichert, die Runde endet.'):reviewText('از تمرین خارج می‌شوی؟ پاسخ‌های ثبت‌شده حفظ می‌شوند.','Leave practice? Recorded answers are kept.','Übung verlassen? Gespeicherte Antworten bleiben erhalten.');
  if(!confirm(message))return false;
  clearInterval(timer);round++;locked=true;gameActive=false;
  if(window.speechSynthesis)speechSynthesis.cancel();
  if(currentView==='study')studySession=null;
  return true;
}
function navigate(requested,{internal=false,replace=false,fromHistory=false,focus=true}={}){
  const hasSelection=words.some(eligibleLesson);
  const target=resolveView(requested,hasSelection,internal);
  if(target==='library')nextAfterLibrary=['learn','practice','activities'].includes(requested)?requested:'activities';
  if(target===currentView){
    if(fromHistory&&hashView()!==target)writeViewHistory(target,true);
    return;
  }
  if(!internal&&!abandonActiveView()){
    if(fromHistory)writeViewHistory(currentView,false);
    return;
  }
  if(!fromHistory||hashView()!==target)writeViewHistory(target,replace||fromHistory);
  activateView(target,{focus});
}
function finishStudy(){
  if(!studySession)return;
  studySession.done=true;renderStudy();
  if(window.speechSynthesis)speechSynthesis.cancel();
  navigate('study-results',{internal:true,replace:true});
}
for(const button of $('mainNav').querySelectorAll('[data-route]'))button.onclick=()=>navigate(button.dataset.route);
$('homeChoose').onclick=()=>navigate('library');
$('homeLearn').onclick=()=>navigate('learn');
$('homePractice').onclick=()=>navigate('practice');
$('homeProgress').onclick=()=>navigate('progress');
/*@domain:today*/
let today=null;
const say=(fa,en,de)=>lang==='fa'?fa:lang==='de'?de:en;
function todayIntroduced(){const x=read('wq_today',null);return x&&x.day===localDay()?x.count:0}
function todayPlan(){
  const pool=uniqueStudyWords(words.filter(w=>eligibleLesson(w)&&meaning(w,translationLang)));
  return buildTodayPlan(pool,studyReviews,translationLang,Date.now(),TODAY_NEW_LIMIT-todayIntroduced(),shuffle);
}
function todayHasWords(){return words.some(w=>eligibleLesson(w)&&meaning(w,translationLang))}
function todayHome(){
  const plan=todayPlan(),fresh=plan.filter(x=>x.kind==='intro').length;
  const empty=!todayHasWords();
  $('homeQuick').disabled=!plan.length&&!empty;
  $('homeQuick').textContent=empty?say('انتخاب درس','Choose lessons','Lektionen wählen'):plan.length?say('تمرین امروز','Today’s practice','Heute üben')+` · ${plan.length-fresh} ${say('مرور','review','Wiederholung')} + ${fresh} ${say('جدید','new','neu')}`:say('کار امروز تمام شد','Done for today','Für heute fertig');
  onboardingView();
}
function startToday(){
  if(!todayHasWords()){navigate('library');return}
  const queue=todayPlan();if(!queue.length)return;
  today={queue,index:0,target:translationLang,retries:new Map()};
  navigate('today',{internal:true});renderToday();
}
function saveTodayAnswer(word,direction,ok){
  const id=studyReviewKey(word,today.target,direction);
  studyReviews[id]=nextStudyReview(studyReviews[id],ok?'good':'again',Date.now());persistStudyReviews();
  const day=localDay(),d=activity[day]||{attempts:0,correct:0};d.attempts++;d.correct+=+ok;activity[day]=d;save('wq_activity',activity);
  const h={attempts:0,correct:0,...hist[key(word)]};h.attempts++;h.correct+=+ok;h.missed=!ok;h.streak=ok?(h.streak||0)+1:0;hist[key(word)]=h;save('wq_hist',hist);
}
function todayElement(tag,text,className){const e=document.createElement(tag);e.textContent=text;if(className)e.className=className;return e}
function renderToday(){
  const card=$('todayCard');card.replaceChildren();
  $('todayTitle').textContent=say('تمرین امروز','Today’s practice','Heute üben');$('todayExit').textContent=say('پایان','End','Beenden');
  const item=today.queue[today.index];
  if(!item){$('todayCount').textContent='';card.append(todayElement('p',say('تمام شد. فردا دوباره سر بزن.','Finished. Come back tomorrow.','Fertig. Bis morgen!'),'term'));return}
  $('todayCount').textContent=`${today.index+1} / ${today.queue.length}`;
  const word=item.word,answer=meaning(word,today.target);
  const add=(...nodes)=>card.append(...nodes);
  const button=(text,action)=>{const b=todayElement('button',text);b.type='button';b.onclick=action;add(b);return b};
  const german=text=>{const e=todayElement('p',text,'term');e.lang='de';e.dir='ltr';return e};
  const labels=()=>todayElement('p',[word.level,...(word.grammar||[])].filter(Boolean).join(' · '),'chips');
  const next=()=>{today.index++;renderToday()};
  if(item.kind==='intro'){
    add(german(word.w),labels(),todayElement('p',answer,'term'),german(word.ex||''));
    if(word.forms)add(todayElement('p',[word.forms.present,word.forms.past,word.forms.participle].join(' · '),'chips'));
    button(say('فهمیدم','Got it','Verstanden'),()=>{
      save('wq_today',{day:localDay(),count:todayIntroduced()+1});
      requeue(today.queue,today.index,{word,kind:'choose'},3);next();
    });return;
  }
  const direction=item.kind==='choose'?'forward':'reverse';
  let answered=false;
  const done=ok=>{
    if(answered)return;answered=true;saveTodayAnswer(word,direction,ok);
    for(const x of card.querySelectorAll('button,input'))x.disabled=true;
    const tries=today.retries.get(word)||0;
    if(!ok&&tries<2){today.retries.set(word,tries+1);requeue(today.queue,today.index,{word,kind:item.kind},3)}
    const hint=!ok&&direction==='reverse'?nearHint(card.querySelector('input')?.value,[word.w]):'';
    const feedback=todayElement('p',ok?say('✓ درست','✓ Correct','✓ Richtig'):hint?'≈ '+hint:say('✗ نیاز به تمرین دوباره','✗ Try again','✗ Noch einmal üben'),'practice-verdict');feedback.dataset.feedback=practiceFeedbackKind(ok,hint);
    add(feedback,todayElement('p',word.w+' = '+answer,'term'),labels(),german(word.ex||''));
    if(word.ex)add(listenButton(word.ex));
    button(say('جملهٔ خودم','My sentence','Mein Satz'),()=>openEditor(word)).dataset.secondary='true';
    button(say('بعدی','Next','Weiter'),next).focus();
  };
  if(item.kind==='choose'){
    const choices=words.filter(eligibleLesson).map(w=>({value:meaning(w,today.target),kind:wordClass(w),lesson:w.l})).filter(c=>c.value);
    add(german(word.w));
    for(const value of shuffle([answer,...pickDistractors(word,answer,choices,shuffle)]))button(value,()=>done(value===answer)).dataset.secondary='true';
    return;
  }
  const cloze=clozeText(word),useCloze=cloze&&(studyReviews[studyReviewKey(word,today.target,'reverse')]?.reps||0)>=2;
  if(useCloze)add(german(cloze));
  add(todayElement('p',answer,'term'));
  const input=document.createElement('input');input.lang='de';input.dir='ltr';input.autocomplete='off';input.spellcheck=false;
  input.setAttribute('aria-label',say('به آلمانی بنویس','Type it in German','Auf Deutsch eingeben'));input.placeholder=input.getAttribute('aria-label');add(input);
  const check=()=>done(isCorrectTyped(input.value,[word.w,word.w.replace(/^(der|die|das)\s+/i,'').split(/[,(]/)[0].trim()]));
  input.onkeydown=e=>{if(e.key==='Enter'&&input.value.trim()){e.preventDefault();check()}};
  button(say('بررسی','Check','Prüfen'),check);input.focus();
}
function onboardingView(){
  const show=isNewLearner&&!read('wq_onboarded',false);$('onboarding').hidden=!show;$('onboarding').nextElementSibling.hidden=show;if(!show)return;
  $('onboardTitle').textContent=say('از کدام موضوع شروع کنیم؟','Which topic first?','Mit welchem Thema beginnen?');
  $('onboardLabel').textContent=say('موضوع','Topic','Thema');$('onboardStart').textContent=say('انتخاب','Choose','Auswählen');
  const topics=new Map([...libraryCatalog.values()].sort((a,b)=>a.topicOrder-b.topicOrder).map(p=>[p.topicOrder,p.title.split(' · ')[0]]));
  const select=$('onboardTopic'),previous=select.value;select.replaceChildren(...[...topics].map(([id,name])=>{const o=todayElement('option',name);o.value=id;return o}));
  if(previous)select.value=previous;
}
$('onboardStart').onclick=()=>{
  const order=Number($('onboardTopic').value);
  source='library';selected=new Set([...libraryCatalog.values()].filter(p=>p.topicOrder===order).map(p=>p.lessonKey));
  save('wq_source',source);save('wq_selected',[...selected]);save('wq_onboarded',true);refresh();highlight();todayHome();
};
$('todayExit').onclick=()=>navigate('home',{internal:true});
$('homeQuick').onclick=startToday;
$('libraryContinue').onclick=()=>navigate(nextAfterLibrary);
$('activitiesEdit').onclick=()=>navigate('library');
$('chooseLearn').onclick=()=>navigate('learn');
$('choosePractice').onclick=()=>navigate('practice');
$('pickerBack').onclick=()=>navigate('activities');
$('pickerEdit').onclick=()=>{const destination=currentView;navigate('library');nextAfterLibrary=destination};
$('resultRetry').onclick=retryGameResults;
$('resultToggle').onclick=()=>{showAllResults=!showAllResults;renderGameResults()};
$('resultBack').onclick=()=>navigate('practice');
$('studyResultBack').onclick=()=>navigate('learn');
$('studyToPractice').onclick=()=>navigate('practice');
const viewApplyLanguage=applyLanguage;
applyLanguage=function(){viewApplyLanguage();navigationLabels();if(currentView==='results')renderGameResults();if(currentView==='study-results')renderStudy();if(currentView==='progress')updateStudyProgress()};
// BEGIN IMPORT GUIDE
const importGuideCopy={"importGuideTitle":["ساخت فایل واژگان شخصی","Create your own vocabulary file","Eigene Wortschatzdatei erstellen"],"importGuideIntro":["از قالب آماده استفاده کن، یا با مگاپرامپت زیر فایل واژگان خودت، یادداشت یا صفحات انتخابی کتاب را به اکسل تبدیل کن.","Use the template, or copy the prompt below to turn your word list, notes or selected book pages into Excel.","Nutze die Vorlage oder den Prompt, um eigene Wortlisten, Notizen oder ausgewählte Buchseiten in Excel aufzubereiten."],"downloadVocabularyTemplate":["دانلود قالب اکسل نمونه","Download Excel template","Excel-Vorlage herunterladen"],"importColumnsTitle":["هفت ستون استاندارد و نمونه","Seven standard columns and an example","Sieben Standardspalten mit Beispiel"],"importColumnsNote":["سرستون‌ها در ردیف اول باشند. فقط Deutsch Wort برای ورود اجباری است؛ برای تمرین ترجمه، معنی زبان موردنظر را هم وارد کن.","Use row 1 for headers. Only Deutsch Wort is required to import; add a meaning in your chosen language for translation practice.","Kopfzeile in Zeile 1. Nur Deutsch Wort ist Pflicht; für Übersetzungsübungen die Bedeutung in der gewählten Sprache ergänzen."],"advancedImportTitle":["ستون‌های اختیاری برای بازی‌های بیشتر","Optional columns for more games","Optionale Spalten für weitere Spiele"],"advancedImportNote":["این‌ها مثال‌های مستقل‌اند و فقط باید در ردیف واژهٔ مرتبط وارد شوند. خط عمودی دو بخش ترکیب یا جمله و پاسخ را جدا می‌کند. صرف فعل به فهرست افعال موجود برنامه محدود است.","These are separate examples: add only matching fields to each row. A vertical bar splits a phrase or gap sentence from its answer. Conjugation uses the existing verb bank.","Dies sind getrennte Beispiele: Nur passende Felder je Zeile ausfüllen. Der senkrechte Strich trennt Teile bzw. Lückensatz und Lösung. Die Konjugation nutzt den vorhandenen Verbbestand."],"importPromptTitle":["مگاپرامپت ساخت اکسل","AI prompt for creating Excel","KI-Prompt für die Excel-Datei"],"importPromptIntro":["پرامپت را کپی کن، همراه فایل خودت به دستیار هوش مصنوعی بده و خروجی .xlsx را بگیر. WortQuest خودش فایل PDF یا کتاب را تبدیل نمی‌کند.","Copy this prompt, attach your material to your chosen AI assistant, and request a .xlsx file. WortQuest does not convert PDFs or books itself.","Kopiere den Prompt, füge dein Material bei einem KI-Assistenten hinzu und fordere eine .xlsx-Datei an. WortQuest konvertiert keine PDFs oder Bücher selbst."],"copyImportPrompt":["کپی مگاپرامپت","Copy prompt","Prompt kopieren"],"downloadImportPrompt":["دانلود پرامپت (.txt)","Download prompt (.txt)","Prompt herunterladen (.txt)"],"importStepsTitle":["چطور وارد برنامه کنم؟","How to import","So importierst du deine Datei"],"importStep1":["قالب را تکمیل کن یا فایل xlsx ساخته‌شده را ذخیره کن.","Fill in the template or save the generated .xlsx workbook.","Fülle die Vorlage aus oder speichere die erstellte .xlsx-Datei."],"importStep2":["دکمه انتخاب فایل را بزن، اکسل را انتخاب کن و پیش‌نمایش ورود را تأیید کن.","Choose your workbook and confirm the import preview.","Wähle die Excel-Datei und bestätige die Importvorschau."],"importStep3":["در درس‌های من، مجموعه را انتخاب کن و یادگیری یا تمرین را شروع کن.","Select the set in My lessons and start learning or practicing.","Wähle das Set in Meine Lektionen und starte das Lernen oder Üben."],"importGroupingNote":["هر شیت واژگان یک مجموعه است. برای گروه‌بندی، نام آن را در درس‌های من به الگوی B2 · Studium & Hochschule · Kollokationen تغییر بده. Tag صرفاً اطلاعات توصیفی است.","Each vocabulary worksheet becomes a set. To group sets, rename them in My lessons using B2 · Studium & Hochschule · Kollokationen. Tag is descriptive only.","Jedes Wortschatzblatt wird ein Set. Benenne es in Meine Lektionen nach dem Muster B2 · Studium & Hochschule · Kollokationen um. Tag dient nur der Beschreibung."],"importPrivacyNote":["فایل‌های واردشده در مرورگر خودت ذخیره می‌شوند. اگر فایل را به سرویس هوش مصنوعی می‌دهی، فقط محتوای مجاز و غیرحساس را ارسال کن. برای انتشار عمومی، مجوز لازم را بررسی کن.","Imports stay in your browser. When sending material to an external AI service, share only permitted, non-sensitive content. Check rights before public sharing.","Importierte Daten bleiben im Browser. Gib an externe KI-Dienste nur erlaubte, nicht sensible Inhalte weiter. Prüfe vor einer Veröffentlichung die Rechte."],"importGuideChoose":["انتخاب فایل اکسل","Choose Excel file","Excel-Datei auswählen"]};
const importGuidePrompts={"en":"You are a German as a foreign language (DaF) vocabulary editor. Create a WortQuest-compatible Excel workbook from the material I attach (a vocabulary list, my notes, PDF, images, or selected book pages).\nGoal: private German study at my requested CEFR level and topic. Use only material I may access and process. If the level or topic is unclear, ask or state your assumption. Do not reproduce book passages, exercises, answer keys, or protected definitions/examples; write fresh definitions and natural original examples. Do not assume free downloads permit public redistribution.\n\nOUTPUT: Return a real downloadable .xlsx workbook, not just a Markdown table. On each vocabulary worksheet, put these exact seven headers in row 1, in this order:\nDeutsch Wort | Definition | Synonym | Beispiel | معنی فارسی | English | Tag\nUse one vocabulary item or expression per row. No merged cells, formulas, pictures, title rows, blank header rows, or commentary on vocabulary sheets. Put any source/quality notes outside the vocabulary sheets.\n\nDATA RULES:\n- German headword: include the article and correct plural for nouns (e.g. die Prüfung, die Prüfungen); reflexive sich for verbs, required preposition + case, and common inflections where useful. For plural quiz metadata use a bare singular headword plus the Plural column.\n- Give a clear German definition, a genuine synonym if available, one original contextual German example, accurate Persian and English meanings of the same sense, and a useful Tag.\n- Use a separate row for genuinely different meanings; merge true duplicates. Preserve useful vocabulary in my input. Add relevant independent vocabulary ONLY if I request expansion. Leave uncertain fields blank and flag them in your separate report. Do not invent unreadable words or pretend exact CEFR levels are verified.\n- Suggested Tag: B2 | Studium & Hochschule | Prüfungen | Kollokationen. Use the actual level/topic rather than copying this example.\n- One worksheet per vocabulary set if desired. Give short sheet names (Excel limit: 31 characters). After import I can rename sets in My lessons as Level · Topic · Subtopic, e.g. B2 · Studium & Hochschule · Kollokationen. Tag is descriptive; it does not automatically group sets.\n\nOPTIONAL EXERCISE COLUMNS (append only if useful and reliable):\nKollokation = eine Frist | einhalten\nNomen-Verb-Verbindung = eine Frage | stellen\nPräposition = Ich warte _____ den Bus. | auf\nPlural = die Prüfungen (Deutsch Wort = die Prüfung)\nAntonym = unzuverlässig\nWortfamilie = die Zuverlässigkeit\nFehler = Ich warte für dich.\nKorrektur = Ich warte auf dich.\nUse a single vertical bar to split a construction or gap sentence from its answer, not to add alternatives. Match optional data to the same headword and sense; leave inapplicable cells empty. Only eligible data activate the corresponding games. Verb conjugation is limited to WortQuest's existing verb bank; writing forms in the headword does not add new verbs to that bank.\n\nCHECK BEFORE DELIVERY: verify all headers, German articles/plurals, cases, idiomatic German, FA/EN alignment, duplicate rows and valid worksheet structure. Provide a short separate report: counts, missing/uncertain entries, source/provenance and whether any material may require permission to publish. Do not claim legal clearance. Save the Excel file for private import in WortQuest.","de":"Du bist Wortschatzredakteur/in für Deutsch als Fremdsprache (DaF). Erstelle aus meinen beigefügten Materialien (Wortliste, Notizen, PDF, Fotos oder ausgewählte Buchseiten) eine Excel-Datei für WortQuest.\nZiel: privates Deutschlernen auf dem gewünschten GER-Niveau und zum gewünschten Thema. Verarbeite nur Material, das ich nutzen darf. Kläre unklare Angaben oder nenne deine Annahmen. Übernimm keine Buchtexte, Übungen, Lösungsschlüssel oder geschützten Definitionen und Beispiele; formuliere eigene Definitionen und natürliche Beispielsätze. Kostenloser Download ist keine Erlaubnis zur öffentlichen Weiterverbreitung.\n\nAUSGABE: Gib eine echte herunterladbare .xlsx-Datei aus, keine bloße Markdown-Tabelle. Jede Wortschatz-Tabelle enthält in Zeile 1 exakt diese sieben Spalten in dieser Reihenfolge:\nDeutsch Wort | Definition | Synonym | Beispiel | معنی فارسی | English | Tag\nEin Wort oder eine feste Wendung pro Zeile. Keine verbundenen Zellen, Formeln, Bilder, Titel- oder Leerzeilen vor der Kopfzeile. Quellen- und Qualitätsnotizen separat abgeben.\n\nDATENREGELN:\n- Nomen mit Artikel und korrekter Pluralform (z. B. die Prüfung, die Prüfungen); reflexive Verben mit sich, erforderliche Präposition mit Kasus und sinnvolle Stammformen. Für das Pluralspiel Singular in Deutsch Wort und ausgeschriebenen Plural in Plural eintragen.\n- Klare deutsche Definition, echtes Synonym falls vorhanden, eigener natürlicher Beispielsatz sowie passende persische und englische Bedeutung derselben Lesart.\n- Verschiedene Lesarten getrennt erfassen; echte Dubletten zusammenführen. Nützliche Wörter aus meiner Vorlage erhalten. Nur auf ausdrücklichen Wunsch unabhängig erweitern. Unsichere Felder leer lassen und separat kennzeichnen; nichts Unleserliches erfinden.\n- Tag etwa: B2 | Studium & Hochschule | Prüfungen | Kollokationen (mit tatsächlichem Niveau/Thema).\n- Optional je ein kurzes Tabellenblatt pro Set (max. 31 Zeichen). Nach dem Import unter My lessons umbenennen: Niveau · Thema · Unterthema, z. B. B2 · Studium & Hochschule · Kollokationen. Tag allein erzeugt keine Gruppen.\n\nOPTIONALE ÜBUNGSSPALTEN (nur bei passenden, verlässlichen Daten):\nKollokation = eine Frist | einhalten\nNomen-Verb-Verbindung = eine Frage | stellen\nPräposition = Ich warte _____ den Bus. | auf\nPlural = die Prüfungen (Deutsch Wort = die Prüfung)\nAntonym = unzuverlässig\nWortfamilie = die Zuverlässigkeit\nFehler = Ich warte für dich.\nKorrektur = Ich warte auf dich.\nEin senkrechter Strich trennt die zwei Teile bzw. Lückensatz und Lösung; keine zusätzlichen Alternativen. Optionale Angaben müssen zum jeweiligen Wort und zur Lesart passen. Unpassende Felder leer lassen. Übungen benötigen passende Einträge. Die Verbkonjugation nutzt den vorhandenen Verbbestand von WortQuest; Stammformen im Eintrag erweitern ihn nicht automatisch.\n\nVOR ABGABE: Prüfe Spalten, Artikel, Plurale, Kasus, natürliches Deutsch, Übersetzungen, Dubletten und Tabellenstruktur. Gib separat einen kurzen Bericht mit Anzahl, Unsicherheiten, Quellen/Herkunft und möglichem Klärungsbedarf zur Veröffentlichung. Keine rechtliche Freigabe behaupten. Speichere die Excel-Datei für den privaten Import in WortQuest.","fa":"نقش تو: ویراستار واژگان آموزشی آلمانی به‌عنوان زبان خارجی (DaF). از فایل‌هایی که ضمیمه می‌کنم (فهرست کلمات، یادداشت‌ها، PDF، عکس یا صفحات انتخابی کتاب)، یک اکسل سازگار با WortQuest بساز.\nهدف: تمرین شخصی آلمانی در سطح CEFR و موضوع موردنظر من. فقط از مطالبی که اجازه استفاده از آن‌ها را دارم استفاده کن. اگر سطح یا موضوع مشخص نیست، سؤال کن یا فرض خود را بیان کن. متن کتاب، تمرین‌ها، کلید پاسخ، تعریف‌ها و مثال‌های حفاظت‌شده را بازنشر نکن؛ تعریف‌ها و مثال‌های طبیعی و تألیفی بنویس. دانلود رایگان به معنای اجازه انتشار عمومی نیست.\n\nخروجی: یک فایل واقعی Excel با پسوند .xlsx و قابل دانلود بده، نه صرفاً جدول Markdown. در ردیف اول هر شیت واژگان، دقیقاً این هفت ستون با همین نام و ترتیب باشند:\nDeutsch Wort | Definition | Synonym | Beispiel | معنی فارسی | English | Tag\nهر ردیف یک کلمه یا عبارت. سلول ادغام‌شده، فرمول، عکس، ردیف عنوان یا ردیف خالی قبل از سرستون‌ها نگذار. گزارش منابع و کیفیت را جدا از شیت واژگان بده.\n\nقواعد داده:\n- اسم با آرتیکل و جمع درست؛ فعل انعکاسی با sich، حرف اضافه و حالت دستوری لازم و در صورت نیاز شکل‌های صرفی. برای بازی جمع، Deutsch Wort را فقط مفرد با آرتیکل بنویس و جمع کامل را در Plural بگذار.\n- تعریف ساده و دقیق آلمانی، مترادف واقعی در صورت وجود، مثال تألیفی آلمانی و ترجمه فارسی و انگلیسی هماهنگ با همان معنی.\n- معانی واقعاً متفاوت در ردیف جدا؛ تکراری‌های واقعی ادغام شوند. کلمات مفید ورودی را حفظ کن. فقط در صورت درخواست من، واژگان مستقل مرتبط اضافه کن. موارد نامطمئن را خالی بگذار و در گزارش جدا علامت بزن. بخش ناخوانا را حدس نزن.\n- نمونه Tag: B2 | Studium & Hochschule | Prüfungen | Kollokationen (سطح و موضوع واقعی را بنویس).\n- در صورت نیاز یک شیت برای هر مجموعه با نام کوتاه (حداکثر ۳۱ کاراکتر) بساز. بعد از ورود، در My lessons مجموعه‌ها را با الگوی Level · Topic · Subtopic نام‌گذاری می‌کنم؛ مثال: B2 · Studium & Hochschule · Kollokationen. ستون Tag به‌تنهایی گروه ایجاد نمی‌کند.\n\nستون‌های اختیاری تمرین (فقط اگر داده درست و مرتبط است، بعد از هفت ستون اضافه کن):\nKollokation = eine Frist | einhalten\nNomen-Verb-Verbindung = eine Frage | stellen\nPräposition = Ich warte _____ den Bus. | auf\nPlural = die Prüfungen (Deutsch Wort = die Prüfung)\nAntonym = unzuverlässig\nWortfamilie = die Zuverlässigkeit\nFehler = Ich warte für dich.\nKorrektur = Ich warte auf dich.\nخط عمودی | برای جدا کردن دو بخش ترکیب یا جمله جای خالی از پاسخ است؛ نه برای چند پاسخ جایگزین. اطلاعات اختیاری به همان واژه و معنی مربوط باشند و در غیر این صورت خالی بمانند. هر بازی تنها با داده مناسب فعال می‌شود. صرف فعل به فهرست افعال فعلی WortQuest وابسته است؛ نوشتن شکل‌های صرفی به‌تنهایی فعل جدید به آن فهرست اضافه نمی‌کند.\n\nپیش از تحویل آرتیکل، جمع، حالت دستوری، طبیعی بودن مثال‌ها، هماهنگی ترجمه‌ها، تکراری‌ها، ساختار شیت و نام سرستون‌ها را بررسی کن. در گزارشی جدا تعداد ردیف‌ها، موارد نامطمئن، منشأ منابع و نیاز احتمالی به مجوز انتشار را بنویس؛ مجوز قطعی را ادعا نکن. اکسل را برای ورود شخصی در WortQuest تحویل بده."};
const importGuideRows=[["Deutsch Wort", "eine Frist einhalten"], ["Definition", "Etwas fristgerecht erledigen."], ["Synonym", "rechtzeitig abschließen"], ["Beispiel", "Das Team hält die vereinbarte Frist ein."], ["معنی فارسی", "مهلت را رعایت کردن"], ["English", "meet a deadline"], ["Tag", "B2 | Studium & Hochschule | Prüfungen | Kollokationen"]];
const importGuideOptional=[["Kollokation", "eine Frist | einhalten"], ["Nomen-Verb-Verbindung", "eine Frage | stellen"], ["Präposition", "Ich warte _____ den Bus. | auf"], ["Plural", "die Prüfungen (Deutsch Wort: die Prüfung)"], ["Antonym", "unzuverlässig"], ["Wortfamilie", "die Zuverlässigkeit"], ["Fehler", "Ich warte für dich."], ["Korrektur", "Ich warte auf dich."]];
const importTemplateBase64="UEsDBBQAAAAIANRtlF1I3MHcMQEAAP4BAAAPAAAAeGwvd29ya2Jvb2sueG1sjZFdT8IwFIbv/RW1IdmVa4fCcGEjKDHxQkIUvSVlO2MN/VjaTue/t8xBkCuves5p+jznTaezVgr0CcZyrdIgCmmAQOW64GqXBu/rp5tJMMuupm3ypc1+q/Ue+QfKJm2KK+fqhBCbVyCZDXUNyt+V2kjmfGt2xNYGWGErACcFGVI6JpJxhTPP66b2VPVY8x+sLkuew0LnjQTlfrkGBHM+g614bTFSTEKKH4boQ+ds2whmvjHqRM9FiiOMTMJ98Tq5HxXRcBzHtxN6N8pHmGRTcr5cASVXUCw977LvJZtWKBmuDFduM/d5MRLeKd6OMoqz4M8iwfVgPogPmjNYdtF3Mo/JVwYdjhddeBdrnF7qNdsKwIg7MMxBF6evH3WjnB9QehotQDjmtwgpjfp0x6/MfgBQSwMEFAAAAAgA1G2UXTZSPmUAAgAAvwsAAA0AAAB4bC9zdHlsZXMueG1s7VZLb9swDL7vVwi65LTKdtp0COoUyzZju+TSDNhVsWlHgB6GpGROf/0s+ZkOW5c2wNZtvoikxI8fRcrSzW0lONqDNkzJeBJeBBMEMlUZk0U8+bxOXr+Z3C5e3VRzYw8c7rYAFtUu0syrGG+tLeeEmHQLgpoLVYKs53KlBbW1qgtiSg00M85NcBIFwYwIyiRe1Ii5ktagVO2kjfG0N7nR3KM95TEOQ0ycLqmAxvIR+B4sSylawQ7cLBncvnMPGvdUcaWRLjYxTpJoNl1eRk/C3ZBH0ZvvBPRWMD4O47zfkUvcmdxYUmtBy6RWUSuvDyXEWCrZA7ZrH/UpND2E0dWpbkZxljWsinfjpMPr2fI6aOFG7meC//A+uUqmP4VvBb+LG6WzuqG7fQzxYHQSh9z68mhWbBvJqpI0i6xVwosZo4WSlDdBO+9e9IFS4PzOHYsv+YNoVY7kTiTCfspiHGDkKtyJNc1WbKBahZYlP7zlrJACBiDaGdwZdQ1UN1Naq6Db7ahyP4ypdNTGrIKn0qry5/P7ceDwVwMnqon5m2msdmIDOvE/uIHOMTnXmYO29GD/HHX0VdNyDZVfe2Ie0UvOI/qfxxnz2CrN7muocSZn7bXpS67Rn3H2xzXyV+rfU6JnpEb6O/jopfDgndDbkXsrxnjl8uBDjuT4cjdeHV7ii29QSwMEFAAAAAgA1G2UXeQnJ+0GAwAA4g0AABMAAAB4bC90aGVtZS90aGVtZTEueG1stVfZUuMwEPwVld8X+T5SBIojWR7YoxZ+QLHlY5HtlKUQ+PuVFR+yHWUDJKEKLKl7uq0ZjcLl9VtOwCuuaFYWc8240DWAi7CMsiKZaxsWf/O166tLNGMpzjEoUI7n2l2K2Pffzxrg3ILO0FxLGVvPIKQhRyF6Ua5xwdfissoR48MqgVGFtjxmTqCp6y7MUVZoXdwF4b8KRuuJkFRP4R6xei16Meo/9J3ekQq8IjLXeNCo3D7jN6YBgijjC3NNFx8NwKtL2LEIU5Al4lJ8WmLDiF5MQaySVcfUF6ZvG72CuVOYAhd+/dNHFAgUhvx1jQnYcFzdN1uwhNo97okeeIY1IkgK1lQhcG9Ne0iweoI9fdFlsLh3hgS7JzgTwo1u3gbWkOD0BHdCsBc3nrkYEgQqJVnxMoW7nu+7LbzDxCV52IsPXFf37lt8D4NSqe0CFGxQeL/iOAuxqLsc/S2rJQeILCOWFYC9r3GMQo57wOQVsyxE4CfeYCGEZhhJiDtEslWVgccsSVkDCOlBAByJ5llxAgcHtDvVXgjKmyK2KGfKoxlnhDyxd4IfqfBIS5JFSz4pBoLVpWSd8sdWcABMKtQ/0yZUQsG6pLwUNWUs0Umygu3mXK89/XyvNvmPMmqK39D7BYpYv6A7Ur/oFMQoobIHR0Q40odnKXz0cmMf1pE+DP0jRnzjw0aCg0aglB5+nACqbwvHbtouDRHBUZ2wJsAgrSdJcWCr3sj86tYekWKaogi3cXWVE1WxGfoJkyxZ8fz9ToJAYcQ8bOTTSYbTdkCK4Qhsa32vfbtPNYt1Rdk9oukOJ5a6e7aQZAJe5eeXMeudOZ8MHO8hjmMcMsVMP+RrTZS9y19F14Nyw3D1lEZbsCKb6g/iReF4Bt9zEGWUtQngg6ovn+n3jH4ekXWKmk4+OLQ7vHjuNCWzws7YOty3U6tkeZLr6v+sUddStVtPfRLPcD8G0r0k9Y9A0T/UPdU5tpN96NqUfcj2lI3WUtizztRoXZXgGRvquGSh9HVMjEb/SLUzV/8AUEsDBBQAAAAIANRtlF0NHrnoZwAAAHMAAAAUAAAAeGwvc2hhcmVkU3RyaW5ncy54bWwNykEOhCAMQNGrkO7HMrMwhoiehWgVEimEdiYcf1j+vL/uPT/mR01SYQ/vyYIhPsqZ+Pbw1eu1wL6t3YmoGSuL6x6ianWIckTKQaZSiYddpeWgI9uNUhuFUyKR5gc/1s6YQ2IwuP0BUEsDBBQAAAAIANRtlF04SHMHnwQAAPgOAAAYAAAAeGwvd29ya3NoZWV0cy9zaGVldDEueG1slZfdTtw4FMfv9yms3HDTEpgvKGKooAPdSkWqOlCkvTOJk1jj2JHtzAB3u2LbveAxkGgrVRVqtRISd/MSmfIye5wMM4U9A9ObyTjJ//jYv/PhrD8/SgXpM224ku2F5cWlBcJkoEIu4/bC/t7O09WF5xu/rR+tDZTumYQxS0AhzdpR20uszdZ83wQJS6lZVBmT8CxSOqUWhjr2TaYZDUtZKvza0lLLTymX3gYYLO++42xg7oyISdTgpebhay6ZaXtLHnFTHyrVc49fhe6WU2RUMnLczQS3bW/ZI1Zlr1lkXzAh2t5mzSM0sLzP3sBrbe9QWatS99wjxlILtyKtTpj0/I11/6fp746mru2Uq3qjScgimgv7Vg1+ZzxO3NxNZ+RoLVDCjK8k5bJ0KqVH5XXAQ5u0vVrTIwkPQybLhQW5Aa8OqmfLEyuVujZW1ybq+i+o62N1fTp3a351Y6xuTOd+Nr+6OVY3p3M35le3xurWRL38C3OvjNUrU/XqI2p/iq5E3aGWuoFWA6JLeo6yQ1dpJ9zLMAzcO5vwkildhvvG6vJJf6PDcgvZQQ6Utm6afjXZRLY1SxZxyS1kJCZ6gYu6x1LJ4xRTdHDFFuMm40xgkm1cMvq7uBq9vzkjoz+Li+Ky+HZzhql3cPW2jAU3CaZ4iSv2aHznbb+k8hOcWgWn3ngITq20Xb9nO+SMdKE+BYmxuQzZE/IU3e8tXP4H45ZEw2tNMqiew3+l4FAHyRbTFMzFiyg63NStxpyATRQgrttMya6SlsYkoZa49XRcSbNcEgbF887qUH+2K7ur9+wW3wDuVfGZAO7vxcXon+Jy9AHljPuloogHjCQq1waFjcv2JS8bkT1+mHl9Hub1coqVe1OU27KjubFuhxIqLMOZ4/JtO6CGHHJDTvLUdU0wckg1GCEuHLJc9sCwFizkMZN4COCWHSjr8POYREy7y4DpEPeug9vYl4ZpssdoSpLhuagiYrJYPAAqS8/+l+ajD6NTCABI8Qv3c1Vc3JzB+McnGHwdvUeDAfcqdUcGCm2ThgJ2H42HWeuZLx4a88RDAw05mhvY5llBgGugPQDvTA+vI7hCbpGQajBEukEihtfGMHLCWTKL/wxHJBXHhkNE4cRx1QHXpPK/ZL2fRprGjEAA7EBousIAfuHgG3jmfy6+jE5vzkanD6PG3WF9KnLYHZQxLnnLDKM6SB4m3JyHcBMNIkmDpK+EcEggVVHOuLKrSE9Q/QTwGgOHCiiqZfq7mLSOL+lROQMybrFUDs9l6FoFihnXdYDttu6J4bmGLkFcQse5JfeWhnNu4gn+F1T4j0C5+Fpc/viEMsZ9cb0EVkFlSA8FThoXzke6NQ/pFhpKlnEhWZLOSGZcBGegsldq8g6asISFCdeJ4SxpU9jeWUmMG5uIULa4ZpdLSiRPUyiSkMXgSIebXm7c9xhxS8KxtvD0/e5oPlancUcy6GM84Nms/MVVj9Ro/96ROoPytEt1zKUhAj7G4ES+6A7WuoJcDeBD7vZv9dl2O0qghzBdnuIjpWz117+122U2z4jSHE5A1B2e256AMDUBzdj4mD/5ht34D1BLAwQUAAAAAADUbZRdAWlOPCgBAAAoAQAACwAAAF9yZWxzLy5yZWxz77u/PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz48UmVsYXRpb25zaGlwcyB4bWxucz0iaHR0cDovL3NjaGVtYXMub3BlbnhtbGZvcm1hdHMub3JnL3BhY2thZ2UvMjAwNi9yZWxhdGlvbnNoaXBzIj48UmVsYXRpb25zaGlwIFR5cGU9Imh0dHA6Ly9zY2hlbWFzLm9wZW54bWxmb3JtYXRzLm9yZy9vZmZpY2VEb2N1bWVudC8yMDA2L3JlbGF0aW9uc2hpcHMvb2ZmaWNlRG9jdW1lbnQiIFRhcmdldD0iL3hsL3dvcmtib29rLnhtbCIgSWQ9IlI5MGIwNGM1MTIxZjg0ZGI0IiAvPjwvUmVsYXRpb25zaGlwcz5QSwMEFAAAAAgA1G2UXYy1zKIRAQAA8gIAABoAAAB4bC9fcmVscy93b3JrYm9vay54bWwucmVsc7WSS27DIBCGr4LY12CMH1Rxsumm2zQXIDB+KDZYQNrkbF30SL1CaVpVdtVFN94M4h/m1zfDvL++bXaXcUDP4HxvTY3ThGIERlndm7bG59DcVXi33exhkCG+8F0/eRRLjK9xF8J0T4hXHYzSJ3YCEzONdaMM8epaMkl1ki0QRmlB3NwDLz3R4TrBfxxt0/QKHqw6j2DCH8bEh+sAHqODdC2EGpPL8K0l0QujR13jvRKN0kJm7KgEz3hsmqwGFGItLHlu0ldMZ1SCS6aLqpSMMq4ErEnlO+lAPwUXP/r3tOapGV5Dj0VeCsFyUfCsKtbEe7Hu5DuAsET7kT8biMd8epXIdcqKsswqynOV3/DIYnO3H1BLAwQUAAAACADUbZRdjYLZqRUBAABTAwAAEwAAAFtDb250ZW50X1R5cGVzXS54bWytU0tOwzAQvUrkLYqdskAINekC2AISXMCyJ41V/+SZlvZsLDgSV8B1UAQIKULtxiPb837+fLy9L1d7Z6sdJDTBt2zBG1aBV0Ebv27Zlvr6mq265cshAla51WPLBqJ4IwSqAZxEHiL4vNOH5CTlaVqLKNVGrkFcNs2VUMETeKrpyMG65R30cmuput/n5VE2w1l1O/YdpVomY7RGScrbYuf1L5E69L1RoIPaugzhGBNIjQMAOctL5U4af1GIxZ+aCSz+T/QrFc/I0oODiThJPOZDTEZD9SQTPUiX+cTeCqSDBeRnTlhI56Qp3w+M4+JkA4VmNuwgE+hnSvn1nD3zd+45I68hbQoQRSmn5/9pZuKfjIjyRbpPUEsBAhQDFAAAAAgA1G2UXUjcwdwxAQAA/gEAAA8AAAAAAAAAAAAAAKSBAAAAAHhsL3dvcmtib29rLnhtbFBLAQIUAxQAAAAIANRtlF02Uj5lAAIAAL8LAAANAAAAAAAAAAAAAACkgV4BAAB4bC9zdHlsZXMueG1sUEsBAhQDFAAAAAgA1G2UXeQnJ+0GAwAA4g0AABMAAAAAAAAAAAAAAKSBiQMAAHhsL3RoZW1lL3RoZW1lMS54bWxQSwECFAMUAAAACADUbZRdDR656GcAAABzAAAAFAAAAAAAAAAAAAAApIHABgAAeGwvc2hhcmVkU3RyaW5ncy54bWxQSwECFAMUAAAACADUbZRdOEhzB58EAAD4DgAAGAAAAAAAAAAAAAAApIFZBwAAeGwvd29ya3NoZWV0cy9zaGVldDEueG1sUEsBAhQDFAAAAAAA1G2UXQFpTjwoAQAAKAEAAAsAAAAAAAAAAAAAAKSBLgwAAF9yZWxzLy5yZWxzUEsBAhQDFAAAAAgA1G2UXYy1zKIRAQAA8gIAABoAAAAAAAAAAAAAAKSBfw0AAHhsL19yZWxzL3dvcmtib29rLnhtbC5yZWxzUEsBAhQDFAAAAAgA1G2UXY2C2akVAQAAUwMAABMAAAAAAAAAAAAAAKSByA4AAFtDb250ZW50X1R5cGVzXS54bWxQSwUGAAAAAAgACAADAgAADhAAAAAA";
function importGuideLocale(language){return ['fa','en','de'].includes(language)?language:'en'}
function importPromptFor(language){return importGuidePrompts[importGuideLocale(language)]}
function importGuideText(values,language){return values[['fa','en','de'].indexOf(importGuideLocale(language))]}
function renderImportFields(id,rows){
  const target=$(id);target.replaceChildren();
  for(const [name,example] of rows){
    const heading=document.createElement('dt'),value=document.createElement('dd');
    heading.dir='auto';value.dir='auto';heading.textContent=name;value.textContent=example;target.append(heading,value);
  }
}
function importGuideLabels(){
  for(const [id,values] of Object.entries(importGuideCopy))$(id).textContent=importGuideText(values,lang);
  const prompt=$('importPrompt');prompt.value=importPromptFor(lang);prompt.dir=lang==='fa'?'rtl':'ltr';prompt.lang=importGuideLocale(lang);
  $('importGuideStatus').textContent='';
}
function downloadImportAsset(bytes,type,name){
  const url=URL.createObjectURL(new Blob([bytes],{type})),anchor=document.createElement('a');
  anchor.href=url;anchor.download=name;document.body.append(anchor);anchor.click();anchor.remove();
  setTimeout(()=>URL.revokeObjectURL(url),10000);
}
function importTemplateBytes(){return Uint8Array.from(atob(importTemplateBase64),c=>c.charCodeAt(0))}
async function copyVocabularyPrompt(){
  const field=$('importPrompt'),content=field.value;let copied=false;
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(content);copied=true}}catch{}
  if(!copied){field.focus();field.select();field.setSelectionRange(0,content.length);try{copied=!!document.execCommand?.('copy')}catch{}}
  const status=copied?['پرامپت کپی شد.','Prompt copied.','Prompt kopiert.']:['متن انتخاب شد؛ آن را کپی کن یا فایل پرامپت را دانلود کن.','Text selected. Copy it manually or download the prompt.','Text ausgewählt. Kopiere ihn manuell oder lade den Prompt herunter.'];
  $('importGuideStatus').textContent=importGuideText(status,lang);
}
function initializeImportGuide(){
  renderImportFields('importColumns',importGuideRows);renderImportFields('advancedImportFields',importGuideOptional);
  $('copyImportPrompt').addEventListener('click',copyVocabularyPrompt);
  $('downloadVocabularyTemplate').addEventListener('click',()=>downloadImportAsset(importTemplateBytes(),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','WortQuest-Vocabulary-Template.xlsx'));
  $('downloadImportPrompt').addEventListener('click',()=>downloadImportAsset(importPromptFor(lang),'text/plain;charset=utf-8','WortQuest-Excel-Prompt-'+importGuideLocale(lang)+'.txt'));
  $('importGuideChoose').addEventListener('click',()=>{$('library').open=true;$('file').click()});
  importGuideLabels();
}
// END IMPORT GUIDE

const importGuideApply=applyLanguage;applyLanguage=function(){importGuideApply();importGuideLabels()};
initializeImportGuide();
window.addEventListener('popstate',()=>navigate(hashView(),{fromHistory:true}));
navigationReady=true;
const initial=resolveView(hashView(),words.some(eligibleLesson));
if(initial==='library'&&['learn','practice','activities'].includes(hashView()))nextAfterLibrary=hashView();
if(location.hash&&hashView()!==initial)writeViewHistory(initial,true);
activateView(initial,{focus:false});
loadLessonLibrary();
// Accessibility preferences and grammatical-gender colour cue.
const prefText={wq_gender:['رنگ جنسیت دستوری','Gender colours','Genusfarben'],wq_no_timer:['بازی سرعت بدون زمان','Speed game without timer','Schnellspiel ohne Zeitlimit']};
// BEGIN RUHIG CUE POLICIES
function grammarCue(text,isPlural=false){
  if(isPlural)return typeof text==='string'&&text.trim()?'plural':'';
  // The displayed article is a cue, never a guess about a plural or unknown headword.
  return typeof text==='string'?(/^(der|die|das)\s/i.exec(text.trim())?.[1].toLowerCase()||''):'';
}
// END RUHIG CUE POLICIES
function markGender(element){
  const cue=grammarCue(element.textContent,element.classList.contains('ruhig-plural'));
  if(cue&&read('wq_gender',true))element.dataset.gender=cue;else delete element.dataset.gender;
  if(cue&&cue!=='plural')element.lang='de';else if(element.id==='question')element.removeAttribute('lang');
}
function refreshGender(){for(const e of document.querySelectorAll('#studyTerm[lang=de],#question,#todayCard .term[lang=de],#studyFields .study-answer[lang=de],#studyFields .ruhig-plural'))markGender(e);
  const term=$('studyTerm');if(term.lang!=='de')delete term.dataset.gender;
}
for(const id of ['studyTerm','studyFields','question','todayCard'])new MutationObserver(refreshGender).observe($(id),{childList:true,subtree:true,characterData:true});
function preferenceLabels(){
  for(const [name,text] of Object.entries(prefText))$(name+'_label').textContent=say(...text);
  $('settingsSummary').setAttribute('aria-label',say('تنظیمات','Settings','Einstellungen'));
}
for(const [name,initial] of [['wq_gender',true],['wq_no_timer',true]]){
  const box=$(name);box.checked=read(name,initial)===true;box.onchange=()=>{save(name,box.checked);refreshGender()};
}
$('language').addEventListener('change',preferenceLabels);preferenceLabels();
if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
// Word search, card editing and the hardest-words list.
let editing=null;
function wordRow(word){
  const row=todayElement('div','','word-row'),text=todayElement('div','');
  const term=todayElement('strong',word.w);term.lang='de';term.dir='ltr';
  const detail=todayElement('p',[meaning(word,translationLang)||word.en||word.fa||'',...(word.grammar||[])].filter(Boolean).join(' · '));detail.dir='auto';
  const edit=todayElement('button',say('ویرایش','Edit','Bearbeiten'),'quiet');edit.type='button';edit.onclick=()=>openEditor(word);
  edit.setAttribute('aria-label',edit.textContent+': '+word.w);
  text.append(term,detail);if(word.ex)text.append(listenButton(word.ex));row.append(text,edit);return row;
}
function renderSearch(){
  $('searchTitle').textContent=say('جست‌وجوی واژه','Search words','Wörter suchen');
  $('searchInput').placeholder=say('آلمانی، انگلیسی یا فارسی','German, English or Persian','Deutsch, Englisch oder Persisch');
  $('searchInput').setAttribute('aria-label',$('searchTitle').textContent);
  const query=$('searchInput').value,found=searchWords(words,query,30);
  $('searchResults').replaceChildren(...found.map(wordRow));
  if(!found.length&&searchText(query).length>=2)$('searchResults').append(todayElement('p',say('چیزی پیدا نشد.','No match.','Keine Treffer.')));
}
function hardList(){return hardestWords(words,studyReviews,translationLang,20,studyReviewKey)}
function renderHardest(){
  const found=hardList();
  $('hardTitle').textContent=say('سخت‌ترین واژه‌های من','My hardest words','Meine schwierigsten Wörter');
  $('hardPractise').textContent=say('تمرین این واژه‌ها','Practise these words','Diese Wörter üben');$('hardPractise').hidden=!found.length;
  $('hardList').replaceChildren(...found.map(wordRow));
  if(!found.length)$('hardList').append(todayElement('p',say('هنوز واژهٔ سختی ثبت نشده است.','No difficult words yet.','Noch keine schwierigen Wörter.')));
}
function openEditor(word){
  editing=word;
  $('editTitle').textContent=word.w;
  const labels={en:'English',fa:'فارسی',ex:say('مثال','Example','Beispiel'),note:say('یادداشت من','My note','Meine Notiz'),mine:say('جملهٔ من با این واژه','My own sentence','Mein eigener Satz')};
  for(const field of EDITABLE){$('edit_'+field).value=word[field]||'';$('edit_'+field+'_label').textContent=labels[field]}
  $('editSave').textContent=say('ذخیره','Save','Speichern');$('editCancel').textContent=say('انصراف','Cancel','Abbrechen');
  $('editReset').textContent=say('بازگشت به متن اصلی','Restore original','Original wiederherstellen');
  $('editReset').hidden=!read('wq_edits',{})[editKey(word)];
  $('editDialog').showModal();
}
function storeEdit(values){
  const edits=read('wq_edits',{});
  editWord(editing,values,edits,studyReviews,studyReviewKey);
  save('wq_edits',edits);persistStudyReviews();$('editDialog').close();refresh();renderSearch();renderHardest();
}
$('editSave').onclick=()=>storeEdit(Object.fromEntries(EDITABLE.map(f=>[f,$('edit_'+f).value])));
$('editReset').onclick=()=>storeEdit({...read('wq_edits',{})[editKey(editing)].original});
$('editCancel').onclick=()=>$('editDialog').close();
$('searchInput').oninput=renderSearch;
$('hardPractise').onclick=()=>{const cards=hardList();if(cards.length)beginStudy(uniqueStudyWords(cards),translationLang,'forward')};
new MutationObserver(renderHardest).observe($('flashProgressSummary'),{childList:true,characterData:true,subtree:true});
$('navProgress').addEventListener('click',renderHardest);$('language').addEventListener('change',()=>{renderSearch();renderHardest()});
renderSearch();renderHardest();
// BEGIN NEAR POLICIES
// Says why a typed answer is close. It is still graded as wrong.
function oneEdit(a,b){
  if(a===b||Math.abs(a.length-b.length)>1)return false;
  let i=0;while(i<a.length&&a[i]===b[i])i++;
  return a.slice(i+1)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||a.slice(i)===b.slice(i+1)
    ||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));
}
function nearKind(given,answers){
  const typed=answerForm(given||''),article=/^(der|die|das)\s+/;
  if(!typed)return null;
  for(const answer of answers.flatMap(x=>[...acceptedAnswers(x)])){
    if(typed===answer)return null;
    if(article.test(answer)&&typed.replace(article,'')===answer.replace(article,''))return 'article';
    if(answer.length>=5&&oneEdit(typed,answer))return 'letter';
  }
  return null;
}
// END NEAR POLICIES
function nearHint(given,answers){
  const kind=nearKind(given,answers);
  if(kind==='article')return say('تقریباً درست: آرتیکل را بررسی کن.','Almost: check the article.','Fast richtig: Prüfe den Artikel.');
  if(kind==='letter')return say('تقریباً درست: یک حرف فرق دارد.','Almost: one letter differs.','Fast richtig: Ein Buchstabe ist anders.');
  return '';
}
// Buttons for German letters under every typed-answer field.
function addLetterKeys(){
  for(const input of document.querySelectorAll('#options input:not([type=checkbox]),#todayCard input')){
    if(input.dataset.keys)continue;input.dataset.keys='1';
    const row=todayElement('div','','letter-keys');row.dir='ltr';
    for(const letter of ['ä','ö','ü','ß','Ä','Ö','Ü']){
      const key=todayElement('button',letter);key.type='button';key.dataset.secondary='true';key.lang='de';
      key.onmousedown=e=>e.preventDefault();
      key.onclick=()=>{if(input.disabled)return;input.setRangeText(letter,input.selectionStart,input.selectionEnd,'end');input.focus()};
      row.append(key);
    }
    input.after(row);
  }
}
for(const id of ['options','todayCard'])new MutationObserver(addLetterKeys).observe($(id),{childList:true,subtree:true});
// BEGIN SENTENCE POLICIES
// Accepts the example order, and one safe alternative: a time adverb swapping the first field with a pronoun subject.
function sentenceTokens(text){return norm(text).replace(/[.,!?;:]/g,'').split(' ').filter(Boolean)}
function sameWords(a,b){return sentenceTokens(a).sort().join(' ')===sentenceTokens(b).sort().join(' ')}
function acceptsOrder(given,answer){
  const g=sentenceTokens(given),x=sentenceTokens(answer);
  if(g.join(' ')===x.join(' '))return true;
  const adverb=/^(heute|morgen|gestern|jetzt|oft|manchmal|leider|später|bald)$/,pronoun=/^(ich|du|er|sie|es|wir|ihr)$/;
  const swap=([first,verb,third,...rest])=>{
    if((adverb.test(first)&&pronoun.test(third))||(pronoun.test(first)&&adverb.test(third)))return [third,verb,first,...rest].join(' ');
    return null;
  };
  return x.length>2&&swap(x)===g.join(' ');
}
// END SENTENCE POLICIES
// In-app question dialog; resolves to the entered text (or true), and null when cancelled.
function ask(message,initial){
  return new Promise(resolve=>{
    const dialog=$('askDialog'),input=$('askInput'),withInput=initial!==undefined;
    $('askText').textContent=message;input.hidden=!withInput;input.value=withInput?initial:'';
    $('askOk').textContent=say('تأیید','Confirm','Bestätigen');$('askCancel').textContent=say('انصراف','Cancel','Abbrechen');
    let result=null;
    $('askOk').onclick=()=>{result=withInput?input.value:true;dialog.close()};
    $('askCancel').onclick=()=>dialog.close();
    input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();$('askOk').click()}};
    dialog.addEventListener('close',()=>resolve(result),{once:true});
    dialog.showModal();
  });
}
let undoTimer;
function offerUndo(restore){
  clearTimeout(undoTimer);
  const bar=$('undoBar'),button=$('undoButton');
  $('undoText').textContent=say('حذف شد.','Deleted.','Gelöscht.');button.textContent=say('بازگردانی','Undo','Rückgängig');
  button.onclick=()=>{bar.hidden=true;restore()};bar.hidden=false;
  undoTimer=setTimeout(()=>{bar.hidden=true},10000);
}
// Refresh on entry as due dates may have changed since the preceding session.
new MutationObserver(()=>{if(!$('gamePicker').hidden&&currentView==='practice')highlight()}).observe($('gamePicker'),{attributes:true,attributeFilter:['hidden']});
$('practiceMistakes').onclick=()=>{navigate('progress');$('journal').open=true;drawJournal();$('journalTitle').scrollIntoView({block:'start'});$('journalTitle').focus({preventScroll:true})};
$('practiceProgress').onclick=()=>navigate('progress');
// BEGIN P3 POLICIES
// Reads CSV, TSV and Anki "Notes in plain text" exports.
function parseDelimited(text){
  const lines=text.replace(/^\uFEFF/,'').split('\n').filter(l=>!l.startsWith('#'));
  const body=lines.join('\n'),first=lines[0]||'';
  const sep=first.includes('\t')?'\t':first.split(';').length>first.split(',').length?';':',';
  const rows=[];let row=[],cell='',quoted=false;
  for(let i=0;i<body.length;i++){
    const c=body[i];
    if(quoted){if(c!=='"')cell+=c;else if(body[i+1]==='"'){cell+='"';i++}else quoted=false}
    else if(c==='"'&&!cell)quoted=true;
    else if(c===sep){row.push(cell);cell=''}
    else if(c==='\n'){row.push(cell);rows.push(row);row=[];cell=''}
    else cell+=c;
  }
  row.push(cell);rows.push(row);
  return rows.map(r=>r.map(x=>x.replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ').trim())).filter(r=>r.some(Boolean));
}
function wordsFromRows(rows,lesson){
  const names={w:/^(deutsch( wort)?|german|front)$/i,en:/^(english|englisch)$/i,fa:/^(فارسی|persian|farsi)$/i,def:/^definition$/i,ex:/^(beispiel|example)$/i};
  const head=rows[0]||[],col={};
  for(const [field,pattern] of Object.entries(names))col[field]=head.findIndex(x=>pattern.test(x));
  const hasHead=col.w>=0;
  return rows.slice(hasHead?1:0).map(r=>{
    const get=f=>(col[f]>=0?r[col[f]]:'')||'';
    const word={w:hasHead?get('w'):r[0]||'',en:get('en'),fa:get('fa'),def:get('def'),ex:get('ex'),syn:'',l:lesson,sourceType:'personal'};
    // Without an English or Persian column (Anki "Back"), the second column is the meaning.
    if(!word.en&&!word.fa){const meaningText=r[1]||'';word[/[\u0600-\u06ff]/.test(meaningText)?'fa':'en']=meaningText}
    return word;
  }).filter(w=>w.w&&(w.en||w.fa));
}
function memoryStats(list,reviews,target,now,keyFor){
  const out={recognise:0,produce:0,today:0,tomorrow:0};
  for(const word of list){
    const seen=reviews[keyFor(word,target,'forward')],recall=reviews[keyFor(word,target,'reverse')];
    if(seen&&seen.state===2)out.recognise++;
    if(recall&&recall.state===2)out.produce++;
    for(const card of [seen,recall]){if(!card)continue;if(card.due<=now)out.today++;else if(card.due<=now+86400000)out.tomorrow++}
  }
  return out;
}
// END P3 POLICIES
function listenButton(text){
  const button=todayElement('button','🔊','quiet');button.type='button';button.dataset.secondary='true';
  button.setAttribute('aria-label',say('شنیدن مثال','Listen to the example','Beispiel anhören'));
  button.onclick=()=>{
    if(!('speechSynthesis' in window))return;
    const utterance=new SpeechSynthesisUtterance(text);utterance.lang='de-DE';utterance.rate=0.9;
    const voice=speechSynthesis.getVoices().find(v=>v.lang.startsWith('de'));if(voice)utterance.voice=voice;
    speechSynthesis.cancel();speechSynthesis.speak(utterance);
  };
  return button;
}
function renderStats(){
  const s=memoryStats(uniqueStudyWords(words),studyReviews,translationLang,Date.now(),studyReviewKey);
  $('statsTitle').textContent=say('حافظهٔ من','My memory','Mein Gedächtnis');
  $('statsList').replaceChildren(...[[say('واژه‌هایی که تشخیص می‌دهم','Words I recognise','Wörter, die ich erkenne'),s.recognise],[say('واژه‌هایی که خودم می‌نویسم','Words I can produce','Wörter, die ich schreiben kann'),s.produce],
    [say('مرورهای امروز','Reviews due now','Jetzt fällig'),s.today],[say('مرورهای تا فردا','Due by tomorrow','Bis morgen fällig'),s.tomorrow]].map(([label,n])=>todayElement('li',label+': '+n)));
}
function csvLabels(){$('csvLabel').textContent=say('ورود CSV یا متن Anki','Import CSV or Anki text','CSV- oder Anki-Text importieren')}
$('csvFile').onchange=async()=>{
  const file=$('csvFile').files[0];if(!file)return;
  const lesson=file.name.replace(/\.[^.]+$/,'');
  const added=file.size>2e6?[]:wordsFromRows(parseDelimited(await file.text()),lesson);
  $('csvFile').value='';
  const known=new Set(words.map(w=>w.l+'|'+norm(w.w))),fresh=added.filter(w=>{const id=w.l+'|'+norm(w.w);if(known.has(id))return false;known.add(id);return true});
  if(fresh.length){words=words.concat(fresh);source='personal';selected=new Set([lesson]);save('wq_source',source);save('wq_selected',[...selected]);refresh()}
  $('csvStatus').textContent=fresh.length?fresh.length+' '+say('واژه اضافه شد.','words added.','Wörter hinzugefügt.'):say('واژه‌ای اضافه نشد. فایل دو ستون آلمانی و معنی لازم دارد (حداکثر ۲ مگابایت).','Nothing added. The file needs German and meaning columns (2 MB max).','Nichts hinzugefügt. Nötig sind Spalten für Deutsch und Bedeutung (max. 2 MB).');
};
$('navProgress').addEventListener('click',renderStats);$('language').addEventListener('change',()=>{renderStats();csvLabels()});
new MutationObserver(renderStats).observe($('flashProgressSummary'),{childList:true,characterData:true,subtree:true});
csvLabels();renderStats();
// Ruhig progress panel is derived from existing counters; no new learning states or storage.
function renderRuhigSummary(){
  const labels={ruhigTitle:['پیشرفت امروز','Today’s progress','Heute'],ruhigNewLabel:['واژه‌های جدید معرفی‌شده','New words introduced','Neue Wörter eingeführt'],ruhigAnswerLabel:['پاسخ‌های امروز','Answers today','Antworten heute'],ruhigPathTitle:['مسیر یادگیری','Learning path','Lernweg'],ruhigNew:['جدید','New','Neu'],ruhigRecognise:['تشخیص','Recognised','Erkannt'],ruhigWrite:['نوشتن','Writing','Schreiben'],ruhigConsolidate:['تثبیت','Consolidate','Fest']};
  for(const [id,text] of Object.entries(labels))$(id).textContent=say(...text);
  const count=Math.max(0,Number(todayIntroduced())||0);
  $('ruhigNewCount').textContent=count+' / '+TODAY_NEW_LIMIT;
  $('ruhigNewProgress').max=TODAY_NEW_LIMIT;$('ruhigNewProgress').value=Math.min(count,TODAY_NEW_LIMIT);
  $('ruhigAnswers').textContent=String(activity[localDay()]?.attempts||0);
}
const ruhigObserver=new MutationObserver(renderRuhigSummary);
ruhigObserver.observe($('dashboard'),{childList:true,subtree:true,characterData:true});
ruhigObserver.observe($('todayCount'),{childList:true,subtree:true,characterData:true});
ruhigObserver.observe(document.body,{attributes:true,attributeFilter:['data-view']});
$('language').addEventListener('change',renderRuhigSummary);
renderRuhigSummary();refreshGender();
