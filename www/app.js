{
// ================= نصوص الواجهة =================
const UI={
ar:{dir:"rtl",name:"العربية",flag:"🇸🇦",back:"→ رجوع",title:"تعلّم الصينية من الصفر",sub:n=>`من الصفر إلى HSK 6 · ${n.l} درسًا · ${n.w} كلمة`,
 pyT:"🎵 النطق والنغمات",pyS:"البينيين والنغمات الأربع",rvT:"🔁 مراجعة شاملة",rvS:"كل ما تعلّمته",start:"ابدأ: النطق والنغمات",startS:"الخطوة الأولى قبل الدروس",cont:(n,t)=>`تابع: الدرس ${n} — ${t}`,
 lv:n=>`المستوى ${n} · HSK ${n}`,done:(a,b)=>`${a} / ${b} مكتمل`,lesson:n=>`الدرس ${n}`,
 tabs:["📚 المفردات","📐 القواعد","💬 المحادثة","✍️ الكتابة","🎮 الألعاب"],playAll:"▶️ استمع لكل الكلمات",next:["التالي: القواعد ←","التالي: المحادثة ←","التالي: الكتابة ←","التالي: الألعاب ←"],
 showPy:"البينيين",showTr:"الترجمة",playDlg:"▶️ تشغيل المحادثة كاملة",roleA:"🎭 أنا أقول A",roleB:"🎭 أنا أقول B",roleNote:"في وضع الأدوار يقرأ التطبيق دور الطرف الآخر، وعندما يأتي دورك يفتح المايك 🎤 لتقول جملتك ويقيّم نطقك.",
 wAnim:"▶️ الترتيب",wQuiz:"✍️ اكتب",wSay:"🔊 انطق",wNote:"شاهد ترتيب الخطوط، ثم اضغط «اكتب» وارسم الخطوط بإصبعك بالترتيب. بعد ٣ أخطاء يظهر تلميح.",from:"من كلمة:",wDone:m=>m===0?"ممتاز! 太棒了 ✨":m<4?"أحسنت! 很好":"جيد، أعد المحاولة",mistakes:"أخطاء",
 games:[["quiz","🎯","اختبار الدرس","صيني ↔ معنى، استماع · ٣ قلوب"],["match","🧩","لعبة التوصيل","صِل الكلمة بمعناها بسرعة"],["listen","👂","تحدي الاستماع","اسمع واختر الكلمة"],["speak","🎤","تحدّي النطق","قل الكلمات ويقيّم التطبيق نطقك"],["write","✍️","اكتب من الذاكرة","ارسم الحروف بإصبعك بدون نموذج"],["type","⌨️","اكتب بالحروف الصينية","بلوحة المفاتيح أو البينيين"],["build","🧱","رتّب الجملة","كوّن الجمل من الكلمات"]],
 starsNote:"اجمع النجوم في «اختبار الدرس» ليكتمل الدرس: ⭐ نجاح · ⭐⭐ خطأ أو اثنان · ⭐⭐⭐ بلا أخطاء.",
 qMean:"ما معنى هذه الكلمة؟",qZh:"اختر الكلمة الصينية",qPy:"أي حرف يُنطق هكذا؟",qListen:"استمع ثم اختر",right:"✅ صحيح!",nextQ:"التالي ←",result:"النتيجة",
 great:"ممتاز! 太棒了",good:"أحسنت! 很好",lost:"انتهت القلوب، حاول مجددًا",points:"نقطة",stars:"نجوم",review:"راجع:",again:"العب مرة أخرى",backGames:"العودة",
 sec:"ثانية",perfect:"مثالي! 完美",order:"رتّب الكلمات لتكوّن الجملة:",check:"تحقّق",correctIs:"الصحيح:",allRight:"كل الجمل صحيحة!",correct:"صحيحة",noSent:"لا توجد جمل مناسبة.",
 writeQ:"اكتب بالصينية من ذاكرتك:",hint:"💡 تلميح",listenB:"🔊 استمع",words:"كلمات",
 typeQ:"اكتب هذا بالحروف الصينية:",typeNote:"اكتب بلوحة مفاتيح الصينية في جوالك، أو اكتب البينيين هنا واختر الحرف:",del:"⌫ حذف",pyHint:"💡 البينيين",noCand:"لا توجد حروف مطابقة",gotN:(a,b)=>`صحّ عندك ${a} من ${b} حروف`,typedAll:"كتبت كل شيء صحيحًا!",
 sayIt:"قل هذا بالصينية",pressMic:"اضغط المايك ثم تكلّم",listening:"أستمع… تكلّم الآن",heard:"سمعتُ:",close:"إغلاق",cont2:"متابعة ←",ok2:"تم",
 v1:"🌟 نطق ممتاز! 太棒了",v2:"👍 جيد، قريب جدًا",v3:"🔁 حاول مرة أخرى",avg:"متوسط النطق",spGood:"نطقك ممتاز!",spOk:"نطق جيد!",spLow:"واصل التدريب",
 err:{"not-allowed":"لم يُسمح باستخدام المايك. اسمح بالوصول إلى الميكروفون من إعدادات المتصفح.","service-not-allowed":"خدمة التعرّف على الصوت غير متاحة هنا.","no-speech":"لم أسمع شيئًا. اقترب من المايك وتكلّم بوضوح.","network":"خدمة التعرّف تحتاج إنترنت (وقد تحتاج VPN في الصين).","unsupported":"هذا المتصفح لا يدعم التعرّف على الصوت. جرّب Chrome، أو نسخة التطبيق.","not_granted":"لم يُسمح باستخدام المايك.","no-engine":"لا يوجد محرك تعرّف صوتي في الجوال. ثبّت تطبيق Google."},errG:"تعذّر التسجيل: ",
 pyHead:"النطق والنغمات",pySub:"拼音 pīnyīn · الأساس قبل كل شيء",pyWhat:"ما هو البينيين؟",pyWhatX:"البينيين هو كتابة نطق الحروف الصينية بالأحرف اللاتينية. كل مقطع = بداية (ساكن) + نهاية (حركة) + نغمة. النغمة تغيّر المعنى: mā (أم) وmǎ (حصان)!",
 tonesH:"النغمات الأربع — اضغط لتسمع",tones:[["أم","الأولى ˉ: عالية ومستوية، كنغمة طويلة ثابتة."],["قنّب","الثانية ˊ: صاعدة، كأنك تسأل «نعم؟» باستغراب."],["حصان","الثالثة ˇ: تنخفض ثم ترتفع، كأنك تقول «آه؟» بتشكك."],["يشتم","الرابعة ˋ: هابطة بقوة، كأنك تأمر «لا!»."]],
 toneMic:"اضغط 🎤 وانطق المقطع؛ إذا تعرّف التطبيق على الحرف الصحيح فنغمتك سليمة.",neutral:"وهناك نغمة خفيفة بلا علامة مثل ma في 吗، تُنطق قصيرة.",
 initH:"الحروف الساكنة (البدايات)",initNote:"«منفوخة» = مع دفقة هواء قوية.",rulesH:"قواعد مهمة",rules:"• نغمتان ثالثتان متتاليتان: تُنطق الأولى ثانية: nǐ hǎo ← ní hǎo.<br>• 不 bù تصبح bú قبل النغمة الرابعة: 不是 bú shì.<br>• 一 yī تصبح yí قبل الرابعة وyì قبل غيرها: 一个 yí ge، 一起 yìqǐ.",
 toneGame:"🎯 لعبة تمييز النغمات",toneQ:"استمع: أي نغمة هذه؟",toneN:["الأولى ˉ","الثانية ˊ","الثالثة ˇ","الرابعة ˋ"],tonePass:"أكملت درس النطق! ابدأ الدرس الأول.",toneFail:"تحتاج ٥ إجابات صحيحة. استمع مرة أخرى.",go1:"ابدأ الدرس 1 ←",backPy:"العودة لدرس النطق",
 rvHead:"مراجعة شاملة",rvSub:(a,b)=>a?`كلمات من ${a} دروس · ${b} كلمة`:"أكمل درسًا لتتسع المراجعة",rvQ:["🎯","اختبار عشوائي","15 سؤالًا مما تعلّمته"],rvM:["🧩","توصيل سريع","كلمات مختلطة"],rvL:["👂","استماع فقط","درّب أذنك"],dict:"قاموسك",
 init:{b:"ب",p:"ب منفوخة",m:"م",f:"ف",d:"د خفيفة",t:"ت منفوخة",n:"ن",l:"ل",g:"ك خفيفة",k:"ك منفوخة",h:"خ خفيفة",j:"جـ رقيقة",q:"تشـ رقيقة",x:"ش رقيقة",zh:"ج",ch:"تش",sh:"ش",r:"ر/ژ",z:"دز",c:"تس منفوخة",s:"س",y:"ي",w:"و"}},
en:{dir:"ltr",name:"English",flag:"🇬🇧",back:"← Back",title:"Learn Chinese from zero",sub:n=>`From zero to HSK 6 · ${n.l} lessons · ${n.w} words`,
 pyT:"🎵 Pinyin & tones",pyS:"The sounds and four tones",rvT:"🔁 Review",rvS:"Everything you've learned",start:"Start: Pinyin & tones",startS:"The first step before the lessons",cont:(n,t)=>`Continue: Lesson ${n} — ${t}`,
 lv:n=>`Level ${n} · HSK ${n}`,done:(a,b)=>`${a} / ${b} done`,lesson:n=>`Lesson ${n}`,
 tabs:["📚 Words","📐 Grammar","💬 Dialogue","✍️ Writing","🎮 Games"],playAll:"▶️ Play all words",next:["Next: Grammar →","Next: Dialogue →","Next: Writing →","Next: Games →"],
 showPy:"Pinyin",showTr:"Translation",playDlg:"▶️ Play whole dialogue",roleA:"🎭 I'm A",roleB:"🎭 I'm B",roleNote:"In role-play the app reads the other part; when it's your turn the mic 🎤 opens so you can say your line and get a score.",
 wAnim:"▶️ Order",wQuiz:"✍️ Write",wSay:"🔊 Say",wNote:"Watch the stroke order, then tap “Write” and trace the strokes in order with your finger. A hint appears after 3 mistakes.",from:"From word:",wDone:m=>m===0?"Excellent! 太棒了 ✨":m<4?"Well done! 很好":"Good, try again",mistakes:"mistakes",
 games:[["quiz","🎯","Lesson quiz","Chinese ↔ meaning, listening · 3 hearts"],["match","🧩","Matching","Pair words with meanings fast"],["listen","👂","Listening","Hear and pick the word"],["speak","🎤","Speaking challenge","Say the words and get scored"],["write","✍️","Write from memory","Draw characters with no outline"],["type","⌨️","Type in Chinese","Keyboard or pinyin input"],["build","🧱","Build the sentence","Put the words in order"]],
 starsNote:"Earn stars in the lesson quiz to complete the lesson: ⭐ pass · ⭐⭐ 1–2 mistakes · ⭐⭐⭐ no mistakes.",
 qMean:"What does this mean?",qZh:"Choose the Chinese word",qPy:"Which character sounds like this?",qListen:"Listen and choose",right:"✅ Correct!",nextQ:"Next →",result:"Result",
 great:"Excellent! 太棒了",good:"Well done! 很好",lost:"Out of hearts — try again",points:"points",stars:"stars",review:"Review:",again:"Play again",backGames:"Back",
 sec:"seconds",perfect:"Perfect! 完美",order:"Put the words in order:",check:"Check",correctIs:"Correct:",allRight:"All sentences correct!",correct:"correct",noSent:"No suitable sentences.",
 writeQ:"Write it in Chinese from memory:",hint:"💡 Hint",listenB:"🔊 Listen",words:"words",
 typeQ:"Type this in Chinese characters:",typeNote:"Use your phone's Chinese keyboard, or type pinyin here and pick the character:",del:"⌫ Delete",pyHint:"💡 Pinyin",noCand:"No matching characters",gotN:(a,b)=>`${a} of ${b} characters right`,typedAll:"You typed everything correctly!",
 sayIt:"Say this in Chinese",pressMic:"Tap the mic and speak",listening:"Listening… speak now",heard:"I heard:",close:"Close",cont2:"Continue →",ok2:"Done",
 v1:"🌟 Excellent pronunciation! 太棒了",v2:"👍 Good, very close",v3:"🔁 Try again",avg:"Average",spGood:"Excellent pronunciation!",spOk:"Good pronunciation!",spLow:"Keep practising",
 err:{"not-allowed":"Microphone access was not allowed. Enable it in your browser settings.","service-not-allowed":"Speech recognition isn't available here.","no-speech":"I didn't hear anything. Speak clearly near the mic.","network":"Speech recognition needs internet (a VPN may be needed in China).","unsupported":"This browser doesn't support speech recognition. Try Chrome or the app.","not_granted":"Microphone access was not allowed.","no-engine":"No speech engine on this phone. Install the Google app."},errG:"Recording failed: ",
 pyHead:"Pinyin & tones",pySub:"拼音 pīnyīn · the foundation",pyWhat:"What is pinyin?",pyWhatX:"Pinyin writes the sound of Chinese characters with Latin letters. Every syllable = initial (consonant) + final (vowel) + tone. The tone changes the meaning: mā (mother) vs mǎ (horse)!",
 tonesH:"The four tones — tap to listen",tones:[["mother","1st ˉ: high and level, like holding a long note."],["hemp","2nd ˊ: rising, like asking “Huh?”"],["horse","3rd ˇ: dips then rises, like a doubtful “Hmm?”"],["scold","4th ˋ: sharply falling, like a firm “No!”"]],
 toneMic:"Tap 🎤 and say the syllable; if the app recognises the right character, your tone is right.",neutral:"There's also a light neutral tone with no mark, like ma in 吗.",
 initH:"Initials (consonants)",initNote:"“aspirated” = with a strong puff of air.",rulesH:"Key rules",rules:"• Two 3rd tones in a row: the first becomes 2nd: nǐ hǎo → ní hǎo.<br>• 不 bù becomes bú before a 4th tone: 不是 bú shì.<br>• 一 yī becomes yí before a 4th tone and yì before others: 一个 yí ge, 一起 yìqǐ.",
 toneGame:"🎯 Tone game",toneQ:"Listen: which tone is it?",toneN:["1st ˉ","2nd ˊ","3rd ˇ","4th ˋ"],tonePass:"Pinyin complete! Start Lesson 1.",toneFail:"You need at least 5 right. Listen again.",go1:"Start Lesson 1 →",backPy:"Back to pinyin",
 rvHead:"Review",rvSub:(a,b)=>a?`Words from ${a} lessons · ${b} words`:"Complete a lesson to grow your review",rvQ:["🎯","Random quiz","15 questions from what you know"],rvM:["🧩","Quick match","Mixed words"],rvL:["👂","Listening only","Train your ear"],dict:"Your dictionary",
 init:{b:"b (unaspirated p)",p:"p (aspirated)",m:"m",f:"f",d:"d (soft t)",t:"t (aspirated)",n:"n",l:"l",g:"g (soft k)",k:"k (aspirated)",h:"h (throaty)",j:"j (soft)",q:"ch (soft)",x:"sh (soft)",zh:"j",ch:"ch",sh:"sh",r:"r",z:"dz",c:"ts",s:"s",y:"y",w:"w"}},
ru:{dir:"ltr",name:"Русский",flag:"🇷🇺",back:"← Назад",title:"Китайский с нуля",sub:n=>`С нуля до HSK 6 · ${n.l} уроков · ${n.w} слов`,
 pyT:"🎵 Пиньинь и тоны",pyS:"Звуки и четыре тона",rvT:"🔁 Повторение",rvS:"Всё, что вы выучили",start:"Начать: пиньинь и тоны",startS:"Первый шаг перед уроками",cont:(n,t)=>`Продолжить: урок ${n} — ${t}`,
 lv:n=>`Уровень ${n} · HSK ${n}`,done:(a,b)=>`${a} / ${b} пройдено`,lesson:n=>`Урок ${n}`,
 tabs:["📚 Слова","📐 Грамматика","💬 Диалог","✍️ Письмо","🎮 Игры"],playAll:"▶️ Прослушать все слова",next:["Далее: грамматика →","Далее: диалог →","Далее: письмо →","Далее: игры →"],
 showPy:"Пиньинь",showTr:"Перевод",playDlg:"▶️ Прослушать диалог",roleA:"🎭 Я — A",roleB:"🎭 Я — B",roleNote:"В ролевой игре приложение читает реплики собеседника, а когда ваша очередь — открывается микрофон 🎤 и оценивает произношение.",
 wAnim:"▶️ Порядок",wQuiz:"✍️ Писать",wSay:"🔊 Сказать",wNote:"Посмотрите порядок черт, затем нажмите «Писать» и проведите черты пальцем по порядку. После 3 ошибок появится подсказка.",from:"Из слова:",wDone:m=>m===0?"Отлично! 太棒了 ✨":m<4?"Молодец! 很好":"Хорошо, попробуйте ещё",mistakes:"ошибок",
 games:[["quiz","🎯","Тест урока","Китайский ↔ значение, аудирование · 3 жизни"],["match","🧩","Найди пару","Соедините слова со значениями"],["listen","👂","Аудирование","Слушайте и выбирайте"],["speak","🎤","Произношение","Произнесите — приложение оценит"],["write","✍️","Пиши по памяти","Иероглифы без образца"],["type","⌨️","Набор иероглифов","Клавиатура или пиньинь"],["build","🧱","Собери фразу","Расставьте слова по порядку"]],
 starsNote:"Получайте звёзды в тесте урока: ⭐ пройдено · ⭐⭐ 1–2 ошибки · ⭐⭐⭐ без ошибок.",
 qMean:"Что это значит?",qZh:"Выберите китайское слово",qPy:"Какой иероглиф так читается?",qListen:"Слушайте и выбирайте",right:"✅ Верно!",nextQ:"Далее →",result:"Итог",
 great:"Отлично! 太棒了",good:"Молодец! 很好",lost:"Жизни кончились — ещё раз",points:"очков",stars:"звёзды",review:"Повторите:",again:"Играть снова",backGames:"Назад",
 sec:"секунд",perfect:"Идеально! 完美",order:"Расставьте слова по порядку:",check:"Проверить",correctIs:"Правильно:",allRight:"Все фразы верны!",correct:"верно",noSent:"Нет подходящих фраз.",
 writeQ:"Напишите по-китайски по памяти:",hint:"💡 Подсказка",listenB:"🔊 Слушать",words:"слов",
 typeQ:"Наберите иероглифами:",typeNote:"Используйте китайскую клавиатуру телефона или введите пиньинь здесь и выберите иероглиф:",del:"⌫ Стереть",pyHint:"💡 Пиньинь",noCand:"Нет совпадений",gotN:(a,b)=>`Верно ${a} из ${b} иероглифов`,typedAll:"Всё набрано верно!",
 sayIt:"Скажите это по-китайски",pressMic:"Нажмите микрофон и говорите",listening:"Слушаю… говорите",heard:"Я услышал:",close:"Закрыть",cont2:"Далее →",ok2:"Готово",
 v1:"🌟 Отличное произношение! 太棒了",v2:"👍 Хорошо, почти",v3:"🔁 Попробуйте ещё",avg:"Среднее",spGood:"Отличное произношение!",spOk:"Хорошее произношение!",spLow:"Продолжайте тренироваться",
 err:{"not-allowed":"Доступ к микрофону запрещён. Разрешите его в настройках браузера.","service-not-allowed":"Распознавание речи здесь недоступно.","no-speech":"Ничего не слышно. Говорите чётко у микрофона.","network":"Распознаванию нужен интернет (в Китае может понадобиться VPN).","unsupported":"Браузер не поддерживает распознавание речи. Попробуйте Chrome или приложение.","not_granted":"Доступ к микрофону запрещён.","no-engine":"На телефоне нет движка распознавания. Установите приложение Google."},errG:"Ошибка записи: ",
 pyHead:"Пиньинь и тоны",pySub:"拼音 pīnyīn · основа всего",pyWhat:"Что такое пиньинь?",pyWhatX:"Пиньинь записывает звучание иероглифов латиницей. Слог = инициаль (согласный) + финаль (гласный) + тон. Тон меняет смысл: mā (мама) и mǎ (лошадь)!",
 tonesH:"Четыре тона — нажмите, чтобы услышать",tones:[["мама","1-й ˉ: высокий и ровный, как долгая нота."],["конопля","2-й ˊ: восходящий, как удивлённое «Да?»"],["лошадь","3-й ˇ: опускается и поднимается, как сомневающееся «Хм?»"],["ругать","4-й ˋ: резко падающий, как твёрдое «Нет!»"]],
 toneMic:"Нажмите 🎤 и произнесите слог; если приложение узнает нужный иероглиф — тон верный.",neutral:"Есть и лёгкий нейтральный тон без знака, как ma в 吗.",
 initH:"Инициали (согласные)",initNote:"«с придыханием» = с сильным выдохом.",rulesH:"Важные правила",rules:"• Два 3-х тона подряд: первый читается 2-м: nǐ hǎo → ní hǎo.<br>• 不 bù перед 4-м тоном → bú: 不是 bú shì.<br>• 一 yī перед 4-м тоном → yí, перед остальными → yì: 一个 yí ge, 一起 yìqǐ.",
 toneGame:"🎯 Игра на тоны",toneQ:"Слушайте: какой это тон?",toneN:["1-й ˉ","2-й ˊ","3-й ˇ","4-й ˋ"],tonePass:"Пиньинь пройден! Начните урок 1.",toneFail:"Нужно минимум 5 верных. Послушайте ещё.",go1:"Начать урок 1 →",backPy:"Назад к пиньиню",
 rvHead:"Повторение",rvSub:(a,b)=>a?`Слова из ${a} уроков · ${b} слов`:"Пройдите урок, чтобы пополнить повторение",rvQ:["🎯","Случайный тест","15 вопросов"],rvM:["🧩","Быстрые пары","Слова вперемешку"],rvL:["👂","Только аудирование","Тренируйте слух"],dict:"Ваш словарь",
 init:{b:"п (без придыхания)",p:"п (с придыханием)",m:"м",f:"ф",d:"т (мягкое)",t:"т (с придыханием)",n:"н",l:"л",g:"к (мягкое)",k:"к (с придыханием)",h:"х",j:"цзь",q:"ць",x:"сь",zh:"чж",ch:"ч",sh:"ш",r:"ж",z:"дз",c:"ц",s:"с",y:"й",w:"у"}}
};
let LG="ar",U=UI.ar;

// ================= البيانات =================
const LEVELS=(window.COURSE||[]).sort((a,b)=>a.level-b.level),TRS=window.TR||[];
const rows=s=>s.trim().split("\n").map(l=>l.split("|").map(x=>x.trim()));
const LES=[];
const GXD=window.GX||{};
LEVELS.forEach(L=>L.ext?L.lessons.forEach(l=>{const i=LES.length,g=l.g!=null&&GXD[L.level]?GXD[L.level][l.g]:null;
  LES.push({id:i,lv:L.level,num:i+1,z:l.z,ext:true,t:{ar:`مفردات HSK ${L.level} · ${l.k}`,en:`HSK ${L.level} words · ${l.k}`,ru:`Слова HSK ${L.level} · ${l.k}`},
    gt:g?g.t:null,gx:g?g.x:null,w:l.w.map(([h,p,a,e])=>({h,p,a,e,r:e})),e:g?g.e.map(([h,p,a,e,r])=>({h,p,a,e,r})):[],d:[]});}):L.lessons.forEach(l=>{const i=LES.length,t=TRS[i]||{};const rw=(t.w||"").split("|"),re=(t.e||"").split("|"),rd=(t.d||"").split("|");
  LES.push({id:i,lv:L.level,num:i+1,z:l.z,t:{ar:l.t,en:t.en||l.t,ru:t.ru||t.en||l.t},
    gt:{ar:l.g.t,en:t.gen||l.g.t,ru:t.gru||t.gen||l.g.t},gx:{ar:l.g.x,en:t.xen||l.g.x,ru:t.xru||t.xen||l.g.x},
    w:rows(l.w).map(([h,p,a,e],k)=>({h,p,a,e,r:rw[k]||e})),
    e:rows(l.g.e).map(([h,p,a,e],k)=>({h,p,a,e,r:re[k]||e})),
    d:rows(l.d).map(([s,h,p,a,e],k)=>({s,h,p,a,e,r:rd[k]||e}))});}));
const ALLW=LES.flatMap(l=>l.w.map(w=>({...w,l:l.id})));
const DICT=[...new Set(ALLW.map(w=>w.h))].sort((a,b)=>b.length-a.length);
const M=x=>LG==="ar"?x.a:LG==="ru"?x.r:x.e;
const S2=x=>LG==="en"?"":x.e;
const TT=l=>l.t[LG],GT=l=>l.gt[LG],GX=l=>l.gx[LG];

// ================= التخزين =================
const K="xuehanyu_v1_";
const Sx={get(k,d){try{const v=localStorage.getItem(K+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(K+k,JSON.stringify(v))}catch(e){}}};
let P=Sx.get("prog",{stars:{},pinyin:0});P.stars=P.stars||{};
function save(){Sx.set("prog",P);paintTop();}
const dayKey=d=>d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
function touchDay(){const k=dayKey(new Date());if(P.last!==k){P.streak=P.last===dayKey(new Date(Date.now()-864e5))?(P.streak||0)+1:1;P.last=k;save();}}

// ================= أدوات =================
const $=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const hanOnly=s=>[...String(s)].filter(c=>/\p{Script=Han}/u.test(c));
const plain=s=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z]/gi,"").toLowerCase();
function lcs(a,b){const m=Array(b.length+1).fill(0);for(const x of a){let prev=0;for(let j=1;j<=b.length;j++){const t=m[j];m[j]=x===b[j-1]?prev+1:Math.max(m[j],m[j-1]);prev=t}}return m[b.length]}
const meanHTML=x=>`<div class="m tr">${esc(M(x))}</div>${S2(x)?`<div class="sub tr" dir="ltr">${esc(S2(x))}</div>`:""}`;
const micAttr=x=>`data-mic="${esc(x.h+"|"+x.p+"|"+M(x))}"`;
const acts=x=>`<span class="acts"><button class="mic" ${micAttr(x)} aria-label="mic">🎤</button><button class="sp" data-say="${esc(x.h)}" aria-label="play">🔊</button></span>`;

// ================= النطق (TTS) =================
let voice=null,primed=false;
function pick(){try{const v=speechSynthesis.getVoices();voice=v.find(x=>/zh[-_]CN/i.test(x.lang)||/cmn/i.test(x.lang))||v.find(x=>/zh[-_](TW|HK)/i.test(x.lang))||v.find(x=>/^zh/i.test(x.lang))||v.find(x=>/chinese|mandarin|普通话|中文/i.test(x.name))||null}catch(e){}}
if("speechSynthesis" in window){pick();speechSynthesis.onvoiceschanged=pick;}
addEventListener("pointerdown",()=>{if(primed||!("speechSynthesis" in window))return;primed=true;try{const u=new SpeechSynthesisUtterance(" ");u.volume=0;speechSynthesis.speak(u)}catch(e){}},{once:true});
const clean=t=>String(t).replace(/[？！。，、“”：…（）()?!]/g," ").trim();
const CAP=window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform();
const capPlug=n=>CAP?(window.Capacitor.Plugins[n]||window.Capacitor.registerPlugin(n)):null;
function say(t,done,rate){t=clean(t);
  if(CAP){const T=capPlug("TextToSpeech");T.stop().catch(()=>{});T.speak({text:t,lang:"zh-CN",rate:rate||.8}).then(()=>done&&done()).catch(()=>done&&setTimeout(done,500));return;}
  if(window.Android&&Android.speak){Android.speak(t);if(done)setTimeout(done,700+t.length*330);return;}
  if(window.webkit?.messageHandlers?.speak){window.webkit.messageHandlers.speak.postMessage(t);if(done)setTimeout(done,700+t.length*330);return;}
  const fin1=()=>{if(done){let f=false;return ()=>{if(!f){f=true;done()}}}return ()=>{}};
  // 1) صوت صيني في الجهاز: نشغّله فورًا داخل نفس الضغطة (شرط في آيفون)
  if(hasZh()){try{const f=fin1();if(speechSynthesis.speaking||speechSynthesis.pending)speechSynthesis.cancel();
    const u=new SpeechSynthesisUtterance(t);u.lang="zh-CN";u.voice=voice;u.rate=rate||.8;u.onend=f;u.onerror=f;speechSynthesis.speak(u);
    if(done)setTimeout(f,2000+t.length*500);try{speechSynthesis.resume()}catch(e){}return;}catch(e){}}
  // 2) صوت Claude داخل صفحة التطبيق
  if(ctts){const f=fin1();ctts.speak(t,{language:"zh",rate:rate?Math.max(.7,rate):.85}).then(f,e=>{f();if(e&&e.code==="not_granted")ctts=null;});return;}
  // 3) لا يوجد صوت صيني
  noVoice();done&&setTimeout(done,600);}
function hasZh(){if(!("speechSynthesis" in window))return false;if(!voice)pick();return !!voice;}
let ctts=null;try{window.claude?.use?.("tts").then(t=>{ctts=t}).catch(()=>{})}catch(e){}
let warned=0;function noVoice(){if(Date.now()-warned<8000)return;warned=Date.now();
  const m={ar:"لا يوجد صوت صيني في جهازك. أندرويد: الإعدادات ← تحويل النص إلى كلام ← ثبّت صوت الصينية (Google). آيفون: الإعدادات ← تسهيلات الاستخدام ← المحتوى المنطوق ← الأصوات ← الصينية.",en:"No Chinese voice on this device. Android: Settings → Text-to-speech → install Chinese (Google). iPhone: Settings → Accessibility → Spoken Content → Voices → Chinese.",ru:"На устройстве нет китайского голоса. Android: Настройки → Синтез речи → установите китайский (Google). iPhone: Настройки → Универсальный доступ → Устный контент → Голоса → китайский."};
  let d=document.getElementById("toast");if(!d){d=document.createElement("div");d.id="toast";d.style.cssText="position:fixed;left:12px;right:12px;bottom:calc(16px + env(safe-area-inset-bottom));background:#2a1a12;color:#fff;padding:14px 16px;border-radius:16px;z-index:60;font-size:.95rem;line-height:1.6;box-shadow:0 8px 30px rgba(0,0,0,.3)";d.onclick=()=>d.remove();document.body.append(d);}
  d.textContent="🔇 "+(m[LG]||m.ar);clearTimeout(d._t);d._t=setTimeout(()=>d.remove(),9000);}
document.addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b){e.stopPropagation();say(b.dataset.say);}});

// ================= التنقل =================
let cur={view:"home",les:null,tab:0},playing=false,gameOn=false,mTimer=null;
const VIEWS=["langs","home","lesson","pinyin","review"];
function show(v){VIEWS.forEach(x=>$(x).classList.toggle("hidden",x!==v));cur.view=v;$("backBtn").classList.toggle("hidden",v==="home"||v==="langs");scrollTo(0,0);stopAll();}
function stopAll(){try{speechSynthesis.cancel()}catch(e){}try{ctts&&ctts.stop()}catch(e){}playing=false;clearInterval(mTimer);}
$("backBtn").onclick=()=>{if(cur.view==="lesson"&&gameOn){openTab(4);return;}goHome();};
$("langBtn").onclick=()=>openLangs();$("goPy").onclick=()=>openPinyin();$("goRv").onclick=()=>openReview();
function setHead(t,s){$("tTitle").textContent=t;$("tSub").textContent=s;}
const starsOf=id=>P.stars[id]||0;
function paintTop(){$("sStars").textContent=Object.values(P.stars).reduce((a,b)=>a+b,0)+(P.pinyin||0);$("sDays").textContent=P.streak||0;
  $("tMeter").style.width=(LES.filter(l=>starsOf(l.id)).length/LES.length*100)+"%";}

function setLang(l){LG=UI[l]?l:"ar";U=UI[LG];Sx.set("lang",LG);document.documentElement.lang=LG;document.documentElement.dir=U.dir;$("backBtn").textContent=U.back;$("langBtn").textContent="🌐 "+U.flag;}
function openLangs(){show("langs");setHead("学汉语","اختر لغتك · Choose your language · Выберите язык");
  $("langs").innerHTML=`<div class="pick">${Object.entries(UI).map(([k,v])=>`<button data-lg="${k}"><span>${v.flag}</span>${v.name}</button>`).join("")}</div>`;
  $("langs").querySelectorAll("[data-lg]").forEach(b=>b.onclick=()=>{setLang(b.dataset.lg);goHome();});}

function nextLesson(){if(!P.pinyin)return -1;const n=LES.find(l=>!starsOf(l.id));return n?n.id:LES.length-1;}
function goHome(){show("home");setHead(U.title,U.sub({l:LES.length,w:ALLW.length}));
  $("pyT").textContent=U.pyT;$("pyS").textContent=U.pyS;$("rvT").textContent=U.rvT;$("rvS").textContent=U.rvS;
  const n=nextLesson();
  if(n<0){$("contT").textContent=U.start;$("contS").textContent=U.startS;$("contBtn").onclick=()=>openPinyin();}
  else{$("contT").textContent=U.cont(n+1,TT(LES[n]));$("contS").textContent=U.lv(LES[n].lv);$("contBtn").onclick=()=>openLesson(n);}
  $("levels").innerHTML=LEVELS.map(L=>{const ls=LES.filter(l=>l.lv===L.level),d=ls.filter(l=>starsOf(l.id)).length;
    const open=(n>=0&&LES[n].lv===L.level)||(n<0&&L.level===1);
    return `<details class="lvl" ${open?"open":""}><summary class="sec"><h2>${esc(U.lv(L.level))}</h2><span class="sub">${U.done(d,ls.length)}</span></summary><div class="les">`+
    ls.map(l=>{const s=starsOf(l.id);return `<button class="lc ${s?"done":""} ${l.id===n?"next":""}" data-l="${l.id}"><span class="n">${s?"✓":l.num}</span><span><b>${esc(TT(l))}</b><small class="zh sub">${esc(l.z)}</small> <span class="st">${"★".repeat(s)}${"☆".repeat(3-s)}</span></span></button>`}).join("")+"</div></details>";}).join("");
  $("levels").querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>openLesson(+b.dataset.l));
  paintTop();hotSave();}

// ================= الدرس =================
function openLesson(id){cur.les=id;touchDay();const l=LES[id];show("lesson");setHead(`${U.lesson(l.num)}: ${TT(l)}`,`${U.lv(l.lv)} · ${l.z}`);
  AV=[0,1,2,3,4].filter(k=>k===1?!!l.gt:k===2?l.d.length>0:true);
  $("tabs").innerHTML=AV.map(k=>`<button class="tab" data-t="${k}">${U.tabs[k]}</button>`).join("");
  $("tabs").querySelectorAll(".tab").forEach(b=>b.onclick=()=>openTab(+b.dataset.t));openTab(0);}
function openTab(t){cur.tab=t;gameOn=false;stopAll();$("tabs").querySelectorAll(".tab").forEach(b=>b.classList.toggle("on",+b.dataset.t===t));
  [tabWords,tabGrammar,tabDialog,tabWrite,tabGames][t](LES[cur.les]);hotSave();}
let AV=[0,1,2,3,4];const nxt=k=>AV.find(x=>x>k);
const NXT={ar:["القواعد","المحادثة","الكتابة","الألعاب"],en:["Grammar","Dialogue","Writing","Games"],ru:["грамматика","диалог","письмо","игры"]};
const nextBtn=k=>{const n=nxt(k);return `<button class="btn" id="nx">${LG==="ar"?"التالي: "+NXT.ar[n-1]+" ←":LG==="ru"?"Далее: "+NXT.ru[n-1]+" →":"Next: "+NXT.en[n-1]+" →"}</button>`};
const bindNext=k=>{$("nx").onclick=()=>openTab(nxt(k))};

function tabWords(l){
  $("pane").innerHTML=`<div class="card">`+l.w.map(w=>`<div class="w"><span class="hz">${esc(w.h)}</span><span><span class="py">${esc(w.p)}</span>${meanHTML(w)}</span>${acts(w)}</div>`).join("")+`</div>
  <button class="btn alt" id="playAll">${U.playAll}</button>${nextBtn(0)}`;bindNext(0);
  $("playAll").onclick=()=>{let i=0;playing=true;const rs=$("pane").querySelectorAll(".w");const go=()=>{if(!playing||i>=l.w.length){rs.forEach(r=>r.style.background="");return;}
    rs.forEach((r,j)=>r.style.background=j===i?"#fff4d6":"");rs[i].scrollIntoView({block:"center",behavior:"smooth"});say(l.w[i].h,()=>{i++;setTimeout(go,500)});};go();};}

function tabGrammar(l){
  $("pane").innerHTML=`<div class="card"><h3 style="margin:0 0 8px">${esc(GT(l))}</h3><div class="gx">${esc(GX(l))}</div>`+
  l.e.map(e=>`<div class="ex"><div><span class="hz">${esc(e.h)}</span><div class="py">${esc(e.p)}</div>${meanHTML(e)}</div>${acts(e)}</div>`).join("")+`</div>${nextBtn(1)}`;bindNext(1);}

function tabDialog(l){
  $("pane").innerHTML=`<div class="card" id="dlgC"><div class="tog"><button id="tP" class="on">${U.showPy}</button><button id="tT" class="on">${U.showTr}</button></div>`+
  l.d.map((x,i)=>`<div class="bub ${x.s==="B"?"B":""}"><span class="av">${x.s}</span><button class="msg" data-i="${i}"><span class="hz">${esc(x.h)}</span><span class="py">${esc(x.p)}</span>${meanHTML(x)}</button></div>`).join("")+
  `</div><button class="btn" id="dPlay">${U.playDlg}</button><div class="row2"><button class="btn alt" id="roleA" style="margin:0">${U.roleA}</button><button class="btn alt" id="roleB" style="margin:0">${U.roleB}</button></div>
  <div class="note">${U.roleNote}</div>${nextBtn(2)}`;bindNext(2);
  const box=$("dlgC");$("tP").onclick=e=>{e.target.classList.toggle("on");box.classList.toggle("noP")};$("tT").onclick=e=>{e.target.classList.toggle("on");box.classList.toggle("noT")};
  const msgs=[...$("pane").querySelectorAll(".msg")],mark=i=>msgs.forEach((m,j)=>m.classList.toggle("playing",j===i));
  msgs.forEach(m=>m.onclick=()=>{const i=+m.dataset.i;mark(i);say(l.d[i].h,()=>mark(-1))});
  $("dPlay").onclick=()=>{let i=0;playing=true;const go=()=>{if(!playing||i>=l.d.length){mark(-1);return;}mark(i);msgs[i].scrollIntoView({block:"center",behavior:"smooth"});say(l.d[i].h,()=>{i++;setTimeout(go,600)});};go();};
  const role=me=>{let i=0;playing=true;const step=()=>{if(!playing||i>=l.d.length){mark(-1);return;}mark(i);msgs[i].scrollIntoView({block:"center",behavior:"smooth"});
      if(l.d[i].s===me)speakCheck(l.d[i],()=>{i++;step();});else say(l.d[i].h,()=>{i++;setTimeout(step,400)});};step();};
  $("roleA").onclick=()=>role("A");$("roleB").onclick=()=>role("B");}

// ---------- الكتابة ----------
const hasHZ=c=>!!(window.HanziWriter&&window.HZ&&HZ[c]);
function makeWriter(box,c,opt){const size=Math.max(160,box.clientWidth-8);
  return HanziWriter.create(box,c,Object.assign({width:size,height:size,padding:12,showOutline:true,strokeColor:"#2a1a12",radicalColor:"#b3122a",outlineColor:"#eadccb",drawingColor:"#b3122a",highlightColor:"#f2b632",strokeAnimationSpeed:1,delayBetweenStrokes:250,charDataLoader:(ch,ok)=>ok(HZ[ch])},opt||{}));}
function tabWrite(l){const cs=[...new Set(l.w.flatMap(w=>hanOnly(w.h)))];
  $("pane").innerHTML=`<div class="card wr"><div class="charPick">${cs.map((c,i)=>`<button data-c="${c}" class="${i?"":"on"}">${c}</button>`).join("")}</div>
  <div class="hwBox" id="hwBox"></div><div class="wrInfo" id="wrInfo"></div>
  <div class="btns3"><button class="btn alt" id="wAnim">${U.wAnim}</button><button class="btn" id="wQuiz">${U.wQuiz}</button><button class="btn alt" id="wSay">${U.wSay}</button></div>
  <div class="note">${U.wNote}</div></div>${nextBtn(3)}`;bindNext(3);
  $("pane").querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{$("pane").querySelectorAll("[data-c]").forEach(x=>x.classList.toggle("on",x===b));loadChar(b.dataset.c,l)});
  loadChar(cs[0],l);}
function loadChar(c,l){const box=$("hwBox");box.innerHTML="";const w=l.w.find(x=>x.h.includes(c))||{};
  $("wrInfo").innerHTML=`<span class="py">${esc(w.p)}</span> — <b>${esc(M(w))}</b><br><small class="sub">${U.from} <span class="zh">${esc(w.h)}</span></small>`;
  $("wSay").onclick=()=>say(c);
  if(!hasHZ(c)){box.innerHTML=`<div style="font:700 9rem/290px var(--zh);text-align:center">${c}</div>`;return;}
  const wr=makeWriter(box,c);
  $("wAnim").onclick=()=>{wr.showCharacter();wr.animateCharacter();};
  $("wQuiz").onclick=()=>wr.quiz({showHintAfterMisses:3,onComplete:s=>{const m=s.totalMistakes;
    $("wrInfo").insertAdjacentHTML("afterbegin",`<div style="font-weight:800;color:${m<4?"var(--ok)":"var(--red)"}">${U.wDone(m)} (${m} ${U.mistakes})</div>`);say(c);}});}

// ---------- قائمة الألعاب ----------
function tabGames(l){
  $("pane").innerHTML=`<div class="gm">${U.games.map(([k,i,t,s])=>`<button class="tile" data-g="${k}"><span>${i}</span><div><b>${t}</b><small class="sub">${s}</small></div></button>`).join("")}</div><div class="note" style="margin-top:12px">${U.starsNote}</div>`;
  $("pane").querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{gameOn=true;const g=b.dataset.g;
    ({quiz:()=>quiz(l.w,{lessonId:l.id}),listen:()=>quiz(l.w,{listen:true}),match:()=>match(l.w),speak:()=>speakGame(l),write:()=>writeGame(l),type:()=>typeGame(l),build:()=>build(l)})[g]();});}
const target=()=>cur.view==="review"?$("review"):$("pane");
function result(emo,title,stats,extra,again){
  target().innerHTML=`<div class="res card"><div class="big">${emo}</div><h2>${esc(title)}</h2><div class="stats">${stats.map(([v,k])=>`<div class="stat"><b>${v}</b>${k}</div>`).join("")}</div></div>${extra}
  <button class="btn" id="again">${U.again}</button><button class="btn alt" id="rBack">${U.backGames}</button>`;
  $("again").onclick=again;$("rBack").onclick=()=>cur.view==="review"?openReview():openTab(4);}

// ---------- الاختبار ----------
let Q={};
function quiz(words,o){Q={qs:shuf(words).slice(0,Math.min(o.count||10,words.length)),i:0,score:0,streak:0,hearts:3,miss:[],o,words,pool:words.length>=4?words:ALLW};drawQ();}
function drawQ(){const w=Q.qs[Q.i],o=Q.o;const type=o.listen?"listen":["zh","m","listen","py"][Math.random()*4|0];
  const opts=shuf([w,...shuf(Q.pool.filter(x=>x.h!==w.h&&M(x)!==M(w))).slice(0,3)]);let q,f;
  if(type==="zh"){q=`<div class="qlab">${U.qMean}</div><div class="hz">${esc(w.h)}</div><div class="py">${esc(w.p)}</div><button class="sp" data-say="${esc(w.h)}">🔊</button>`;f=x=>`<b>${esc(M(x))}</b>`;}
  else if(type==="m"){q=`<div class="qlab">${U.qZh}</div><div class="m">${esc(M(w))}</div>${S2(w)?`<div class="sub" dir="ltr">${esc(S2(w))}</div>`:""}`;f=x=>`<div class="hz">${esc(x.h)}</div><div class="py">${esc(x.p)}</div>`;}
  else if(type==="py"){q=`<div class="qlab">${U.qPy}</div><div class="py" style="font-size:2rem">${esc(w.p)}</div><div class="sub">${esc(M(w))}</div>`;f=x=>`<div class="hz">${esc(x.h)}</div>`;}
  else{q=`<div class="qlab">${U.qListen}</div><button class="sp" style="width:84px;height:84px;font-size:2.2rem" data-say="${esc(w.h)}">🔊</button>`;f=x=>`<div class="hz">${esc(x.h)}</div><b style="font-size:.9rem">${esc(M(x))}</b>`;setTimeout(()=>say(w.h),350);}
  const H="❤️".repeat(Q.hearts)+"🤍".repeat(3-Q.hearts);
  target().innerHTML=`<div class="gbar"><div class="prog"><i style="width:${Q.i/Q.qs.length*100}%"></i></div><span>${H}</span></div>
  <div class="card qbox">${q}</div><div class="opts">${opts.map(x=>`<button class="opt" data-h="${esc(x.h)}">${f(x)}</button>`).join("")}</div>
  <div class="fb" id="fb"></div><button class="btn hidden" id="qNext"></button>`;
  let lock=false;
  target().querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(lock)return;lock=true;const ok=b.dataset.h===w.h;
    target().querySelectorAll(".opt").forEach(x=>x.dataset.h===w.h&&x.classList.add("ok"));
    if(ok){Q.streak++;Q.score+=10+Math.min(Q.streak-1,5)*2;$("fb").innerHTML=`<span style="color:var(--ok)">${U.right} ${Q.streak>2?"🔥 "+Q.streak:""}</span>`;}
    else{b.classList.add("no");Q.streak=0;Q.hearts--;Q.miss.push(w);$("fb").innerHTML=`<span style="color:var(--bad)"><span class="zh">${esc(w.h)}</span> (${esc(w.p)}) = ${esc(M(w))}</span>`;}
    if(type!=="listen"||!ok)say(w.h);
    const end=Q.hearts<=0||Q.i>=Q.qs.length-1;$("qNext").textContent=end?U.result:U.nextQ;$("qNext").classList.remove("hidden");
    $("qNext").onclick=()=>{if(end)quizEnd();else{Q.i++;drawQ();}};});}
function quizEnd(){const o=Q.o,won=Q.hearts>0,m=Q.miss.length,st=won?(m===0?3:m<=2?2:1):0;
  if(o.lessonId!=null&&st>starsOf(o.lessonId)){P.stars[o.lessonId]=st;save();}
  result(won?(st===3?"🏆":"🎉"):"💔",won?(st===3?U.great:U.good):U.lost,[[Q.score,U.points],[won?"★".repeat(st):"—",U.stars],[m,U.mistakes]],
   m?`<div class="card"><b>${U.review}</b>${Q.miss.map(w=>`<div class="w"><span class="hz">${esc(w.h)}</span><span><span class="py">${esc(w.p)}</span><div>${esc(M(w))}</div></span>${acts(w)}</div>`).join("")}</div>`:"",
   ()=>quiz(Q.words,o));}

// ---------- التوصيل ----------
function match(words){const set=shuf(words).slice(0,6);let left=set.length,err=0,sec=0,sel=null;
  const A=shuf(set),B=shuf(set);let h="";for(let i=0;i<set.length;i++)h+=`<button class="mt" data-k="${esc(A[i].h)}" data-s="z"><div class="hz">${esc(A[i].h)}</div><div class="py">${esc(A[i].p)}</div></button><button class="mt" data-k="${esc(B[i].h)}" data-s="a"><b>${esc(M(B[i]))}</b></button>`;
  target().innerHTML=`<div class="gbar"><span class="stat" style="padding:6px 12px">⏱️ <b id="mS" style="display:inline">0</b></span><span class="stat" style="padding:6px 12px">❌ <b id="mE" style="display:inline">0</b></span></div><div class="mgrid">${h}</div>`;
  clearInterval(mTimer);mTimer=setInterval(()=>{const e=$("mS");if(e)e.textContent=++sec;else clearInterval(mTimer)},1000);
  target().querySelectorAll(".mt").forEach(t=>t.onclick=()=>{if(t.classList.contains("gone"))return;if(t.dataset.s==="z")say(t.dataset.k);
    if(!sel){sel=t;t.classList.add("sel");return}if(sel===t){t.classList.remove("sel");sel=null;return}
    if(sel.dataset.s===t.dataset.s){sel.classList.remove("sel");sel=t;t.classList.add("sel");return}
    if(sel.dataset.k===t.dataset.k){const a=sel;sel=null;a.classList.remove("sel");setTimeout(()=>{a.classList.add("gone");t.classList.add("gone")},180);
      if(--left===0){clearInterval(mTimer);setTimeout(()=>result(err?"🧩":"🏆",err?U.good:U.perfect,[[sec,U.sec],[err,U.mistakes]],"",()=>match(words)),400);}}
    else{err++;$("mE").textContent=err;const a=sel;sel=null;[a,t].forEach(x=>{x.classList.add("bad");setTimeout(()=>x.classList.remove("bad","sel"),400)});}});}

// ---------- رتّب الجملة ----------
function tokenize(s){const out=[];s=s.replace(/[？！。，、“”：…]/g,"");let i=0;
  while(i<s.length){if(!/\p{Script=Han}/u.test(s[i])){i++;continue}let hit=null;for(const w of DICT){if(w.length>1&&s.startsWith(w,i)){hit=w;break}}out.push(hit||s[i]);i+=(hit||s[i]).length;}return out;}
function build(l){const ok=x=>{const t=tokenize(x.h);return t.length>=2&&t.length<=9&&new Set(t).size>1};
  let sents=shuf([...l.e,...l.d]).filter(ok);if(sents.length<5)sents=sents.concat(shuf(LES.slice(0,l.id).flatMap(x=>[...x.e,...x.d])).filter(ok)).slice(0,5);
  let i=0,score=0;if(!sents.length){target().innerHTML=`<div class="card">${U.noSent}</div>`;return;}
  const n=Math.min(5,sents.length),pyOf=t=>(ALLW.find(x=>x.h===t)||{}).p||"";
  const step=()=>{if(i>=n){result(score===n?"🏆":"🧱",score===n?U.allRight:U.good,[[score+" / "+n,U.correct]],"",()=>build(l));return;}
    const s=sents[i],toks=tokenize(s.h);let pool=shuf(toks),ans=[];
    const draw=()=>{target().innerHTML=`<div class="gbar"><div class="prog"><i style="width:${i/n*100}%"></i></div><span>${i+1}/${n}</span></div>
      <div class="card"><div class="qlab">${U.order}</div><b style="font-size:1.2rem">${esc(M(s))}</b></div>
      <div class="ans">${ans.map((t,j)=>`<button class="tok" data-a="${j}">${esc(t)}<small>${esc(pyOf(t))}</small></button>`).join("")}</div>
      <div class="pool">${pool.map((t,j)=>`<button class="tok" data-p="${j}">${esc(t)}<small>${esc(pyOf(t))}</small></button>`).join("")}</div>
      <div class="fb" id="fb"></div><button class="btn" id="chk" ${pool.length?"disabled":""}>${U.check}</button>`;
      target().querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{const t=pool.splice(+b.dataset.p,1)[0];ans.push(t);say(t);draw()});
      target().querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{pool.push(ans.splice(+b.dataset.a,1)[0]);draw()});
      $("chk").onclick=()=>{if(pool.length)return;const ok=ans.join("")===toks.join("");if(ok)score++;
        $("fb").innerHTML=ok?`<span style="color:var(--ok)">${U.right}</span>`:`<span style="color:var(--bad)">${U.correctIs} <span class="zh">${esc(s.h)}</span></span><div class="py">${esc(s.p)}</div>`;
        say(s.h);$("chk").textContent=U.nextQ;$("chk").onclick=()=>{i++;step()};};};
    draw();};
  step();}

// ---------- الكتابة من الذاكرة ----------
function writeGame(l){const items=shuf(l.w.filter(w=>hanOnly(w.h).every(hasHZ))).slice(0,6);let i=0,ci=0,mist=0;
  if(!items.length){target().innerHTML=`<div class="card">—</div>`;return;}
  const step=()=>{if(i>=items.length){result(mist===0?"🏆":"✍️",mist===0?U.perfect:U.good,[[items.length,U.words],[mist,U.mistakes]],"",()=>writeGame(l));return;}
    const w=items[i],cs=hanOnly(w.h),c=cs[ci];
    target().innerHTML=`<div class="gbar"><div class="prog"><i style="width:${i/items.length*100}%"></i></div><span>${i+1}/${items.length}</span></div>
    <div class="card qbox" style="padding:14px"><div class="qlab">${U.writeQ}</div><div class="m">${esc(M(w))}</div><div class="py">${esc(w.p)}</div>
    <div class="hz" style="font-size:1.8rem;min-height:2.3rem">${cs.map((x,k)=>k<ci?x:"＿").join(" ")}</div></div>
    <div class="wr"><div class="hwBox" id="hwBox"></div><div class="fb" id="fb"></div>
    <div class="row2" style="width:100%"><button class="btn alt" id="wgHint" style="margin:0">${U.hint}</button><button class="btn alt" id="wgSay" style="margin:0">${U.listenB}</button></div></div>`;
    const wr=makeWriter($("hwBox"),c,{showOutline:false,showCharacter:false});
    $("wgSay").onclick=()=>say(w.h);$("wgHint").onclick=()=>{mist+=2;wr.showOutline();};
    wr.quiz({showHintAfterMisses:3,onMistake:()=>{mist++},onComplete:()=>{say(c);$("fb").innerHTML=`<span style="color:var(--ok)">✅ ${c}</span>`;
      setTimeout(()=>{ci++;if(ci>=cs.length){ci=0;i++;}step();},900);}});};
  step();}

// ---------- الكتابة بلوحة المفاتيح ----------
const CAND=[...new Map(ALLW.map(w=>[w.h,w])).values()].map(w=>({h:w.h,p:w.p,k:plain(w.p)}));
function typeGame(l){const items=shuf([...l.w,...l.e,...l.d.slice(0,3)]).slice(0,6);let i=0,score=0;
  const step=()=>{if(i>=items.length){result(score===items.length?"🏆":"⌨️",score===items.length?U.typedAll:U.good,[[score+" / "+items.length,U.correct]],"",()=>typeGame(l));return;}
    const t=items[i];
    target().innerHTML=`<div class="gbar"><div class="prog"><i style="width:${i/items.length*100}%"></i></div><span>${i+1}/${items.length}</span></div>
    <div class="card"><div class="qlab">${U.typeQ}</div><b style="font-size:1.2rem">${esc(M(t))}</b></div>
    <input id="tyOut" class="inp zh" style="font-size:1.6rem" placeholder="汉字…" autocomplete="off">
    <div class="note">${U.typeNote}</div>
    <input id="tyPy" class="inp" style="margin-top:6px" placeholder="pinyin… nihao" autocomplete="off" autocapitalize="off" spellcheck="false">
    <div class="pool" id="tyC" style="margin-top:8px;min-height:56px"></div>
    <div class="row2"><button class="btn alt" id="tyDel" style="margin:0">${U.del}</button><button class="btn alt" id="tyHint" style="margin:0">${U.pyHint}</button></div>
    <div class="fb" id="fb"></div><button class="btn" id="tyChk">${U.check}</button>`;
    const out=$("tyOut"),py=$("tyPy");
    const cands=()=>{const k=plain(py.value);if(!k){$("tyC").innerHTML="";return}
      const m=CAND.filter(c=>c.k.startsWith(k)).sort((a,b)=>(a.k===k?0:1)-(b.k===k?0:1)||a.h.length-b.h.length).slice(0,12);
      $("tyC").innerHTML=m.length?m.map(c=>`<button class="tok" data-c="${esc(c.h)}">${esc(c.h)}<small>${esc(c.p)}</small></button>`).join(""):`<span class="note">${U.noCand}</span>`;
      $("tyC").querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{out.value+=b.dataset.c;py.value="";cands();say(b.dataset.c);py.focus();});};
    py.oninput=cands;py.onkeydown=e=>{if(e.key==="Enter"){const f=$("tyC").querySelector("[data-c]");f&&f.click();}};
    $("tyDel").onclick=()=>{out.value=[...out.value].slice(0,-1).join("")};
    $("tyHint").onclick=()=>{$("fb").innerHTML=`<span class="py">${esc(t.p)}</span>`};
    $("tyChk").onclick=()=>{const a=hanOnly(out.value),b=hanOnly(t.h),ok=a.join("")===b.join("");if(ok)score++;
      $("fb").innerHTML=ok?`<span style="color:var(--ok)">${U.right} <span class="zh">${esc(t.h)}</span></span>`:`<span style="color:var(--bad)">${U.correctIs} <span class="zh">${esc(t.h)}</span></span><div class="py">${esc(t.p)}</div><div class="note">${U.gotN(lcs(b,a),b.length)}</div>`;
      say(t.h);$("tyChk").textContent=U.nextQ;$("tyChk").onclick=()=>{i++;step()};};};
  step();}

// ================= المايك =================
let dict=null;try{window.claude?.use?.("dictation").then(d=>{dict=d}).catch(()=>{})}catch(e){}
const NativeSR=window.SpeechRecognition||window.webkitSpeechRecognition;let nativeBlocked=false;
function listen(onPartial,onFinal,onErr){
  if(CAP){const V=capPlug("VoskSR");let vh=null,vok=false;
    // التعرّف داخل الجوال بدون إنترنت (يعمل في الصين بدون VPN)
    (async()=>{try{vok=(await V.available()).available}catch(e){vok=false}
      if(!vok){capGoogle(onPartial,onFinal,onErr);return}
      try{vh=await V.addListener("partial",d=>onPartial(d.text||""));const r=await V.start();onFinal(r.text||"")}
      catch(e){const m=String(e&&e.message||e);onErr(/not-allowed/.test(m)?"not-allowed":/no-speech/.test(m)?"no-speech":m)}
      finally{try{vh&&vh.remove()}catch(e){}}})();
    return {stop(){V.stop().catch(()=>{})}};}
  return capFallback(onPartial,onFinal,onErr);}
function capGoogle(onPartial,onFinal,onErr){return capFallback(onPartial,onFinal,onErr,true)}
function capFallback(onPartial,onFinal,onErr,force){
  if(CAP||force){const R=capPlug("SpeechRecognition");let h=null;
    (async()=>{try{const av=await R.available();if(!av.available){onErr("no-engine");return}
      let pm=await R.checkPermissions();if(pm.speechRecognition!=="granted")pm=await R.requestPermissions();if(pm.speechRecognition!=="granted"){onErr("not-allowed");return}
      h=await R.addListener("partialResults",d=>{const m=d.matches||[];if(m[0])onPartial(m[0])});
      const r=await R.start({language:"zh-CN",maxResults:3,partialResults:false,popup:false});
      onFinal((r&&r.matches||[]).join("|"));}catch(e){onErr(/no match|no-speech|7/i.test(String(e&&e.message||e))?"no-speech":String(e&&e.message||e))}
      finally{try{h&&h.remove()}catch(e){}}})();
    return {stop(){R.stop().catch(()=>{})}};}
  if(window.Android&&Android.listen){window.onAndroidSpeech=(t,err)=>err?onErr(err):onFinal(t||"");window.onAndroidPartial=t=>onPartial(t||"");Android.listen();return {stop(){try{Android.stopListening()}catch(e){}}};}
  if(NativeSR&&!nativeBlocked){try{const r=new NativeSR();r.lang="zh-CN";r.interimResults=true;r.maxAlternatives=3;let got=false;
    r.onresult=e=>{const res=e.results[e.results.length-1];if(res.isFinal){got=true;onFinal([...res].map(a=>a.transcript).join("|"));}else onPartial(res[0].transcript)};
    r.onerror=e=>{got=true;if(/not-allowed|service-not-allowed/.test(e.error)&&dict){nativeBlocked=true;listen(onPartial,onFinal,onErr);return}onErr(e.error)};
    r.onend=()=>{if(!got)onErr("no-speech")};r.start();return r;}catch(e){}}
  if(dict){let txt="";const offs=[dict.onFinal(({text})=>{txt+=text}),dict.onPartial(({text})=>onPartial(txt+text)),
      dict.onState(({state})=>{if(state==="idle"){offs.forEach(f=>{try{typeof f==="function"&&f()}catch(e){}});onFinal(txt)}})];
    dict.start().catch(e=>onErr(String(e&&e.message||e)));return {stop(){dict.stop().catch(()=>{})}};}
  onErr("unsupported");return null;}
function scoreSpeech(heard,t){let best=0,bestAlt=heard.split("|")[0];
  for(const alt of heard.split("|")){const H=hanOnly(alt),T=hanOnly(t.h);let s;
    if(H.length)s=lcs(T,H)/Math.max(T.length,H.length);else{const a=plain(alt),b=plain(t.p);s=b&&a?lcs([...b],[...a])/Math.max(a.length,b.length):0;}
    if(s>best){best=s;bestAlt=alt}}
  return {s:Math.round(best*100),alt:bestAlt};}
function speakCheck(t,onDone){const sh=document.createElement("div");sh.className="shade";const sb=document.createElement("div");sb.className="sheet";
  sb.innerHTML=`<div class="qlab">${U.sayIt}</div><div class="hz">${esc(t.h)}</div><div class="py">${esc(t.p)}</div><div>${esc(M(t))}</div>
  <button class="sp" id="scL" style="margin-top:8px">🔊</button><button class="bigmic" id="scM" aria-label="mic">🎤</button>
  <div class="qlab" id="scS">${U.pressMic}</div><div class="heard" id="scH"></div><div class="verdict" id="scV"></div>
  <div class="row2"><button class="btn alt" id="scX" style="margin:0">${U.close}</button><button class="btn" id="scN" style="margin:0">${onDone?U.cont2:U.ok2}</button></div>`;
  document.body.append(sh,sb);let rec=null,last=0;
  const close=()=>{try{rec&&rec.stop&&rec.stop()}catch(e){}sh.remove();sb.remove();};
  sb.querySelector("#scL").onclick=()=>say(t.h);sb.querySelector("#scX").onclick=()=>{playing=false;close()};sh.onclick=()=>{playing=false;close()};
  sb.querySelector("#scN").onclick=()=>{close();onDone&&onDone(last)};
  const Mb=sb.querySelector("#scM"),$s=q=>sb.querySelector(q);
  Mb.onclick=()=>{if(Mb.classList.contains("on")){rec&&rec.stop&&rec.stop();return}
    try{speechSynthesis.cancel()}catch(e){}Mb.classList.add("on");$s("#scS").textContent=U.listening;$s("#scV").textContent="";$s("#scH").textContent="";
    rec=listen(p=>{$s("#scH").textContent=p},
      fin=>{Mb.classList.remove("on");const r=scoreSpeech(fin,t);last=r.s;const T=hanOnly(t.h),H=hanOnly(r.alt);
        $s("#scH").innerHTML=H.length?H.map(c=>`<span class="${T.includes(c)?"okc":"noc"}">${esc(c)}</span>`).join(""):esc(r.alt||"—");
        const v=r.s>=85?[U.v1,"var(--ok)"]:r.s>=60?[U.v2,"#c78a00"]:[U.v3,"var(--bad)"];
        $s("#scV").innerHTML=`<span style="color:${v[1]}">${v[0]} — ${r.s}%</span>`;$s("#scS").textContent=U.heard;},
      err=>{Mb.classList.remove("on");$s("#scS").textContent="";$s("#scV").innerHTML=`<span style="color:var(--bad);font-size:.95rem">${esc(U.err[err]||(U.errG+err))}</span>`;});};}
document.addEventListener("click",e=>{const b=e.target.closest("[data-mic]");if(b){e.stopPropagation();const [h,p,m]=b.dataset.mic.split("|");speakCheck({h,p,a:m,e:m,r:m});}});
function speakGame(l){const items=shuf([...l.w,...l.e]).slice(0,8);let i=0,total=0;
  const step=()=>{if(i>=items.length){const avg=Math.round(total/items.length);result(avg>=85?"🏆":avg>=60?"🎤":"🔁",avg>=85?U.spGood:avg>=60?U.spOk:U.spLow,[[avg+"%",U.avg]],"",()=>speakGame(l));return;}
    const t=items[i];target().innerHTML=`<div class="gbar"><div class="prog"><i style="width:${i/items.length*100}%"></i></div><span>${i+1}/${items.length}</span></div><div class="card qbox"><div class="qlab">${esc(M(t))}</div><div class="hz">${esc(t.h)}</div><div class="py">${esc(t.p)}</div></div>`;
    speakCheck(t,s=>{total+=s;i++;step()});};
  step();}

// ================= النطق والنغمات =================
const TONES=[["mā","妈"],["má","麻"],["mǎ","马"],["mà","骂"]];
const TSETS=[["妈","麻","马","骂"],["八","拔","把","爸"],["衣","疑","椅","意"],["屋","无","五","雾"]];
const TPY=[["mā","má","mǎ","mà"],["bā","bá","bǎ","bà"],["yī","yí","yǐ","yì"],["wū","wú","wǔ","wù"]];
const INIT=[["b","八"],["p","跑"],["m","妈"],["f","飞"],["d","大"],["t","他"],["n","你"],["l","老"],["g","个"],["k","看"],["h","好"],["j","家"],["q","七"],["x","写"],["zh","中"],["ch","吃"],["sh","是"],["r","人"],["z","字"],["c","菜"],["s","三"],["y","一"],["w","我"]];
function openPinyin(){show("pinyin");touchDay();setHead(U.pyHead,U.pySub);
  $("pinyin").innerHTML=`<div class="card"><h3 style="margin-top:0">${U.pyWhat}</h3><div class="gx">${U.pyWhatX}</div></div>
  <div class="card"><h3 style="margin-top:0">${U.tonesH}</h3><div class="tone">${TONES.map(([p,h],k)=>`<button data-say="${h}"><span class="hz">${h}</span><span class="py" style="font-size:1.3rem">${p}</span><div><b>${U.tones[k][0]}</b></div><small class="sub">${U.tones[k][1]}</small></button>`).join("")}</div>
  <div class="tog" style="justify-content:center;margin-top:10px">${TONES.map(([p,h],k)=>`<button ${micAttr({h,p,a:U.tones[k][0],e:U.tones[k][0],r:U.tones[k][0]})}>🎤 ${p}</button>`).join("")}</div>
  <div class="note">${U.toneMic}</div><div class="note">${U.neutral}</div></div>
  <div class="card"><h3 style="margin-top:0">${U.initH}</h3><div class="tbl">${INIT.map(([i,h])=>`<button data-say="${h}"><b class="py">${i}</b><small>${esc(U.init[i])}</small></button>`).join("")}</div><div class="note">${U.initNote}</div></div>
  <div class="card"><h3 style="margin-top:0">${U.rulesH}</h3><div class="gx">${U.rules}</div></div>
  <button class="btn" id="toneGame">${U.toneGame}</button>`;
  $("toneGame").onclick=toneGame;hotSave();}
function toneGame(){let i=0,sc=0;const N=10,qs=Array.from({length:N},()=>({s:Math.random()*4|0,t:Math.random()*4|0}));
  const step=()=>{if(i>=N){const st=sc>=9?3:sc>=7?2:sc>=5?1:0;if(st>(P.pinyin||0)){P.pinyin=st;save();}
      $("pinyin").innerHTML=`<div class="res card"><div class="big">${st===3?"🏆":st?"🎉":"🎧"}</div><h2>${sc} / ${N}</h2><div class="st" style="font-size:1.6rem">${"★".repeat(st)}${"☆".repeat(3-st)}</div><p>${st?U.tonePass:U.toneFail}</p></div>
      <button class="btn" id="tg">${U.again}</button>${st?`<button class="btn gold" id="go1">${U.go1}</button>`:""}<button class="btn alt" id="tb">${U.backPy}</button>`;
      $("tg").onclick=toneGame;$("tb").onclick=openPinyin;if($("go1"))$("go1").onclick=()=>openLesson(0);return;}
    const q=qs[i],h=TSETS[q.s][q.t];
    $("pinyin").innerHTML=`<div class="gbar"><div class="prog"><i style="width:${i/N*100}%"></i></div><span>${sc} ✅</span></div>
    <div class="card qbox"><div class="qlab">${U.toneQ}</div><button class="sp" style="width:84px;height:84px;font-size:2.2rem" data-say="${h}">🔊</button></div>
    <div class="opts">${TPY[q.s].map((p,k)=>`<button class="opt" data-k="${k}"><span class="py" style="font-size:1.6rem">${p}</span><div>${U.toneN[k]}</div></button>`).join("")}</div><div class="fb" id="fb"></div>`;
    setTimeout(()=>say(h,null,.6),300);let lock=false;
    $("pinyin").querySelectorAll(".opt").forEach(b=>b.onclick=()=>{if(lock)return;lock=true;const ok=+b.dataset.k===q.t;if(ok)sc++;
      $("pinyin").querySelectorAll(".opt")[q.t].classList.add("ok");if(!ok)b.classList.add("no");
      $("fb").innerHTML=ok?`<span style="color:var(--ok)">${U.right}</span>`:`<span style="color:var(--bad)">${U.correctIs} <span class="hz">${h}</span> ${TPY[q.s][q.t]}</span>`;
      setTimeout(()=>{i++;step()},1300);});};
  step();}

// ================= المراجعة =================
function reviewPool(){const ids=LES.filter(l=>starsOf(l.id)).map(l=>l.id);return ids.length?ALLW.filter(w=>ids.includes(w.l)):LES[0].w;}
function openReview(){show("review");touchDay();const pool=reviewPool(),n=LES.filter(l=>starsOf(l.id)).length;
  setHead(U.rvHead,U.rvSub(n,pool.length));
  const tile=(id,[i,t,s])=>`<button class="tile" id="${id}"><span>${i}</span><div><b>${t}</b><small class="sub">${s}</small></div></button>`;
  $("review").innerHTML=`<div class="gm">${tile("rq",U.rvQ)}${tile("rm",U.rvM)}${tile("rl",U.rvL)}</div>
  <div class="sec"><h2>${U.dict}</h2><span class="sub">${pool.length}</span></div><div class="card">${pool.map(w=>`<div class="w"><span class="hz">${esc(w.h)}</span><span><span class="py">${esc(w.p)}</span>${meanHTML(w)}</span>${acts(w)}</div>`).join("")}</div>`;
  $("rq").onclick=()=>quiz(pool,{count:15});$("rl").onclick=()=>quiz(pool,{listen:true,count:15});$("rm").onclick=()=>match(pool);hotSave();}

// ================= البدء =================
function hotSave(){try{window.claude?.hot?.snapshot(()=>({v:cur.view,l:cur.les,t:cur.tab}))}catch(e){}}
function start(d){const saved=Sx.get("lang",null);if(!saved){setLang("ar");openLangs();return;}setLang(saved);
  if(d&&d.v==="lesson"&&LES[d.l]){openLesson(d.l);if(d.t)openTab(d.t);}else if(d&&d.v==="pinyin")openPinyin();else if(d&&d.v==="review")openReview();else goHome();}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
