// صيغة: الكلمات "صيني|بينيين|عربي|English" — أمثلة القواعد "صيني|بينيين|عربي|English" — الحوار "المتكلم|صيني|بينيين|عربي|English"
window.COURSE = window.COURSE || [];
COURSE.push({level:1, name:"المستوى 1 · HSK 1", lessons:[
{t:"التحية والتعارف الأول", z:"你好",
w:`你|nǐ|أنت|you
好|hǎo|جيد|good
您|nín|حضرتك (احترام)|you (polite)
你们|nǐmen|أنتم|you (plural)
我|wǒ|أنا|I, me
我们|wǒmen|نحن|we
他|tā|هو|he
她|tā|هي|she
他们|tāmen|هم|they
谢谢|xièxie|شكرًا|thank you
不客气|bú kèqi|عفوًا|you're welcome
对不起|duìbuqǐ|آسف|sorry
没关系|méi guānxi|لا بأس|it doesn't matter
再见|zàijiàn|مع السلامة|goodbye`,
g:{t:"الضمائر وصيغة الجمع 们", x:"الضمائر في الصينية لا تتغير أبدًا: 我 تعني «أنا» و«ـني» معًا. لتحويل الضمير إلى جمع أضف 们 (men) بعده: 我 ← 我们، 你 ← 你们. لاحظ أن 他 (هو) و她 (هي) تُنطقان بنفس الصوت tā وتختلفان في الكتابة فقط.",
e:`我们好！|wǒmen hǎo!|مرحبًا بنا جميعًا!|Hello everyone (us)!
你们好！|nǐmen hǎo!|مرحبًا بكم!|Hello (to a group)!
您好！|nín hǎo!|مرحبًا بحضرتك!|Hello (polite)!`},
d:`A|你好！|nǐ hǎo!|مرحبًا!|Hello!
B|您好！|nín hǎo!|مرحبًا بك!|Hello!
A|对不起！|duìbuqǐ!|آسف!|Sorry!
B|没关系。|méi guānxi.|لا بأس.|It's okay.
A|谢谢你！|xièxie nǐ!|شكرًا لك!|Thank you!
B|不客气。再见！|bú kèqi. zàijiàn!|عفوًا. مع السلامة!|You're welcome. Goodbye!`},

{t:"ما اسمك؟", z:"你叫什么名字",
w:`叫|jiào|يُسمّى، يُدعى|to be called
什么|shénme|ماذا، ما|what
名字|míngzi|اسم|name
是|shì|يكون (فعل الكينونة)|to be
不|bù|لا، ليس|not
吗|ma|أداة سؤال (هل)|question particle
呢|ne|وأنت؟ (أداة سؤال مختصر)|and you? (particle)
人|rén|شخص، إنسان|person
中国|Zhōngguó|الصين|China
沙特|Shātè|السعودية|Saudi Arabia
老师|lǎoshī|معلّم|teacher
学生|xuésheng|طالب|student
同学|tóngxué|زميل دراسة|classmate
朋友|péngyou|صديق|friend`,
g:{t:"السؤال بـ 吗 والنفي بـ 不", x:"لتحويل أي جملة خبرية إلى سؤال «هل» ضع 吗 في آخرها دون تغيير ترتيب الكلمات. وللنفي ضع 不 قبل الفعل. أما 呢 فتعني «وماذا عنك؟» وتأتي بعد الاسم أو الضمير.",
e:`你是老师吗？|nǐ shì lǎoshī ma?|هل أنت معلّم؟|Are you a teacher?
我不是学生。|wǒ bú shì xuésheng.|أنا لست طالبًا.|I'm not a student.
我是沙特人，你呢？|wǒ shì Shātèrén, nǐ ne?|أنا سعودي، وأنت؟|I'm Saudi, and you?`},
d:`A|你叫什么名字？|nǐ jiào shénme míngzi?|ما اسمك؟|What's your name?
B|我叫王明。你呢？|wǒ jiào Wáng Míng. nǐ ne?|اسمي وانغ مينغ. وأنت؟|I'm Wang Ming. And you?
A|我叫奥斯曼。|wǒ jiào Àosīmàn.|اسمي عثمان.|My name is Othman.
B|你是中国人吗？|nǐ shì Zhōngguórén ma?|هل أنت صيني؟|Are you Chinese?
A|不是，我是沙特人。|bú shì, wǒ shì Shātèrén.|لا، أنا سعودي.|No, I'm Saudi.
B|你是老师吗？|nǐ shì lǎoshī ma?|هل أنت معلّم؟|Are you a teacher?
A|是，我是老师。|shì, wǒ shì lǎoshī.|نعم، أنا معلّم.|Yes, I'm a teacher.`},

{t:"الأرقام والعمر", z:"数字",
w:`零|líng|صفر|zero
一|yī|واحد|one
二|èr|اثنان|two
三|sān|ثلاثة|three
四|sì|أربعة|four
五|wǔ|خمسة|five
六|liù|ستة|six
七|qī|سبعة|seven
八|bā|ثمانية|eight
九|jiǔ|تسعة|nine
十|shí|عشرة|ten
几|jǐ|كم (لعدد صغير)|how many (small)
多少|duōshao|كم (لعدد كبير)|how many / much
岁|suì|سنة من العمر|years old
今年|jīnnián|هذا العام|this year
大|dà|كبير|big, old`,
g:{t:"بناء الأعداد والسؤال عن العمر", x:"الأعداد الكبيرة تُبنى كالحساب: 十一 = 10+1 = 11، 二十 = 2×10 = 20، 二十五 = 25. استخدم 几 للسؤال عن عدد يُتوقع أنه أقل من 10 (كعمر طفل)، و多少 لما هو أكبر. وللكبار يُسأل عن العمر بـ 你多大？",
e:`你女儿几岁？|nǐ nǚ'ér jǐ suì?|كم عمر ابنتك؟|How old is your daughter?
你今年多大？|nǐ jīnnián duō dà?|كم عمرك هذا العام؟|How old are you this year?
我今年四十五岁。|wǒ jīnnián sìshíwǔ suì.|عمري خمسة وأربعون عامًا.|I'm 45 this year.`},
d:`A|你今年多大？|nǐ jīnnián duō dà?|كم عمرك؟|How old are you?
B|我今年三十八岁。你呢？|wǒ jīnnián sānshíbā suì. nǐ ne?|عمري ٣٨ سنة. وأنت؟|I'm 38. And you?
A|我四十岁。|wǒ sìshí suì.|عمري ٤٠ سنة.|I'm 40.
B|你们学校有多少学生？|nǐmen xuéxiào yǒu duōshao xuésheng?|كم طالبًا في مدرستكم؟|How many students are at your school?
A|有三百个学生。|yǒu sānbǎi ge xuésheng.|فيها ثلاثمئة طالب.|There are 300 students.`},

{t:"العائلة", z:"我的家",
w:`家|jiā|بيت، عائلة|home, family
爸爸|bàba|أب|dad
妈妈|māma|أم|mom
儿子|érzi|ابن|son
女儿|nǚ'ér|ابنة|daughter
有|yǒu|يملك، يوجد|to have
没有|méiyǒu|لا يملك، لا يوجد|not have
个|gè|مُعدِّد عام|general measure word
口|kǒu|مُعدِّد أفراد الأسرة|measure word (family)
两|liǎng|اثنان (قبل المعدود)|two (before measure)
和|hé|و|and
都|dōu|كلّهم، جميعًا|all, both
的|de|أداة الملكية (لـ)|possessive particle
狗|gǒu|كلب|dog
猫|māo|قطة|cat`,
g:{t:"المُعدِّدات (كلمات القياس)", x:"في الصينية لا تقول «ثلاثة طلاب» مباشرة، بل «ثلاثة + مُعدِّد + طلاب»: 三个学生. أشهر مُعدِّد هو 个. ولعدد أفراد الأسرة نستخدم 口. وقبل المُعدِّد نقول 两 بدل 二 للرقم ٢. ونفي 有 يكون بـ 没有 وليس 不有.",
e:`我有两个儿子。|wǒ yǒu liǎng ge érzi.|عندي ابنان.|I have two sons.
我家有五口人。|wǒ jiā yǒu wǔ kǒu rén.|عائلتي خمسة أشخاص.|My family has five people.
我没有猫。|wǒ méiyǒu māo.|ليس عندي قطة.|I don't have a cat.`},
d:`A|你家有几口人？|nǐ jiā yǒu jǐ kǒu rén?|كم فردًا في عائلتك؟|How many people are in your family?
B|我家有六口人。|wǒ jiā yǒu liù kǒu rén.|عائلتي ستة أفراد.|There are six of us.
A|你有儿子吗？|nǐ yǒu érzi ma?|هل عندك أبناء؟|Do you have sons?
B|有，我有两个儿子和一个女儿。|yǒu, wǒ yǒu liǎng ge érzi hé yí ge nǚ'ér.|نعم، عندي ابنان وابنة.|Yes, two sons and a daughter.
A|他们都是学生吗？|tāmen dōu shì xuésheng ma?|هل كلهم طلاب؟|Are they all students?
B|是，他们都是学生。|shì, tāmen dōu shì xuésheng.|نعم، كلهم طلاب.|Yes, they're all students.`},

{t:"الوقت والتاريخ", z:"时间",
w:`今天|jīntiān|اليوم|today
明天|míngtiān|غدًا|tomorrow
昨天|zuótiān|أمس|yesterday
现在|xiànzài|الآن|now
点|diǎn|الساعة (o'clock)|o'clock
分|fēn|دقيقة|minute
年|nián|سنة|year
月|yuè|شهر|month
号|hào|يوم (في التاريخ)|day (date)
星期|xīngqī|أسبوع|week
上午|shàngwǔ|قبل الظهر|morning (a.m.)
中午|zhōngwǔ|الظهيرة|noon
下午|xiàwǔ|بعد الظهر|afternoon
时候|shíhou|وقت|time, moment`,
g:{t:"ترتيب التاريخ ومكان الزمن في الجملة", x:"التاريخ يُكتب من الأكبر إلى الأصغر: السنة ← الشهر ← اليوم ← الوقت: 2026年12月17号上午九点. والأشهر أرقام: 一月 يناير … 十二月 ديسمبر. وأيام الأسبوع: 星期一 الاثنين … 星期六 السبت، و星期天 الأحد. والزمن يأتي قبل الفعل لا بعده.",
e:`今天几月几号？|jīntiān jǐ yuè jǐ hào?|ما تاريخ اليوم؟|What's the date today?
今天十二月十七号，星期四。|jīntiān shí'èr yuè shíqī hào, xīngqīsì.|اليوم ١٧ ديسمبر، الخميس.|Today is Dec 17, Thursday.
我明天上午八点去学校。|wǒ míngtiān shàngwǔ bā diǎn qù xuéxiào.|أذهب إلى المدرسة غدًا الساعة الثامنة صباحًا.|I'll go to school tomorrow at 8 a.m.`},
d:`A|现在几点？|xiànzài jǐ diǎn?|كم الساعة الآن؟|What time is it now?
B|现在八点十分。|xiànzài bā diǎn shí fēn.|الساعة الثامنة وعشر دقائق.|It's 8:10.
A|今天星期几？|jīntiān xīngqī jǐ?|ما اليوم؟|What day is it today?
B|今天星期天。|jīntiān xīngqītiān.|اليوم الأحد.|It's Sunday.
A|你什么时候回家？|nǐ shénme shíhou huí jiā?|متى تعود إلى البيت؟|When are you going home?
B|下午三点。|xiàwǔ sān diǎn.|الساعة الثالثة عصرًا.|At 3 p.m.`},

{t:"الطعام والشراب", z:"吃饭",
w:`吃|chī|يأكل|to eat
喝|hē|يشرب|to drink
水|shuǐ|ماء|water
茶|chá|شاي|tea
米饭|mǐfàn|أرز مطبوخ|rice
菜|cài|طبق، خضار|dish, vegetable
水果|shuǐguǒ|فاكهة|fruit
苹果|píngguǒ|تفاح|apple
杯子|bēizi|كوب|cup
想|xiǎng|يريد، يفكّر|to want, to think
喜欢|xǐhuan|يحب|to like
饭店|fàndiàn|مطعم|restaurant
钱|qián|نقود|money
块|kuài|يوان (عاميًا)|yuan (spoken)
请|qǐng|من فضلك، يدعو|please, to invite`,
g:{t:"想 و喜欢 قبل الفعل", x:"想 + فعل = «يريد أن يفعل»، و喜欢 + فعل/اسم = «يحب». الصيغة: الفاعل + 想 + الفعل + المفعول. وللسؤال عن السعر: 多少钱？",
e:`我想喝茶。|wǒ xiǎng hē chá.|أريد أن أشرب شايًا.|I want to drink tea.
你喜欢吃中国菜吗？|nǐ xǐhuan chī Zhōngguó cài ma?|هل تحب الأكل الصيني؟|Do you like Chinese food?
这个苹果多少钱？|zhège píngguǒ duōshao qián?|بكم هذه التفاحة؟|How much is this apple?`},
d:`A|请坐！你想吃什么？|qǐng zuò! nǐ xiǎng chī shénme?|تفضل اجلس! ماذا تريد أن تأكل؟|Please sit! What would you like to eat?
B|我想吃米饭和鸡肉。|wǒ xiǎng chī mǐfàn hé jīròu.|أريد أرزًا ودجاجًا.|I'd like rice and chicken.
A|你想喝什么？|nǐ xiǎng hē shénme?|ماذا تريد أن تشرب؟|What would you like to drink?
B|一杯茶，谢谢。|yì bēi chá, xièxie.|كوب شاي، شكرًا.|A cup of tea, thanks.
B|多少钱？|duōshao qián?|كم الحساب؟|How much?
A|四十五块。|sìshíwǔ kuài.|خمسة وأربعون يوانًا.|45 yuan.`},

{t:"الأماكن والاتجاه", z:"你去哪儿",
w:`在|zài|في، يوجد في|at, to be in
哪儿|nǎr|أين|where
这儿|zhèr|هنا|here
那儿|nàr|هناك|there
去|qù|يذهب|to go
来|lái|يأتي|to come
回|huí|يعود|to return
学校|xuéxiào|مدرسة|school
医院|yīyuàn|مستشفى|hospital
商店|shāngdiàn|متجر|shop
火车站|huǒchēzhàn|محطة قطار|train station
北京|Běijīng|بكين|Beijing
前面|qiánmiàn|أمام|in front
后面|hòumiàn|خلف|behind
里|lǐ|داخل|inside`,
g:{t:"在 للمكان و去 للذهاب", x:"«الشيء + 在 + المكان» = الشيء موجود في المكان: 学校在那儿. و«الفاعل + 去 + المكان» = يذهب إلى. ولا تحتاج حرف جر «إلى» بعد 去. وكلمة 哪儿 تبقى في مكان الجواب نفسه.",
e:`学校在哪儿？|xuéxiào zài nǎr?|أين المدرسة؟|Where is the school?
我在家里。|wǒ zài jiā lǐ.|أنا في البيت.|I'm at home.
我们去火车站。|wǒmen qù huǒchēzhàn.|نذهب إلى محطة القطار.|We're going to the train station.`},
d:`A|你去哪儿？|nǐ qù nǎr?|إلى أين تذهب؟|Where are you going?
B|我去商店。你呢？|wǒ qù shāngdiàn. nǐ ne?|إلى المتجر. وأنت؟|To the shop. And you?
A|我回学校。|wǒ huí xuéxiào.|أعود إلى المدرسة.|I'm going back to school.
B|你们学校在哪儿？|nǐmen xuéxiào zài nǎr?|أين مدرستكم؟|Where's your school?
A|在医院后面。|zài yīyuàn hòumiàn.|خلف المستشفى.|Behind the hospital.`},

{t:"الأنشطة اليومية", z:"你在做什么",
w:`看|kàn|يشاهد، يقرأ|to look, watch
听|tīng|يسمع|to listen
说|shuō|يتكلم|to speak
读|dú|يقرأ بصوت|to read
写|xiě|يكتب|to write
做|zuò|يعمل، يفعل|to do, make
工作|gōngzuò|عمل، يعمل|work
学习|xuéxí|يدرس، يتعلّم|to study
睡觉|shuìjiào|ينام|to sleep
打电话|dǎ diànhuà|يتصل هاتفيًا|to make a call
电视|diànshì|تلفاز|TV
电影|diànyǐng|فيلم|movie
书|shū|كتاب|book
字|zì|حرف صيني|character
汉语|Hànyǔ|اللغة الصينية|Chinese language
喂|wéi|ألو|hello (phone)`,
g:{t:"在 + فعل = يفعل الآن", x:"إذا جاءت 在 قبل فعل فهي تدل على أن الفعل يحدث الآن (مثل -ing في الإنجليزية). ويمكن إضافة 呢 في آخر الجملة لتأكيد الاستمرار.",
e:`他在看电视。|tā zài kàn diànshì.|هو يشاهد التلفاز.|He's watching TV.
我在学习汉语呢。|wǒ zài xuéxí Hànyǔ ne.|أنا أدرس الصينية الآن.|I'm studying Chinese.
你在做什么？|nǐ zài zuò shénme?|ماذا تفعل الآن؟|What are you doing?`},
d:`A|喂，你在做什么呢？|wéi, nǐ zài zuò shénme ne?|ألو، ماذا تفعل؟|Hello, what are you doing?
B|我在学习汉语。|wǒ zài xuéxí Hànyǔ.|أدرس الصينية.|I'm studying Chinese.
A|你会写汉字吗？|nǐ huì xiě Hànzì ma?|هل تستطيع كتابة الحروف الصينية؟|Can you write Chinese characters?
B|会一点儿。|huì yìdiǎnr.|قليلًا.|A little.
A|你明天去看电影吗？|nǐ míngtiān qù kàn diànyǐng ma?|هل ستذهب لمشاهدة فيلم غدًا؟|Going to see a movie tomorrow?
B|不去，我明天工作。|bú qù, wǒ míngtiān gōngzuò.|لا، أعمل غدًا.|No, I work tomorrow.`},

{t:"الطقس والصفات", z:"天气",
w:`天气|tiānqì|طقس|weather
冷|lěng|بارد|cold
热|rè|حار|hot
下雨|xià yǔ|تمطر|to rain
很|hěn|جدًا|very
太|tài|أكثر من اللازم|too
小|xiǎo|صغير|small
多|duō|كثير|many, much
少|shǎo|قليل|few, little
漂亮|piàoliang|جميل|pretty
高兴|gāoxìng|سعيد، مسرور|happy
怎么样|zěnmeyàng|كيف (الحال)|how about
会|huì|سوف، يستطيع|will, can
认识|rènshi|يعرف (شخصًا)|to know (someone)`,
g:{t:"الصفة دون 是", x:"في الصينية لا نستخدم 是 مع الصفات. نقول: 今天很冷 (اليوم بارد) وليس 今天是冷. وكلمة 很 هنا غالبًا لا تعني «جدًا» حرفيًا بل تربط الجملة. و太…了 تعني «زيادة عن اللزوم».",
e:`北京的冬天很冷。|Běijīng de dōngtiān hěn lěng.|الشتاء في بكين بارد.|Winter in Beijing is cold.
今天太热了！|jīntiān tài rè le!|اليوم حار جدًا!|It's too hot today!
认识你很高兴。|rènshi nǐ hěn gāoxìng.|سعدت بمعرفتك.|Nice to meet you.`},
d:`A|明天天气怎么样？|míngtiān tiānqì zěnmeyàng?|كيف سيكون الطقس غدًا؟|How's the weather tomorrow?
B|明天会下雨。|míngtiān huì xià yǔ.|ستمطر غدًا.|It will rain tomorrow.
A|冷吗？|lěng ma?|هل الجو بارد؟|Is it cold?
B|很冷，零下五度。|hěn lěng, líng xià wǔ dù.|بارد جدًا، خمس تحت الصفر.|Very cold, minus five.
A|太冷了！我不喜欢冷天气。|tài lěng le! wǒ bù xǐhuan lěng tiānqì.|بارد جدًا! لا أحب الطقس البارد.|Too cold! I don't like cold weather.`},

{t:"التسوّق والمواصلات", z:"买东西",
w:`买|mǎi|يشتري|to buy
东西|dōngxi|أشياء، غرض|thing
衣服|yīfu|ملابس|clothes
这|zhè|هذا|this
那|nà|ذلك|that
些|xiē|بعض (للجمع)|some (plural)
本|běn|مُعدِّد الكتب|measure (books)
坐|zuò|يجلس، يركب|to sit, to ride
出租车|chūzūchē|سيارة أجرة|taxi
飞机|fēijī|طائرة|airplane
开|kāi|يقود، يفتح|to drive, open
能|néng|يستطيع|can, able
了|le|أداة الإتمام والماضي|completed action
一点儿|yìdiǎnr|قليلًا|a little`,
g:{t:"了 للحدث المكتمل", x:"ضع 了 بعد الفعل أو في آخر الجملة لتدل على أن الحدث وقع واكتمل. وللنفي في الماضي نستخدم 没 (بدون 了): 我没买. ووسيلة المواصلات تأتي بصيغة: 坐 + الوسيلة + 去 + المكان.",
e:`我买了一本书。|wǒ mǎi le yì běn shū.|اشتريت كتابًا.|I bought a book.
他坐飞机去北京了。|tā zuò fēijī qù Běijīng le.|ذهب إلى بكين بالطائرة.|He flew to Beijing.
我没买衣服。|wǒ méi mǎi yīfu.|لم أشترِ ملابس.|I didn't buy clothes.`},
d:`A|你昨天去哪儿了？|nǐ zuótiān qù nǎr le?|أين ذهبت أمس؟|Where did you go yesterday?
B|我去商店买东西了。|wǒ qù shāngdiàn mǎi dōngxi le.|ذهبت إلى المتجر للتسوق.|I went shopping.
A|你买了什么？|nǐ mǎi le shénme?|ماذا اشتريت؟|What did you buy?
B|我买了一些衣服。|wǒ mǎi le yìxiē yīfu.|اشتريت بعض الملابس.|I bought some clothes.
A|你怎么去的？|nǐ zěnme qù de?|كيف ذهبت؟|How did you get there?
B|我坐出租车去的。|wǒ zuò chūzūchē qù de.|ذهبت بسيارة أجرة.|I went by taxi.`}
]});
