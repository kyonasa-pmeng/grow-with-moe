window.__ModuleLoader__.load({
  id: '@local/wordfall',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useMemo, useRef, useState } = React;

    const NS = 'wordfall';

    const EN = {
      'app.title': 'WordFall',
      'app.subtitle': 'Chinese & English prompts · type the English word',
      'app.launcher': 'WordFall',
      'menu.kicker': 'A1 → B2 · 168 words',
      'menu.tagline': 'Sentences fall. Words are your umbrella.',
      'menu.desc': 'Warm up with A1, then practise high-frequency KET, PET and FCE words. Pick Chinese: read a complete Chinese sentence and type the English for the highlighted word. Pick Cloze: fill the missing English word.',
      'menu.level': 'Choose a level',
      'menu.lang': 'Sentence language',
      'menu.lang.zh': 'Chinese',
      'menu.lang.en': 'Cloze',
      'menu.lang.both': 'Both',
      'menu.adaptive': 'Adaptive difficulty',
      'menu.adaptive.on': 'On — the pace follows your accuracy',
      'menu.adaptive.off': 'Off — keep the fixed pace of this level',
      'menu.start': 'Start game',
      'menu.best': 'Best',
      'menu.tip': 'Typing matches automatically · Enter also submits · Esc pauses',
      'level.starter': 'Warm-up',
      'level.starter.desc': '18 everyday words · slow',
      'level.ket': 'KET',
      'level.ket.desc': 'A2 Key · 50 words · medium',
      'level.pet': 'PET',
      'level.pet.desc': 'B1 Preliminary · 50 words · fast',
      'level.fce': 'FCE',
      'level.fce.desc': 'B2 First · 50 words · very fast',
      'hud.score': 'Score',
      'hud.combo': 'Combo',
      'hud.lives': 'Lives',
      'hud.pace': 'Pace',
      'hud.fixed': 'Fixed',
      'input.placeholder': 'Type the English word…',
      'input.hint.zh': 'Type the English for the highlighted Chinese word',
      'input.hint.en': 'Fill the missing word in the English sentence',
      'input.hint.both': 'Use the Chinese, then fill the English blank',
      'input.matching': '{n} card(s) match this prefix — keep typing',
      'input.nomatch': 'No falling word starts with those letters — check the spelling',
      'input.wrong': 'No card matched — check the spelling',
      'input.clear': 'Clear input',
      'card.letters': '{n} letters',
      'card.pattern': '{n} letters · first “{letter}”',
      'card.hint': 'Starts with “{letter}”',
      'play.clear': 'on screen',
      'pause.title': 'Paused',
      'pause.resume': 'Resume',
      'pause.restart': 'Restart',
      'pause.quit': 'Back to menu',
      'over.title': 'Game over',
      'over.score': 'Score',
      'over.best': 'Best',
      'over.correct': 'Correct',
      'over.missed': 'Missed',
      'over.accuracy': 'Accuracy',
      'over.combo': 'Best combo',
      'over.again': 'Play again',
      'over.menu': 'Back to menu',
      'over.newbest': 'New best!',
      'toast.miss': 'Missed {answer} · {gloss}',
      'common.close': 'Close',
      'common.sound_on': 'Mute sound',
      'common.sound_off': 'Enable sound',
      'common.pause': 'Pause',
    };

    const ZH = {
      'app.title': '单词雨',
      'app.subtitle': '中英双语提示 · 打出英文单词',
      'app.launcher': '单词雨',
      'menu.kicker': 'A1 → B2 · 168 个单词',
      'menu.tagline': '句子在坠落，单词是唯一的伞。',
      'menu.desc': '从 A1 热身到 KET / PET / FCE 高频词。选「中文翻译」读完整中文句子并翻译高亮词；选「英文填空」补全英文句子。答对就能击落卡片。',
      'menu.level': '选择等级',
      'menu.lang': '句子显示',
      'menu.lang.zh': '中文翻译',
      'menu.lang.en': '英文填空',
      'menu.lang.both': '双语',
      'menu.adaptive': '动态难度',
      'menu.adaptive.on': '开启 — 节奏随你的准确率变化',
      'menu.adaptive.off': '关闭 — 保持当前等级的固定节奏',
      'menu.start': '开始游戏',
      'menu.best': '最高分',
      'menu.tip': '输入自动匹配 · Enter 也可提交 · Esc 暂停',
      'level.starter': 'A1 热身',
      'level.starter.desc': '18 个基础词 · 慢速',
      'level.ket': 'KET',
      'level.ket.desc': 'A2 Key · 50 词 · 中速',
      'level.pet': 'PET',
      'level.pet.desc': 'B1 Preliminary · 50 词 · 快速',
      'level.fce': 'FCE',
      'level.fce.desc': 'B2 First · 50 词 · 极速',
      'hud.score': '得分',
      'hud.combo': '连击',
      'hud.lives': '生命',
      'hud.pace': '动态难度',
      'hud.fixed': '固定',
      'input.placeholder': '输入英文单词…',
      'input.hint.zh': '把高亮的中文词翻译成英文',
      'input.hint.en': '补全英文句子里缺少的单词',
      'input.hint.both': '参考中文，补全英文填空',
      'input.matching': '前缀匹配 {n} 张 · 继续输入',
      'input.nomatch': '没有以这些字母开头的单词 · 检查拼写',
      'input.wrong': '没有命中卡片 · 检查拼写',
      'input.clear': '清空输入',
      'card.letters': '{n} 个字母',
      'card.pattern': '{n} 个字母 · 首字母 {letter}',
      'card.hint': '首字母 “{letter}”',
      'play.clear': '张卡片在场上',
      'pause.title': '已暂停',
      'pause.resume': '继续',
      'pause.restart': '重新开始',
      'pause.quit': '返回菜单',
      'over.title': '游戏结束',
      'over.score': '本局得分',
      'over.best': '最高分',
      'over.correct': '答对',
      'over.missed': '漏掉',
      'over.accuracy': '准确率',
      'over.combo': '最高连击',
      'over.again': '再来一局',
      'over.menu': '回到菜单',
      'over.newbest': '新纪录！',
      'toast.miss': '漏掉了 {answer} · {gloss}',
      'common.close': '关闭',
      'common.sound_on': '静音',
      'common.sound_off': '开启声音',
      'common.pause': '暂停',
    };

    const LEVELS = [
      { id: 'starter', cefr: 'A1', nameKey: 'level.starter', descKey: 'level.starter.desc', tier: 0, fall: 27, interval: 5.2, color: '#34d399' },
      { id: 'explorer', cefr: 'A2', nameKey: 'level.ket', descKey: 'level.ket.desc', tier: 1, fall: 24, interval: 4.6, color: '#60a5fa' },
      { id: 'challenger', cefr: 'B1', nameKey: 'level.pet', descKey: 'level.pet.desc', tier: 2, fall: 21, interval: 3.8, color: '#fbbf24' },
      { id: 'master', cefr: 'B2', nameKey: 'level.fce', descKey: 'level.fce.desc', tier: 3, fall: 18, interval: 3.2, color: '#f472b6' },
    ];

                const WORDS = [
      { answer: 'apple', zh: '我每天早上吃一个苹果。', en: 'I eat an ___ every morning.', gloss: '苹果', cue: '苹果', tier: 0 },
      { answer: 'water', zh: '请给我一杯水。', en: 'Please give me a glass of ___.', gloss: '水', cue: '水', tier: 0 },
      { answer: 'book', zh: '我在图书馆借了一本书。', en: 'I borrowed a ___ from the library.', gloss: '书', cue: '书', tier: 0 },
      { answer: 'chair', zh: '请坐在椅子上。', en: 'Please sit on the ___.', gloss: '椅子', cue: '椅子', tier: 0 },
      { answer: 'window', zh: '请打开窗户，房间太热了。', en: 'Open the ___, please. The room is too hot.', gloss: '窗户', cue: '窗户', tier: 0 },
      { answer: 'teacher', zh: '我们的老师今天生病了。', en: 'Our ___ is sick today.', gloss: '老师', cue: '老师', tier: 0 },
      { answer: 'friend', zh: '她是我最好的朋友。', en: 'She is my best ___.', gloss: '朋友', cue: '朋友', tier: 0 },
      { answer: 'family', zh: '我的家庭住在北京。', en: 'My ___ lives in Beijing.', gloss: '家庭', cue: '家庭', tier: 0 },
      { answer: 'music', zh: '我睡觉前喜欢听音乐。', en: 'I like listening to ___ before bed.', gloss: '音乐', cue: '音乐', tier: 0 },
      { answer: 'morning', zh: '我每天早晨七点起床。', en: 'I get up at seven in the ___.', gloss: '早晨', cue: '早晨', tier: 0 },
      { answer: 'school', zh: '孩子们走路去学校。', en: 'The children walk to ___.', gloss: '学校', cue: '学校', tier: 0 },
      { answer: 'color', zh: '你最喜欢什么颜色？', en: 'What is your favorite ___?', gloss: '颜色', cue: '颜色', tier: 0 },
      { answer: 'garden', zh: '奶奶在花园里种花。', en: 'Grandma grows flowers in the ___.', gloss: '花园', cue: '花园', tier: 0 },
      { answer: 'doctor', zh: '你最好去看医生。', en: 'You should see a ___.', gloss: '医生', cue: '医生', tier: 0 },
      { answer: 'letter', zh: '我收到了一封信。', en: 'I received a ___.', gloss: '信', cue: '信', tier: 0 },
      { answer: 'table', zh: '晚饭在桌子上。', en: 'Dinner is on the ___.', gloss: '桌子', cue: '桌子', tier: 0 },
      { answer: 'summer', zh: '我们夏天去海边。', en: 'We go to the beach in ___.', gloss: '夏天', cue: '夏天', tier: 0 },
      { answer: 'bread', zh: '我早餐吃了面包和鸡蛋。', en: 'I had ___ and eggs for breakfast.', gloss: '面包', cue: '面包', tier: 0 },
      { answer: 'airport', zh: '我们提前两小时到达机场。', en: 'We arrived at the ___ two hours early.', gloss: '机场', cue: '机场', tier: 1 },
      { answer: 'beach', zh: '孩子们在海滩上堆沙堡。', en: 'The children built sandcastles on the ___.', gloss: '海滩', cue: '海滩', tier: 1 },
      { answer: 'bicycle', zh: '我骑自行车去上学。', en: 'I ride my ___ to school.', gloss: '自行车', cue: '自行车', tier: 1 },
      { answer: 'birthday', zh: '我的生日就在明天。', en: 'My ___ is tomorrow.', gloss: '生日', cue: '生日', tier: 1 },
      { answer: 'breakfast', zh: '我通常七点吃早餐。', en: 'I usually have ___ at seven.', gloss: '早餐', cue: '早餐', tier: 1 },
      { answer: 'bridge', zh: '这座桥横跨河流。', en: 'This ___ crosses the river.', gloss: '桥', cue: '桥', tier: 1 },
      { answer: 'camera', zh: '我用新相机拍了很多照片。', en: 'I took many photos with my new ___.', gloss: '相机', cue: '相机', tier: 1 },
      { answer: 'camping', zh: '我们暑假去露营。', en: 'We go ___ in the summer holiday.', gloss: '露营', cue: '露营', tier: 1 },
      { answer: 'castle', zh: '这座古老的城堡在山顶上。', en: 'The old ___ is on top of the hill.', gloss: '城堡', cue: '城堡', tier: 1 },
      { answer: 'cinema', zh: '我们今晚去电影院看电影。', en: 'We are going to the ___ tonight.', gloss: '电影院', cue: '电影院', tier: 1 },
      { answer: 'cousin', zh: '我的表亲和我同岁。', en: 'My ___ is the same age as me.', gloss: '表亲', cue: '表亲', tier: 1 },
      { answer: 'dentist', zh: '我明天要去看牙医。', en: 'I am going to see the ___ tomorrow.', gloss: '牙医', cue: '牙医', tier: 1 },
      { answer: 'dictionary', zh: '遇到生词时查字典。', en: 'Look it up in the ___ when you see a new word.', gloss: '字典', cue: '字典', tier: 1 },
      { answer: 'dinner', zh: '我们七点吃晚餐。', en: 'We have ___ at seven.', gloss: '晚餐', cue: '晚餐', tier: 1 },
      { answer: 'dream', zh: '我昨晚做了一个奇怪的梦。', en: 'I had a strange ___ last night.', gloss: '梦', cue: '梦', tier: 1 },
      { answer: 'email', zh: '我昨天收到你的电子邮件了。', en: 'I received your ___ yesterday.', gloss: '电子邮件', cue: '电子邮件', tier: 1 },
      { answer: 'exam', zh: '明天有一场数学考试。', en: 'There is a maths ___ tomorrow.', gloss: '考试', cue: '考试', tier: 1 },
      { answer: 'famous', zh: '这家店以面条而著名。', en: 'This shop is ___ for its noodles.', gloss: '著名的', cue: '著名', tier: 1 },
      { answer: 'festival', zh: '这个镇每年夏天举办音乐节。', en: 'This town holds a music ___ every summer.', gloss: '节日', cue: '音乐节', tier: 1 },
      { answer: 'forest', zh: '我们在森林里散步。', en: 'We walked through the ___.', gloss: '森林', cue: '森林', tier: 1 },
      { answer: 'guitar', zh: '他每天晚上弹吉他。', en: 'He plays the ___ every evening.', gloss: '吉他', cue: '吉他', tier: 1 },
      { answer: 'holiday', zh: '我们下个月有一个长假。', en: 'We have a long ___ next month.', gloss: '假期', cue: '长假', tier: 1 },
      { answer: 'hospital', zh: '她在一家医院工作。', en: 'She works in a ___.', gloss: '医院', cue: '医院', tier: 1 },
      { answer: 'hotel', zh: '我们住在一家海边旅馆。', en: 'We stayed in a ___ by the sea.', gloss: '旅馆', cue: '旅馆', tier: 1 },
      { answer: 'hungry', zh: '我很饿，想吃点东西。', en: 'I am ___, so I want something to eat.', gloss: '饿', cue: '饿', tier: 1 },
      { answer: 'island', zh: '这座小岛上只有一户人家。', en: 'There is only one family on this small ___.', gloss: '岛', cue: '岛', tier: 1 },
      { answer: 'jacket', zh: '天冷了，穿上你的夹克。', en: 'It is cold; put on your ___.', gloss: '夹克', cue: '夹克', tier: 1 },
      { answer: 'journey', zh: '这趟火车旅程要三个小时。', en: 'The train ___ takes three hours.', gloss: '旅程', cue: '旅程', tier: 1 },
      { answer: 'kitchen', zh: '妈妈在厨房里做晚饭。', en: 'Mum is cooking dinner in the ___.', gloss: '厨房', cue: '厨房', tier: 1 },
      { answer: 'library', zh: '我周末去图书馆借书。', en: 'I go to the ___ to borrow books at weekends.', gloss: '图书馆', cue: '图书馆', tier: 1 },
      { answer: 'market', zh: '我们早上去市场买菜。', en: 'We buy vegetables at the ___ in the morning.', gloss: '市场', cue: '市场', tier: 1 },
      { answer: 'museum', zh: '这个博物馆收藏了很多老照片。', en: 'This ___ has many old photos.', gloss: '博物馆', cue: '博物馆', tier: 1 },
      { answer: 'picnic', zh: '天气好的时候我们去野餐。', en: 'We go for a ___ when the weather is nice.', gloss: '野餐', cue: '野餐', tier: 1 },
      { answer: 'pizza', zh: '我们点了一份大披萨。', en: 'We ordered a large ___.', gloss: '披萨', cue: '披萨', tier: 1 },
      { answer: 'restaurant', zh: '这家餐厅的鱼很好吃。', en: 'The fish at this ___ is delicious.', gloss: '餐厅', cue: '餐厅', tier: 1 },
      { answer: 'sandwich', zh: '我午餐吃了一个三明治。', en: 'I had a ___ for lunch.', gloss: '三明治', cue: '三明治', tier: 1 },
      { answer: 'shopping', zh: '我周六通常去购物。', en: 'I usually go ___ on Saturdays.', gloss: '购物', cue: '购物', tier: 1 },
      { answer: 'postcard', zh: '我给朋友寄了一张明信片。', en: 'I sent my friend a ___.', gloss: '明信片', cue: '明信片', tier: 1 },
      { answer: 'station', zh: '火车站在那条街的尽头。', en: 'The train ___ is at the end of that street.', gloss: '车站', cue: '车站', tier: 1 },
      { answer: 'ticket', zh: '我买了两张电影票。', en: 'I bought two cinema ___.', gloss: '票', cue: '票', tier: 1 },
      { answer: 'borrow', zh: '我可以借用你的笔吗？', en: 'May I ___ your pen?', gloss: '借用', cue: '借用', tier: 2 },
      { answer: 'arrive', zh: '火车会准时到达。', en: 'The train will ___ on time.', gloss: '到达', cue: '到达', tier: 2 },
      { answer: 'invite', zh: '我想邀请你来参加聚会。', en: 'I want to ___ you to the party.', gloss: '邀请', cue: '邀请', tier: 2 },
      { answer: 'improve', zh: '练习会提高你的发音。', en: 'Practice will ___ your pronunciation.', gloss: '提高', cue: '提高', tier: 2 },
      { answer: 'decide', zh: '我们需要决定下一步做什么。', en: 'We need to ___ what to do next.', gloss: '决定', cue: '决定', tier: 2 },
      { answer: 'explain', zh: '你能解释这个规则吗？', en: 'Can you ___ this rule?', gloss: '解释', cue: '解释', tier: 2 },
      { answer: 'protect', zh: '我们应该保护环境。', en: 'We should ___ the environment.', gloss: '保护', cue: '保护', tier: 2 },
      { answer: 'prepare', zh: '她需要准备晚饭。', en: 'She needs to ___ dinner.', gloss: '准备', cue: '准备', tier: 2 },
      { answer: 'discover', zh: '科学家希望发现一种新药。', en: 'Scientists hope to ___ a new drug.', gloss: '发现', cue: '发现', tier: 2 },
      { answer: 'celebrate', zh: '我们每年都庆祝她的生日。', en: 'We ___ her birthday every year.', gloss: '庆祝', cue: '庆祝', tier: 2 },
      { answer: 'compare', zh: '别拿我和我哥哥比较。', en: 'Do not ___ me with my brother.', gloss: '比较', cue: '比较', tier: 2 },
      { answer: 'repair', zh: '他帮我修理了自行车。', en: 'He helped me ___ my bike.', gloss: '修理', cue: '修理', tier: 2 },
      { answer: 'suggest', zh: '我建议早点出发。', en: 'I ___ leaving early.', gloss: '建议', cue: '建议', tier: 2 },
      { answer: 'remember', zh: '你还记得我的名字吗？', en: 'Do you still ___ my name?', gloss: '记得', cue: '记得', tier: 2 },
      { answer: 'promise', zh: '我承诺明天会回来。', en: 'I ___ to come back tomorrow.', gloss: '承诺', cue: '承诺', tier: 2 },
      { answer: 'imagine', zh: '试着想象你正站在海边。', en: 'Try to ___ you are standing by the sea.', gloss: '想象', cue: '想象', tier: 2 },
      { answer: 'continue', zh: '请继续读下一段。', en: 'Please ___ reading the next paragraph.', gloss: '继续', cue: '继续', tier: 2 },
      { answer: 'receive', zh: '你昨天收到我的邮件了吗？', en: 'Did you ___ my email yesterday?', gloss: '收到', cue: '收到', tier: 2 },
      { answer: 'advice', zh: '他给了我一些有用的建议。', en: 'He gave me some useful ___.', gloss: '建议', cue: '建议', tier: 2 },
      { answer: 'afford', zh: '我负担得起这趟旅行。', en: 'I can ___ this trip.', gloss: '负担得起', cue: '负担得起', tier: 2 },
      { answer: 'argue', zh: '他们经常为小事争论。', en: 'They often ___ about small things.', gloss: '争论', cue: '争论', tier: 2 },
      { answer: 'arrange', zh: '我来安排明天的会议。', en: 'I will ___ tomorrow’s meeting.', gloss: '安排', cue: '安排', tier: 2 },
      { answer: 'attract', zh: '这部电影可能会吸引很多观众。', en: 'This film may ___ a large audience.', gloss: '吸引', cue: '吸引', tier: 2 },
      { answer: 'average', zh: '这儿的平均气温是20度。', en: 'The ___ temperature here is 20 degrees.', gloss: '平均的', cue: '平均', tier: 2 },
      { answer: 'choice', zh: '你有两个选择。', en: 'You have two ___.', gloss: '选择', cue: '选择', tier: 2 },
      { answer: 'communicate', zh: '我们通过邮件交流。', en: 'We ___ by email.', gloss: '交流', cue: '交流', tier: 2 },
      { answer: 'competition', zh: '她赢得了一场比赛。', en: 'She won a ___.', gloss: '比赛', cue: '比赛', tier: 2 },
      { answer: 'complain', zh: '顾客经常抱怨服务。', en: 'Customers often ___ about the service.', gloss: '抱怨', cue: '抱怨', tier: 2 },
      { answer: 'confident', zh: '她对自己的答案很自信。', en: 'She is very ___ about her answer.', gloss: '自信的', cue: '自信', tier: 2 },
      { answer: 'convenient', zh: '这个时间对你方便吗？', en: 'Is this time ___ for you?', gloss: '方便的', cue: '方便', tier: 2 },
      { answer: 'culture', zh: '我对中国文化很感兴趣。', en: 'I am interested in Chinese ___.', gloss: '文化', cue: '文化', tier: 2 },
      { answer: 'customer', zh: '那位顾客想退货。', en: 'That ___ wants a refund.', gloss: '顾客', cue: '顾客', tier: 2 },
      { answer: 'decision', zh: '这是一个艰难的决定。', en: 'This is a difficult ___.', gloss: '决定', cue: '决定', tier: 2 },
      { answer: 'develop', zh: '这家公司计划开发新软件。', en: 'This company plans to ___ new software.', gloss: '开发', cue: '开发', tier: 2 },
      { answer: 'environment', zh: '我们应该保护环境。', en: 'We should protect the ___.', gloss: '环境', cue: '环境', tier: 2 },
      { answer: 'experience', zh: '这次旅行是一次难忘的经历。', en: 'This trip was an unforgettable ___.', gloss: '经历', cue: '经历', tier: 2 },
      { answer: 'manage', zh: '她会设法完成工作。', en: 'She will ___ to finish the work.', gloss: '设法', cue: '设法', tier: 2 },
      { answer: 'opportunity', zh: '这是一个很好的机会。', en: 'This is a great ___.', gloss: '机会', cue: '机会', tier: 2 },
      { answer: 'organise', zh: '他们打算组织一场音乐会。', en: 'They plan to ___ a concert.', gloss: '组织', cue: '组织', tier: 2 },
      { answer: 'recommend', zh: '我推荐这家餐厅。', en: 'I ___ this restaurant.', gloss: '推荐', cue: '推荐', tier: 2 },
      { answer: 'achieve', zh: '她希望最终实现自己的目标。', en: 'She hopes to finally ___ her goal.', gloss: '实现', cue: '实现', tier: 3 },
      { answer: 'assume', zh: '别假定每个人都同意你。', en: 'Do not ___ everyone agrees with you.', gloss: '假定', cue: '假定', tier: 3 },
      { answer: 'contribute', zh: '每个人都应该贡献自己的想法。', en: 'Everyone should ___ their own ideas.', gloss: '贡献', cue: '贡献', tier: 3 },
      { answer: 'emphasize', zh: '老师试图强调练习的重要性。', en: 'The teacher tried to ___ the importance of practice.', gloss: '强调', cue: '强调', tier: 3 },
      { answer: 'maintain', zh: '他很难维持工作和生活的平衡。', en: 'He finds it hard to ___ a work-life balance.', gloss: '维持', cue: '维持', tier: 3 },
      { answer: 'persuade', zh: '我无法说服他改变主意。', en: 'I cannot ___ him to change his mind.', gloss: '说服', cue: '说服', tier: 3 },
      { answer: 'reduce', zh: '我们需要减少塑料的使用。', en: 'We need to ___ our use of plastic.', gloss: '减少', cue: '减少', tier: 3 },
      { answer: 'reflect', zh: '这次经历让我反思自己的选择。', en: 'The experience made me ___ on my choices.', gloss: '反思', cue: '反思', tier: 3 },
      { answer: 'reveal', zh: '调查可能会揭示令人震惊的事实。', en: 'The investigation may ___ a shocking fact.', gloss: '揭示', cue: '揭示', tier: 3 },
      { answer: 'adapt', zh: '动物必须适应环境的变化。', en: 'Animals must ___ to changes in their environment.', gloss: '适应', cue: '适应', tier: 3 },
      { answer: 'abandon', zh: '他们不得不放弃那辆车。', en: 'They had to ___ the car.', gloss: '放弃', cue: '放弃', tier: 3 },
      { answer: 'assess', zh: '老师会评估我们的进步。', en: 'The teacher will ___ our progress.', gloss: '评估', cue: '评估', tier: 3 },
      { answer: 'establish', zh: '他们想在镇上建立一所学校。', en: 'They want to ___ a school in the town.', gloss: '建立', cue: '建立', tier: 3 },
      { answer: 'identify', zh: '你能识别出这个问题吗？', en: 'Can you ___ the problem?', gloss: '识别', cue: '识别', tier: 3 },
      { answer: 'justify', zh: '没有什么能使这种暴力合理化。', en: 'Nothing can ___ this violence.', gloss: '合理化', cue: '合理化', tier: 3 },
      { answer: 'negotiate', zh: '双方需要谈判一份新合同。', en: 'The two sides need to ___ a new contract.', gloss: '谈判', cue: '谈判', tier: 3 },
      { answer: 'preserve', zh: '我们必须把这座老建筑保存下来。', en: 'We must ___ this old building.', gloss: '保存', cue: '保存', tier: 3 },
      { answer: 'tolerate', zh: '我不能容忍这种无礼行为。', en: 'I cannot ___ such rude behavior.', gloss: '容忍', cue: '容忍', tier: 3 },
      { answer: 'alternative', zh: '如果没有牛奶，可以用豆奶作为替代方案。', en: 'If there is no milk, you can use soy milk as an ___.', gloss: '替代方案', cue: '替代方案', tier: 3 },
      { answer: 'analyse', zh: '我们需要分析这些数据。', en: 'We need to ___ this data.', gloss: '分析', cue: '分析', tier: 3 },
      { answer: 'approach', zh: '他们采用了一种新的方法。', en: 'They adopted a new ___.', gloss: '方法', cue: '方法', tier: 3 },
      { answer: 'appreciate', zh: '我非常感谢你的帮助。', en: 'I really ___ your help.', gloss: '感激', cue: '感谢', tier: 3 },
      { answer: 'attempt', zh: '他第一次尝试就成功了。', en: 'His first ___ was successful.', gloss: '尝试', cue: '尝试', tier: 3 },
      { answer: 'avoid', zh: '你应该避免吃太多糖。', en: 'You should ___ eating too much sugar.', gloss: '避免', cue: '避免', tier: 3 },
      { answer: 'benefit', zh: '运动对健康有很多好处。', en: 'Exercise has many ___ for health.', gloss: '好处', cue: '好处', tier: 3 },
      { answer: 'challenge', zh: '这份工作是一个很大的挑战。', en: 'This job is a big ___.', gloss: '挑战', cue: '挑战', tier: 3 },
      { answer: 'complex', zh: '这个问题非常复杂。', en: 'This problem is very ___.', gloss: '复杂的', cue: '复杂', tier: 3 },
      { answer: 'consequence', zh: '他必须承担行为的后果。', en: 'He must accept the ___ of his actions.', gloss: '后果', cue: '后果', tier: 3 },
      { answer: 'convincing', zh: '她的解释很有说服力。', en: 'Her explanation was very ___.', gloss: '有说服力的', cue: '有说服力', tier: 3 },
      { answer: 'critical', zh: '时间在这项任务中非常关键。', en: 'Time is ___ in this task.', gloss: '关键的', cue: '关键', tier: 3 },
      { answer: 'decline', zh: '预计销量会下降。', en: 'Sales are expected to ___.', gloss: '下降', cue: '下降', tier: 3 },
      { answer: 'define', zh: '你能定义这个术语吗？', en: 'Can you ___ this term?', gloss: '定义', cue: '定义', tier: 3 },
      { answer: 'demonstrate', zh: '这个实验可以证明这一理论。', en: 'This experiment can ___ the theory.', gloss: '证明', cue: '证明', tier: 3 },
      { answer: 'determine', zh: '我们需要确定问题的原因。', en: 'We need to ___ the cause of the problem.', gloss: '确定', cue: '确定', tier: 3 },
      { answer: 'effective', zh: '这种药非常有效。', en: 'This medicine is very ___.', gloss: '有效的', cue: '有效', tier: 3 },
      { answer: 'efficient', zh: '新系统更高效。', en: 'The new system is more ___.', gloss: '高效的', cue: '高效', tier: 3 },
      { answer: 'encounter', zh: '我们可能会在路上遇到一些困难。', en: 'We may ___ some difficulties on the way.', gloss: '遇到', cue: '遇到', tier: 3 },
      { answer: 'essential', zh: '睡眠对健康是必要的。', en: 'Sleep is ___ for health.', gloss: '必要的', cue: '必要', tier: 3 },
      { answer: 'evaluate', zh: '老师会评估我们的报告。', en: 'The teacher will ___ our reports.', gloss: '评估', cue: '评估', tier: 3 },
      { answer: 'evidence', zh: '目前没有证据支持这个说法。', en: 'There is no ___ for this claim.', gloss: '证据', cue: '证据', tier: 3 },
      { answer: 'hobby', zh: '我的爱好是摄影。', en: 'My ___ is photography.', gloss: '爱好', cue: '爱好', tier: 1 },
      { answer: 'lesson', zh: '这门课程很有趣。', en: 'This ___ is very interesting.', gloss: '课程', cue: '课程', tier: 1 },
      { answer: 'present', zh: '她送给我一份生日礼物。', en: 'She gave me a birthday ___.', gloss: '礼物', cue: '礼物', tier: 1 },
      { answer: 'problem', zh: '这是一个很难的问题。', en: 'This is a difficult ___.', gloss: '问题', cue: '问题', tier: 1 },
      { answer: 'project', zh: '我们小组正在做一个科学项目。', en: 'Our group is working on a science ___.', gloss: '项目', cue: '项目', tier: 1 },
      { answer: 'reason', zh: '你能告诉我迟到的原因吗？', en: 'Can you tell me the ___ for being late?', gloss: '原因', cue: '原因', tier: 1 },
      { answer: 'season', zh: '秋天是我最喜欢的季节。', en: 'Autumn is my favourite ___.', gloss: '季节', cue: '季节', tier: 1 },
      { answer: 'subject', zh: '你最喜欢的科目是什么？', en: 'What is your favourite ___?', gloss: '科目', cue: '科目', tier: 1 },
      { answer: 'weather', zh: '今天的天气很好。', en: 'The ___ is nice today.', gloss: '天气', cue: '天气', tier: 1 },
      { answer: 'travel', zh: '我喜欢坐火车旅行。', en: 'I like to ___ by train.', gloss: '旅行', cue: '旅行', tier: 1 },
      { answer: 'advantage', zh: '住在城市的一个优势是交通方便。', en: 'One ___ of living in the city is good transport.', gloss: '优势', cue: '优势', tier: 2 },
      { answer: 'comfortable', zh: '这把椅子很舒服。', en: 'This chair is very ___.', gloss: '舒适的', cue: '舒服', tier: 2 },
      { answer: 'education', zh: '她接受过良好的教育。', en: 'She has had a good ___.', gloss: '教育', cue: '教育', tier: 2 },
      { answer: 'furniture', zh: '我们买了一些新家具。', en: 'We bought some new ___.', gloss: '家具', cue: '家具', tier: 2 },
      { answer: 'health', zh: '多吃蔬菜对健康有好处。', en: 'Eating more vegetables is good for your ___.', gloss: '健康', cue: '健康', tier: 2 },
      { answer: 'information', zh: '我需要更多关于这个课程的信息。', en: 'I need more ___ about this course.', gloss: '信息', cue: '信息', tier: 2 },
      { answer: 'knowledge', zh: '阅读可以增长知识。', en: 'Reading can increase your ___.', gloss: '知识', cue: '知识', tier: 2 },
      { answer: 'opinion', zh: '你对这部电影有什么看法？', en: 'What is your ___ of the film?', gloss: '看法', cue: '看法', tier: 2 },
      { answer: 'traffic', zh: '早上的交通很拥挤。', en: 'The ___ is very heavy in the morning.', gloss: '交通', cue: '交通', tier: 2 },
      { answer: 'volunteer', zh: '她周末在动物收容所做志愿者。', en: 'She works as a ___ at the animal shelter at weekends.', gloss: '志愿者', cue: '志愿者', tier: 2 },
      { answer: 'attitude', zh: '她对学习的态度很积极。', en: 'She has a positive ___ towards learning.', gloss: '态度', cue: '态度', tier: 3 },
      { answer: 'capable', zh: '她有能力独立完成这项工作。', en: 'She is ___ of finishing the work alone.', gloss: '有能力的', cue: '有能力', tier: 3 },
      { answer: 'commitment', zh: '学习一门语言需要长期投入。', en: 'Learning a language requires long-term ___.', gloss: '投入', cue: '投入', tier: 3 },
      { answer: 'conclusion', zh: '我们得出了相同的结论。', en: 'We reached the same ___.', gloss: '结论', cue: '结论', tier: 3 },
      { answer: 'conflict', zh: '他们试图避免冲突。', en: 'They tried to avoid ___.', gloss: '冲突', cue: '冲突', tier: 3 },
      { answer: 'debate', zh: '学生们就这个问题展开了辩论。', en: 'The students had a ___ about the issue.', gloss: '辩论', cue: '辩论', tier: 3 },
      { answer: 'flexible', zh: '我们的时间安排很灵活。', en: 'Our schedule is very ___.', gloss: '灵活的', cue: '灵活', tier: 3 },
      { answer: 'generate', zh: '太阳能可以产生电力。', en: 'Solar power can ___ electricity.', gloss: '产生', cue: '产生', tier: 3 },
      { answer: 'impact', zh: '这项政策产生了很大的影响。', en: 'The policy had a big ___.', gloss: '影响', cue: '影响', tier: 3 },
      { answer: 'significant', zh: '这是一个重大的发现。', en: 'This is a ___ discovery.', gloss: '重大的', cue: '重大', tier: 3 },
    ];
    const LANGS = ['zh', 'en', 'both'];

    function clamp(value, min, max) {
      return Math.min(max, Math.max(min, value));
    }

    function normalize(value) {
      return String(value == null ? '' : value).trim().toLowerCase();
    }

    function format(text, vars) {
      return String(text == null ? '' : text).replace(/\{(\w+)\}/g, (match, key) => {
        return vars && vars[key] != null ? String(vars[key]) : match;
      });
    }

    function formatScore(value) {
      return String(Math.max(0, Math.round(value || 0))).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    function levelById(id) {
      return LEVELS.find((level) => level.id === id) || LEVELS[0];
    }

    function randomOf(list) {
      return list[Math.floor(Math.random() * list.length)];
    }

    function safeRead(key, fallback) {
      try {
        const raw = window.localStorage.getItem(key);
        if (!raw) return fallback;
        return JSON.parse(raw);
      } catch (error) {
        return fallback;
      }
    }

    function safeWrite(key, value) {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        /* storage is optional */
      }
    }

    function loadSettings() {
      const saved = safeRead('wordfall.settings.v2', {}) || {};
      return {
        level: LEVELS.some((level) => level.id === saved.level) ? saved.level : 'starter',
        lang: LANGS.indexOf(saved.lang) >= 0 ? saved.lang : 'zh',
        adaptive: saved.adaptive !== false,
        sound: saved.sound !== false,
      };
    }

    function loadBest() {
      const saved = safeRead('wordfall.best.v1', {});
      return saved && typeof saved === 'object' ? saved : {};
    }

    function loadRecent() {
      const saved = safeRead('wordfall.recent.v2', []);
      return Array.isArray(saved) ? saved.filter((word) => typeof word === 'string').slice(0, 18) : [];
    }

    function saveRecent(recent) {
      safeWrite('wordfall.recent.v2', recent.slice(0, 18));
    }

    function saveBest(best) {
      safeWrite('wordfall.best.v1', best);
    }

    function makeTranslator(props) {
      const raw = props && typeof props.t === 'function' ? props.t : null;
      return (key, vars) => {
        let value;
        if (raw) {
          try {
            value = raw(key);
          } catch (error) {
            value = undefined;
          }
        }
        if (!value || value === key) value = ZH[key] || EN[key] || key;
        return format(value, vars);
      };
    }

    function createOpenStore() {
      let open = false;
      const listeners = new Set();
      return {
        get() {
          return open;
        },
        set(next) {
          if (open === next) return;
          open = next;
          listeners.forEach((listener) => listener());
        },
        subscribe(listener) {
          listeners.add(listener);
          return () => {
            listeners.delete(listener);
          };
        },
      };
    }

    const openStore = createOpenStore();

    function useOpen() {
      const [open, setOpen] = useState(openStore.get());
      useEffect(() => openStore.subscribe(() => setOpen(openStore.get())), []);
      return open;
    }

    function cardMetrics(width) {
      const lanes = Math.max(1, Math.floor(width / 290));
      const laneW = width / lanes;
      const cardW = Math.max(148, Math.min(280, laneW - 14));
      return { lanes, laneW, cardW };
    }

    function laneCenter(lane, width, offset) {
      const { lanes, laneW, cardW } = cardMetrics(width);
      const safeLane = clamp(lane, 0, lanes - 1);
      const left = clamp(safeLane * laneW + (laneW - cardW) / 2 + (offset || 0), 6, Math.max(6, width - cardW - 6));
      return { left, center: left + cardW / 2, cardW };
    }

    let audioContext = null;

    function playTone(kind, enabled) {
      if (!enabled) return;
      try {
        const AudioCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtor) return;
        if (!audioContext) audioContext = new AudioCtor();
        const ctx = audioContext;
        if (ctx.state === 'suspended') ctx.resume();
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        if (kind === 'good') {
          osc.type = 'sine';
          osc.frequency.setValueAtTime(640, now);
          osc.frequency.exponentialRampToValueAtTime(1080, now + 0.1);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.06, now + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);
          osc.start(now);
          osc.stop(now + 0.22);
        } else {
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(190, now);
          osc.frequency.exponentialRampToValueAtTime(110, now + 0.16);
          gain.gain.setValueAtTime(0.0001, now);
          gain.gain.exponentialRampToValueAtTime(0.07, now + 0.015);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
          osc.start(now);
          osc.stop(now + 0.3);
        }
      } catch (error) {
        /* sound is optional */
      }
    }

    function RainIcon(props) {
      const size = props && props.size ? props.size : 18;
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('path', {
          d: 'M7 15.5a4 4 0 0 1-.2-8 5.2 5.2 0 0 1 10.05 1.1A3.3 3.3 0 0 1 17 15.5',
          stroke: 'currentColor',
          strokeWidth: 1.6,
          strokeLinecap: 'round',
        }),
        h('path', {
          d: 'M8 18.2 7.2 21M12 18.2 11.2 21M16 18.2 15.2 21',
          stroke: 'currentColor',
          strokeWidth: 1.6,
          strokeLinecap: 'round',
        })
      );
    }

    function CloseIcon() {
      return h(
        'svg',
        { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'm4 4 8 8M12 4l-8 8', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' })
      );
    }

    function PauseIcon() {
      return h(
        'svg',
        { width: 15, height: 15, viewBox: '0 0 16 16', fill: 'currentColor', 'aria-hidden': true },
        h('rect', { x: 4, y: 3, width: 2.6, height: 10, rx: 1 }),
        h('rect', { x: 9.4, y: 3, width: 2.6, height: 10, rx: 1 })
      );
    }

    function SoundIcon(props) {
      const muted = !props.on;
      return h(
        'svg',
        { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', {
          d: 'M3 6.2h2.2L8 3.7v8.6L5.2 9.8H3z',
          stroke: 'currentColor',
          strokeWidth: 1.35,
          strokeLinejoin: 'round',
        }),
        muted
          ? h('path', { d: 'm10.4 6.2 3 3.6M13.4 6.2l-3 3.6', stroke: 'currentColor', strokeWidth: 1.35, strokeLinecap: 'round' })
          : h('path', {
              d: 'M10.5 5.6a3.4 3.4 0 0 1 0 4.8M12.2 4a5.6 5.6 0 0 1 0 8',
              stroke: 'currentColor',
              strokeWidth: 1.35,
              strokeLinecap: 'round',
            })
      );
    }

    const LAUNCHER_CSS = `
      .wf-launch {
        display: inline-flex; align-items: center; justify-content: center; gap: 7px;
        height: 32px; padding: 0 9px; border-radius: 8px; border: 1px solid transparent;
        background: transparent; color: var(--dsw-alias-label-secondary);
        font: inherit; font-size: 12.5px; line-height: 1; cursor: pointer;
        white-space: nowrap; transition: background .14s ease, color .14s ease;
      }
      .wf-launch:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .wf-launch:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .wf-launch svg { flex: none; }
      .wf-launch-label { overflow: hidden; text-overflow: ellipsis; }
    `;

    function Launcher(props) {
      const t = makeTranslator(props);
      const wide = props && props.wide !== false;
      const label = t('app.launcher');
      return h(
        React.Fragment,
        null,
        h('style', null, LAUNCHER_CSS),
        h(
          'button',
          {
            type: 'button',
            className: 'wf-launch',
            title: t('app.subtitle'),
            'aria-label': label,
            onClick: () => openStore.set(true),
          },
          h(RainIcon, { size: 18 }),
          wide ? h('span', { className: 'wf-launch-label' }, label) : null
        )
      );
    }

    const GAME_CSS = `
      .wf-root {
        position: fixed; inset: 0; display: flex; align-items: center; justify-content: center;
        padding: 18px; pointer-events: auto; z-index: 40;
        background: color-mix(in srgb, var(--dsw-alias-bg-base) 58%, transparent);
        backdrop-filter: blur(9px);
        animation: wf-fade .16s ease-out;
        color: var(--dsw-alias-label-primary);
      }
      .wf-panel {
        position: relative; display: flex; flex-direction: column; overflow: hidden;
        width: min(960px, 100%); height: min(740px, 100%);
        background: var(--dsw-alias-bg-overlay);
        border: 1px solid var(--dsw-alias-border-l2);
        border-radius: 24px;
        box-shadow: 0 40px 100px -30px rgba(0, 0, 0, .55), 0 2px 0 color-mix(in srgb, #fff 7%, transparent) inset;
        animation: wf-rise .24s cubic-bezier(.2, .8, .2, 1);
      }
      .wf-head {
        display: flex; align-items: center; gap: 11px; flex: none;
        height: 58px; padding: 0 16px 0 18px;
        border-bottom: 1px solid var(--dsw-alias-border-l1);
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 62%, transparent);
      }
      .wf-brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
      .wf-logo {
        display: grid; place-items: center; width: 34px; height: 34px; flex: none;
        border-radius: 10px; color: #fff;
        background: linear-gradient(135deg, var(--dsw-alias-brand-primary), color-mix(in srgb, var(--dsw-alias-brand-primary) 45%, #8b5cf6));
        box-shadow: 0 8px 18px -10px var(--dsw-alias-brand-primary);
      }
      .wf-titles { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
      .wf-titles strong { font-size: 14.5px; line-height: 1.1; letter-spacing: .01em; }
      .wf-titles span {
        font-size: 9.5px; line-height: 1; letter-spacing: .18em; text-transform: uppercase;
        color: var(--dsw-alias-label-secondary);
      }
      .wf-head-right { display: flex; align-items: center; gap: 4px; margin-left: auto; }
      .wf-icon-btn {
        display: grid; place-items: center; width: 30px; height: 30px; padding: 0;
        border: 1px solid transparent; border-radius: 8px; background: transparent;
        color: var(--dsw-alias-label-secondary); cursor: pointer;
      }
      .wf-icon-btn:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .wf-icon-btn:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .wf-hud {
        display: flex; align-items: center; gap: 18px; flex: none; flex-wrap: wrap;
        padding: 9px 18px; border-bottom: 1px solid var(--dsw-alias-border-l1);
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 42%, transparent);
      }
      .wf-stat { display: flex; align-items: baseline; gap: 6px; min-width: 0; }
      .wf-stat span {
        font-size: 9.5px; letter-spacing: .09em; text-transform: uppercase;
        color: var(--dsw-alias-label-secondary);
      }
      .wf-stat b { font-size: 14.5px; font-variant-numeric: tabular-nums; line-height: 1; }
      .wf-hearts { display: flex; gap: 2px; font-size: 14px; line-height: 1; letter-spacing: 0; }
      .wf-heart { color: var(--dsw-alias-border-l2); }
      .wf-heart.on { color: var(--dsw-alias-state-error-primary); }
      .wf-pace { display: flex; align-items: center; gap: 7px; margin-left: auto; }
      .wf-pace-meter { display: flex; align-items: flex-end; gap: 2px; height: 12px; }
      .wf-pace-meter i {
        display: block; width: 3px; height: 100%; border-radius: 2px;
        background: var(--dsw-alias-bg-layer-2);
      }
      .wf-pace-meter i:nth-child(2) { height: 80%; }
      .wf-pace-meter i:nth-child(3) { height: 88%; }
      .wf-pace-meter i:nth-child(4) { height: 96%; }
      .wf-pace-meter i.on { background: linear-gradient(180deg, var(--dsw-alias-brand-primary), var(--dsw-alias-state-warn-primary)); }
      .wf-pace b { font-size: 11px; font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-secondary); }
      .wf-hud-level {
        display: inline-flex; align-items: center; gap: 6px;
        padding: 2px 8px 2px 3px; border-radius: 999px;
        background: var(--dsw-alias-bg-layer-2); border: 1px solid var(--dsw-alias-border-l1);
        font-size: 10px; color: var(--dsw-alias-label-secondary);
      }
      .wf-hud-level b {
        display: grid; place-items: center; padding: 2px 5px; border-radius: 999px;
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent);
        color: var(--dsw-alias-brand-primary); font-size: 9px; letter-spacing: .04em;
      }
      .wf-body { display: flex; flex-direction: column; flex: 1; min-height: 0; }
      .wf-menu {
        flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column;
        gap: 20px; padding: 26px 28px 22px;
      }
      .wf-hero { display: flex; flex-direction: column; gap: 2px; }
      .wf-kicker {
        font-size: 10px; font-weight: 700; letter-spacing: .2em;
        color: var(--dsw-alias-brand-primary);
      }
      .wf-hero h1 {
        margin: 4px 0 0; font-size: clamp(30px, 4.4vw, 44px); line-height: 1.04;
        letter-spacing: -.025em; font-weight: 720;
      }
      .wf-tagline { margin: 7px 0 0; font-size: 15px; font-weight: 550; }
      .wf-desc {
        margin: 7px 0 0; max-width: 66ch; font-size: 12.5px; line-height: 1.65;
        color: var(--dsw-alias-label-secondary);
      }
      .wf-menu-grid {
        display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(240px, .9fr);
        gap: 22px; align-items: start;
      }
      .wf-levels, .wf-options { min-width: 0; }
      .wf-section-label {
        margin: 0 0 8px; font-size: 10px; letter-spacing: .1em; text-transform: uppercase;
        color: var(--dsw-alias-label-secondary); font-weight: 600;
      }
      .wf-level-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
      .wf-level {
        position: relative; display: flex; align-items: flex-start; gap: 9px; min-width: 0;
        padding: 11px 11px 12px; border-radius: 13px; border: 1px solid var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
        font: inherit; text-align: left; cursor: pointer;
        transition: border-color .14s ease, background .14s ease, transform .14s ease;
      }
      .wf-level:hover { border-color: var(--dsw-alias-border-l2); transform: translateY(-1px); }
      .wf-level.selected {
        border-color: var(--wf-accent);
        background: color-mix(in srgb, var(--wf-accent) 9%, var(--dsw-alias-bg-layer-1));
        box-shadow: 0 0 0 1px var(--wf-accent), 0 10px 24px -18px var(--wf-accent);
      }
      .wf-level:focus-visible { outline: 2px solid var(--wf-accent, var(--dsw-alias-brand-primary)); outline-offset: 1px; }
      .wf-level-cefr {
        flex: none; padding: 2px 5px; border-radius: 5px; font-size: 9px; font-weight: 750;
        letter-spacing: .04em; color: var(--wf-accent);
        background: color-mix(in srgb, var(--wf-accent) 14%, transparent);
      }
      .wf-level-body { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
      .wf-level-body strong { font-size: 12.5px; line-height: 1.25; }
      .wf-level-body span { font-size: 10.5px; line-height: 1.35; color: var(--dsw-alias-label-secondary); }
      .wf-level-speed { display: flex; align-items: flex-end; gap: 2px; height: 13px; margin-left: auto; flex: none; }
      .wf-level-speed i {
        width: 3px; border-radius: 2px; background: var(--dsw-alias-bg-layer-2);
      }
      .wf-level-speed i.on { background: var(--wf-accent); }
      .wf-level-speed i:nth-child(1) { height: 5px; }
      .wf-level-speed i:nth-child(2) { height: 9px; }
      .wf-level-speed i:nth-child(3) { height: 13px; }
      .wf-options {
        display: flex; flex-direction: column; gap: 13px; padding: 14px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 16px;
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 72%, transparent);
      }
      .wf-seg {
        display: grid; grid-template-columns: repeat(3, 1fr); gap: 3px; padding: 3px;
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px;
        background: var(--dsw-alias-bg-base);
      }
      .wf-seg button {
        border: 0; border-radius: 7px; padding: 7px 3px; background: transparent;
        color: var(--dsw-alias-label-secondary); font: inherit; font-size: 11.5px; cursor: pointer;
        white-space: nowrap;
      }
      .wf-seg button:hover { color: var(--dsw-alias-label-primary); }
      .wf-seg button.on {
        background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary);
        font-weight: 650; box-shadow: 0 1px 2px rgba(0, 0, 0, .14);
      }
      .wf-seg button:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .wf-switch-row {
        display: flex; align-items: center; gap: 10px; width: 100%; padding: 9px 10px;
        border: 1px dashed var(--dsw-alias-border-l2); border-radius: 11px;
        background: transparent; color: var(--dsw-alias-label-primary); font: inherit;
        text-align: left; cursor: pointer;
      }
      .wf-switch-row:hover { background: var(--dsw-alias-bg-layer-2); }
      .wf-switch-row:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .wf-switch-text { display: flex; flex-direction: column; gap: 2px; flex: 1; min-width: 0; }
      .wf-switch-text strong { font-size: 11.5px; line-height: 1.2; }
      .wf-switch-text small { font-size: 10px; line-height: 1.35; color: var(--dsw-alias-label-secondary); }
      .wf-switch {
        position: relative; width: 34px; height: 20px; flex: none; border-radius: 999px;
        background: var(--dsw-alias-bg-layer-2); border: 1px solid var(--dsw-alias-border-l2);
        transition: background .15s ease, border-color .15s ease;
      }
      .wf-switch.on { background: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); }
      .wf-knob {
        position: absolute; top: 2px; left: 2px; width: 14px; height: 14px; border-radius: 50%;
        background: #fff; box-shadow: 0 1px 2px rgba(0, 0, 0, .28); transition: left .15s ease;
      }
      .wf-switch.on .wf-knob { left: 16px; }
      .wf-best-card {
        display: flex; align-items: baseline; gap: 7px; padding: 9px 11px;
        border-radius: 11px; border: 1px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 24%, transparent);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, transparent);
      }
      .wf-best-card span {
        font-size: 9.5px; letter-spacing: .09em; text-transform: uppercase;
        color: var(--dsw-alias-label-secondary);
      }
      .wf-best-card b { font-size: 20px; line-height: 1; font-variant-numeric: tabular-nums; }
      .wf-best-card small { margin-left: auto; font-size: 10px; color: var(--dsw-alias-label-secondary); }
      .wf-menu-foot { display: flex; align-items: center; gap: 14px; flex-wrap: wrap; margin-top: auto; }
      .wf-tip { font-size: 10.5px; line-height: 1.5; color: var(--dsw-alias-label-secondary); }
      .wf-primary {
        display: inline-flex; align-items: center; justify-content: center; gap: 8px;
        border: 0; border-radius: 11px; padding: 11px 20px;
        background: linear-gradient(135deg, var(--dsw-alias-brand-primary), color-mix(in srgb, var(--dsw-alias-brand-primary) 58%, #8b5cf6));
        color: #fff; font: inherit; font-size: 13.5px; font-weight: 650; cursor: pointer;
        box-shadow: 0 12px 26px -14px var(--dsw-alias-brand-primary);
      }
      .wf-primary:hover { filter: brightness(1.07); }
      .wf-primary:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 2px; }
      .wf-primary svg { opacity: .85; }
      .wf-ghost {
        border: 1px solid var(--dsw-alias-border-l1); border-radius: 10px; padding: 8px 13px;
        background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary);
        font: inherit; font-size: 12px; cursor: pointer;
      }
      .wf-ghost:hover { background: var(--dsw-alias-bg-layer-2); }
      .wf-ghost:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .wf-play { position: relative; display: flex; flex-direction: column; flex: 1; min-height: 0; }
      .wf-field {
        position: relative; flex: 1; min-height: 220px; overflow: hidden; isolation: isolate;
        background:
          radial-gradient(120% 90% at 50% -25%, color-mix(in srgb, var(--dsw-alias-brand-primary) 15%, transparent), transparent 62%),
          var(--dsw-alias-bg-base);
      }
      .wf-grid {
        position: absolute; inset: 0; pointer-events: none; opacity: .5;
        background-image:
          linear-gradient(color-mix(in srgb, var(--dsw-alias-label-secondary) 8%, transparent) 1px, transparent 1px),
          linear-gradient(90deg, color-mix(in srgb, var(--dsw-alias-label-secondary) 8%, transparent) 1px, transparent 1px);
        background-size: 46px 46px;
        mask-image: linear-gradient(180deg, transparent, #000 20%, #000 76%, transparent);
        -webkit-mask-image: linear-gradient(180deg, transparent, #000 20%, #000 76%, transparent);
      }
      .wf-ground {
        position: absolute; left: 0; right: 0; bottom: 0; height: 66px; pointer-events: none;
        background: linear-gradient(0deg, color-mix(in srgb, var(--dsw-alias-state-error-primary) 13%, transparent), transparent);
        border-bottom: 2px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 42%, transparent);
      }
      .wf-card {
        position: absolute; z-index: 2; box-sizing: border-box;
        padding: 9px 12px 12px; border-radius: 14px;
        background: var(--dsw-alias-bg-layer-1);
        border: 1px solid var(--dsw-alias-border-l1);
        color: var(--dsw-alias-label-primary);
        box-shadow: 0 12px 28px -18px rgba(0, 0, 0, .55), 0 1px 0 color-mix(in srgb, #fff 6%, transparent) inset;
        user-select: none; will-change: top;
      }
      .wf-card.warn { border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 62%, var(--dsw-alias-border-l1)); }
      .wf-card.danger {
        border-color: var(--dsw-alias-state-error-primary);
        box-shadow: 0 0 0 1px var(--dsw-alias-state-error-primary), 0 16px 34px -16px color-mix(in srgb, var(--dsw-alias-state-error-primary) 60%, transparent);
        animation: wf-pulse 1s ease-in-out infinite;
      }
      .wf-card.wf-card-match {
        border-color: var(--dsw-alias-brand-primary);
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-brand-primary) 32%, transparent), 0 12px 28px -16px var(--dsw-alias-brand-primary);
      }
      .wf-card-head {
        display: flex; align-items: center; justify-content: space-between; gap: 8px;
        margin-bottom: 5px; font-size: 9px; letter-spacing: .07em; text-transform: uppercase;
        color: var(--dsw-alias-label-secondary);
      }
      .wf-card-head b {
        font-weight: 750; color: var(--dsw-alias-brand-primary); letter-spacing: .05em;
      }
      .wf-line { margin: 0; font-size: 13.5px; line-height: 1.5; overflow-wrap: anywhere; }
      .wf-line + .wf-line {
        margin-top: 5px; font-size: 12px; line-height: 1.45;
        color: var(--dsw-alias-label-secondary);
      }
      .wf-line.wf-context {
        margin-top: 6px; padding-left: 7px;
        border-left: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 38%, transparent);
        font-size: 11.5px;
      }
      .wf-blank {
        display: inline-block; min-width: 2.2em; height: 1.02em; margin: 0 3px;
        border-radius: 4px; vertical-align: -.14em;
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 13%, transparent);
        border-bottom: 2px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 62%, transparent);
      }
      .wf-cue {
        margin: 0 2px; padding: 0 4px; border-radius: 5px;
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 19%, transparent);
        color: var(--dsw-alias-label-primary);
        box-shadow: inset 0 -2px 0 color-mix(in srgb, var(--dsw-alias-brand-primary) 58%, transparent);
        font-weight: 650;
      }
      .wf-card-hint {
        display: inline-block; margin-top: 6px; padding: 1px 6px; border-radius: 999px;
        font-size: 9.5px; color: var(--dsw-alias-brand-primary);
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
      }
      .wf-card-bar {
        position: absolute; left: 12px; bottom: 6px; height: 2px; border-radius: 2px;
        background: color-mix(in srgb, var(--dsw-alias-brand-primary) 55%, transparent);
        transition: width .12s linear;
      }
      .wf-card.warn .wf-card-bar { background: var(--dsw-alias-state-warn-primary); }
      .wf-card.danger .wf-card-bar { background: var(--dsw-alias-state-error-primary); }
      .wf-toast {
        position: absolute; top: 12px; left: 50%; z-index: 8; transform: translateX(-50%);
        padding: 6px 13px; border-radius: 999px; font-size: 11.5px; white-space: nowrap;
        background: var(--dsw-alias-bg-layer-1);
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-error-primary) 48%, var(--dsw-alias-border-l1));
        box-shadow: 0 10px 24px -16px rgba(0, 0, 0, .55);
        animation: wf-toast-in .18s ease-out;
      }
      .wf-floater {
        position: absolute; z-index: 9; pointer-events: none; text-align: center;
        padding: 3px 9px; border-radius: 999px; font-size: 13px; font-weight: 750;
        color: var(--dsw-alias-state-success-primary);
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 88%, transparent);
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-success-primary) 40%, transparent);
        box-shadow: 0 8px 20px -14px rgba(0, 0, 0, .6);
      }
      .wf-floater small { display: block; font-size: 9px; font-weight: 600; color: var(--dsw-alias-label-secondary); }
      .wf-composer {
        flex: none; padding: 11px 14px 12px; border-top: 1px solid var(--dsw-alias-border-l1);
        background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 55%, transparent);
      }
      .wf-input-wrap {
        display: flex; align-items: center; gap: 8px; height: 46px; padding: 0 11px;
        border: 1px solid var(--dsw-alias-border-l2); border-radius: 12px;
        background: var(--dsw-alias-bg-base);
        transition: border-color .14s ease, box-shadow .14s ease;
      }
      .wf-input-wrap:focus-within {
        border-color: var(--dsw-alias-brand-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent);
      }
      .wf-input-wrap.bad {
        border-color: var(--dsw-alias-state-error-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-error-primary) 14%, transparent);
        animation: wf-shake .3s ease;
      }
      .wf-input-wrap.bad:focus-within {
        border-color: var(--dsw-alias-state-error-primary);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-error-primary) 16%, transparent);
      }
      .wf-caret { color: var(--dsw-alias-brand-primary); font-size: 17px; line-height: 1; flex: none; }
      .wf-clear {
        display: grid; place-items: center; flex: none; width: 20px; height: 20px; padding: 0;
        border: 0; border-radius: 50%; background: var(--dsw-alias-bg-layer-2);
        color: var(--dsw-alias-label-secondary); font-size: 14px; line-height: 1; cursor: pointer;
      }
      .wf-clear:hover { color: var(--dsw-alias-label-primary); }
      .wf-clear:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .wf-input {
        flex: 1; min-width: 0; height: 100%; padding: 0; border: 0; outline: 0;
        background: transparent; color: var(--dsw-alias-label-primary);
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 17px; letter-spacing: .04em; caret-color: var(--dsw-alias-brand-primary);
      }
      .wf-input::placeholder { color: var(--dsw-alias-label-secondary); opacity: .72; font-family: inherit; letter-spacing: 0; }
      .wf-enter {
        flex: none; padding: 1px 5px; border: 1px solid var(--dsw-alias-border-l1); border-radius: 5px;
        font-size: 9px; color: var(--dsw-alias-label-secondary);
      }
      .wf-under {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        min-height: 15px; padding: 5px 2px 0; font-size: 10.5px;
        color: var(--dsw-alias-label-secondary);
      }
      .wf-under .wf-count { white-space: nowrap; }
      .wf-under-msg { display: flex; align-items: center; gap: 5px; min-width: 0; }
      .wf-under-msg.error { color: var(--dsw-alias-state-error-primary); font-weight: 620; }
      .wf-under-msg b {
        display: grid; place-items: center; flex: none; width: 12px; height: 12px;
        border-radius: 50%; background: var(--dsw-alias-state-error-primary);
        color: var(--dsw-alias-bg-base); font-size: 9px; line-height: 1;
      }
      .wf-field-overlay {
        position: absolute; inset: 0; z-index: 20; display: grid; place-items: center; padding: 18px;
        background: color-mix(in srgb, var(--dsw-alias-bg-base) 72%, transparent);
        backdrop-filter: blur(3px);
        animation: wf-fade .14s ease-out;
      }
      .wf-pause-card {
        display: flex; flex-direction: column; gap: 11px; width: min(360px, 100%);
        padding: 22px; text-align: center; border-radius: 18px;
        background: var(--dsw-alias-bg-overlay); border: 1px solid var(--dsw-alias-border-l2);
        box-shadow: 0 30px 70px -30px rgba(0, 0, 0, .6);
      }
      .wf-pause-card h2 { margin: 0; font-size: 22px; letter-spacing: -.01em; }
      .wf-pause-stats { display: flex; justify-content: center; gap: 20px; font-size: 10px; color: var(--dsw-alias-label-secondary); }
      .wf-pause-stats b { display: block; margin-top: 2px; font-size: 19px; color: var(--dsw-alias-label-primary); font-variant-numeric: tabular-nums; }
      .wf-row { display: flex; justify-content: center; gap: 8px; flex-wrap: wrap; }
      .wf-over {
        flex: 1; min-height: 0; overflow: auto; display: flex; flex-direction: column;
        align-items: center; justify-content: center; gap: 4px; padding: 26px; text-align: center;
      }
      .wf-over-badge {
        font-size: 10px; font-weight: 750; letter-spacing: .18em; text-transform: uppercase;
        color: var(--dsw-alias-brand-primary);
      }
      .wf-newbest {
        margin-top: 4px; padding: 2px 9px; border-radius: 999px;
        font-size: 9.5px; font-weight: 700; letter-spacing: .06em;
        color: var(--dsw-alias-state-success-primary);
        background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, transparent);
        border: 1px solid color-mix(in srgb, var(--dsw-alias-state-success-primary) 32%, transparent);
      }
      .wf-over-score {
        font-size: clamp(52px, 9vw, 78px); line-height: 1; font-weight: 750;
        letter-spacing: -.045em; font-variant-numeric: tabular-nums;
      }
      .wf-over-best { margin: 1px 0 14px; font-size: 11px; color: var(--dsw-alias-label-secondary); }
      .wf-stats {
        display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 7px;
        width: min(540px, 100%); margin-bottom: 16px;
      }
      .wf-stat-cell {
        padding: 9px 6px; border-radius: 11px; border: 1px solid var(--dsw-alias-border-l1);
        background: var(--dsw-alias-bg-layer-1);
      }
      .wf-stat-cell b { display: block; font-size: 17px; line-height: 1.2; font-variant-numeric: tabular-nums; }
      .wf-stat-cell span {
        display: block; margin-top: 2px; font-size: 9px; letter-spacing: .07em;
        text-transform: uppercase; color: var(--dsw-alias-label-secondary);
      }
      .wf-actions { display: flex; justify-content: center; gap: 9px; flex-wrap: wrap; }
      @keyframes wf-fade { from { opacity: 0; } to { opacity: 1; } }
      @keyframes wf-rise { from { opacity: 0; transform: translateY(14px) scale(.985); } to { opacity: 1; transform: none; } }
      @keyframes wf-pulse {
        0%, 100% { box-shadow: 0 0 0 1px var(--dsw-alias-state-error-primary), 0 16px 34px -16px color-mix(in srgb, var(--dsw-alias-state-error-primary) 60%, transparent); }
        50% { box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-error-primary) 24%, transparent), 0 18px 40px -14px color-mix(in srgb, var(--dsw-alias-state-error-primary) 70%, transparent); }
      }
      @keyframes wf-toast-in { from { opacity: 0; transform: translate(-50%, -6px); } to { opacity: 1; transform: translate(-50%, 0); } }
      @keyframes wf-shake {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-5px); }
        40% { transform: translateX(4px); }
        60% { transform: translateX(-3px); }
        80% { transform: translateX(2px); }
      }
      @media (max-width: 720px) {
        .wf-menu-grid { grid-template-columns: 1fr; gap: 16px; }
        .wf-options { flex-direction: row; flex-wrap: wrap; align-items: center; }
        .wf-options > * { flex: 1 1 160px; }
        .wf-options .wf-section-label { flex-basis: 100%; margin-bottom: 0; }
        .wf-best-card { flex: 1 1 100%; }
      }
      @media (max-width: 640px) {
        .wf-root { padding: 6px; }
        .wf-panel { width: 100%; height: 100%; border-radius: 16px; }
        .wf-head { height: 50px; padding: 0 9px 0 12px; }
        .wf-logo { width: 30px; height: 30px; border-radius: 9px; }
        .wf-titles span { display: none; }
        .wf-titles strong { font-size: 13.5px; }
        .wf-hud { gap: 10px; padding: 7px 12px; }
        .wf-stat { gap: 4px; }
        .wf-stat b { font-size: 13px; }
        .wf-pace { display: none; }
        .wf-hud-level { font-size: 9px; }
        .wf-menu { padding: 17px 13px 15px; gap: 14px; }
        .wf-hero h1 { font-size: 30px; }
        .wf-tagline { font-size: 13px; }
        .wf-desc { font-size: 11.5px; }
        .wf-level { padding: 8px; gap: 6px; }
        .wf-level-body strong { font-size: 11.5px; }
        .wf-level-body span { font-size: 9.5px; }
        .wf-level-cefr { font-size: 8px; padding: 1px 4px; }
        .wf-level-speed { display: none; }
        .wf-options { padding: 11px; gap: 10px; }
        .wf-menu-foot { gap: 9px; }
        .wf-primary { width: 100%; }
        .wf-tip { width: 100%; text-align: center; }
        .wf-composer { padding: 8px 9px 9px; }
        .wf-input-wrap { height: 43px; }
        .wf-input { font-size: 16px; }
        .wf-line { font-size: 12.5px; }
        .wf-line + .wf-line { font-size: 11px; }
        .wf-over { padding: 16px 11px; }
        .wf-stats { grid-template-columns: repeat(2, 1fr); }
      }
      @media (max-height: 640px) {
        .wf-menu { padding-top: 13px; gap: 12px; }
        .wf-hero h1 { font-size: 28px; }
        .wf-desc { display: none; }
      }
      @media (prefers-reduced-motion: reduce) {
        .wf-root, .wf-panel, .wf-pause-card, .wf-toast, .wf-card.danger, .wf-input-wrap.bad { animation: none !important; }
        .wf-level, .wf-prefix, .wf-primary { transition: none !important; }
      }
    `;

    function Sentence(props) {
      const text = String(props.text || '');
      const cue = props.highlight ? String(props.highlight) : '';
      if (cue) {
        const at = text.indexOf(cue);
        if (at >= 0) {
          return h(
            'span',
            null,
            text.slice(0, at),
            h('mark', { className: 'wf-cue' }, cue),
            text.slice(at + cue.length)
          );
        }
      }
      const parts = text.split('___');
      const children = [];
      parts.forEach((part, index) => {
        if (part) children.push(part);
        if (index < parts.length - 1) {
          children.push(
            h('span', {
              key: 'blank-' + index,
              className: 'wf-blank',
              'aria-label': props.blankLabel || 'blank',
            })
          );
        }
      });
      return h('span', null, children);
    }

    function ArrowIcon() {
      return h(
        'svg',
        { width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M3 8h9M8.5 4.5 12 8l-3.5 3.5', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' })
      );
    }

    function Overlay(props) {
      const open = useOpen();
      if (!open) return null;
      return h(Game, { t: props.t, onClose: () => openStore.set(false) });
    }

    function Game(props) {
      const t = useMemo(() => makeTranslator(props), [props.t]);
      const tRef = useRef(t);
      tRef.current = t;

      const [settings, setSettings] = useState(loadSettings);
      const settingsRef = useRef(settings);
      settingsRef.current = settings;

      const [best, setBest] = useState(loadBest);
      const bestRef = useRef(best);
      bestRef.current = best;

      const [screen, setScreen] = useState('menu');
      const screenRef = useRef(screen);
      screenRef.current = screen;

      const [typed, setTyped] = useState('');
      const [wrong, setWrong] = useState(false);
      const wrongTimer = useRef(0);

      const gameRef = useRef(null);
      const tickRef = useRef(() => {});
      const sizeRef = useRef({ w: 840, h: 430 });
      const fieldRef = useRef(null);
      const inputRef = useRef(null);
      const composingRef = useRef(false);
      const [, forceRender] = useState(0);

      const level = levelById(settings.level);
      const game = gameRef.current;

      useEffect(() => {
        safeWrite('wordfall.settings.v2', settings);
      }, [settings]);

      useEffect(() => {
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
          document.body.style.overflow = previous;
        };
      }, []);

      useEffect(() => {
        const onKey = (event) => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          event.stopPropagation();
          if (screenRef.current === 'playing') {
            setScreen('paused');
          } else if (screenRef.current === 'paused') {
            setScreen('playing');
          } else {
            props.onClose();
          }
        };
        window.addEventListener('keydown', onKey, true);
        return () => window.removeEventListener('keydown', onKey, true);
      }, [props.onClose]);

      useEffect(() => {
        if (screen !== 'playing') return undefined;
        const onBlur = () => setScreen('paused');
        window.addEventListener('blur', onBlur);
        return () => window.removeEventListener('blur', onBlur);
      }, [screen]);

      useEffect(() => {
        if (screen !== 'playing') return undefined;
        const frame = requestAnimationFrame(() => {
          if (inputRef.current) inputRef.current.focus();
        });
        return () => cancelAnimationFrame(frame);
      }, [screen]);

      useEffect(() => {
        if (screen !== 'playing') return undefined;
        const node = fieldRef.current;
        if (!node) return undefined;
        const measure = () => {
          const rect = node.getBoundingClientRect();
          sizeRef.current = {
            w: Math.max(240, Math.round(rect.width)),
            h: Math.max(220, Math.round(rect.height)),
          };
          forceRender((value) => value + 1);
        };
        measure();
        if (typeof ResizeObserver === 'undefined') {
          window.addEventListener('resize', measure);
          return () => window.removeEventListener('resize', measure);
        }
        const observer = new ResizeObserver(measure);
        observer.observe(node);
        return () => observer.disconnect();
      }, [screen]);

      useEffect(() => {
        if (screen !== 'playing') return undefined;
        let frame = 0;
        let last = 0;
        const loop = (now) => {
          if (!last) last = now;
          const dt = Math.min(0.05, Math.max(0, (now - last) / 1000));
          last = now;
          tickRef.current(dt);
          if (screenRef.current === 'playing') frame = requestAnimationFrame(loop);
        };
        frame = requestAnimationFrame(loop);
        return () => cancelAnimationFrame(frame);
      }, [screen]);

      useEffect(() => {
        return () => {
          if (wrongTimer.current) window.clearTimeout(wrongTimer.current);
        };
      }, []);

      function remember(g, answer) {
        g.recent = [answer].concat(g.recent.filter((item) => item !== answer)).slice(0, 18);
        saveRecent(g.recent);
      }

      function endGame(g) {
        if (g.ended) return;
        g.ended = true;
        const previousBest = Number(bestRef.current[g.levelId] || 0);
        if (g.score > previousBest) {
          const next = Object.assign({}, bestRef.current, { [g.levelId]: g.score });
          bestRef.current = next;
          saveBest(next);
          setBest(next);
          g.newBest = true;
        }
        setScreen('over');
      }

      function spawn(g) {
        const config = levelById(g.levelId);
        const pool = WORDS.filter((item) => item.tier === config.tier);
        const active = new Set(g.cards.map((card) => card.item.answer));
        let candidates = pool.filter((item) => !active.has(item.answer) && g.recent.indexOf(item.answer) < 0);
        if (!candidates.length) candidates = pool.filter((item) => !active.has(item.answer));
        if (!candidates.length) return;

        const item = randomOf(candidates);
        const { lanes } = cardMetrics(sizeRef.current.w);
        const busy = new Set(g.cards.filter((card) => card.p < 0.42).map((card) => card.lane));
        const free = [];
        for (let lane = 0; lane < lanes; lane += 1) {
          if (!busy.has(lane)) free.push(lane);
        }
        if (!free.length) return;

        g.cards.push({
          id: g.nextId,
          item,
          lane: randomOf(free),
          p: 0,
          jitter: 0.94 + Math.random() * 0.12,
          offset: Math.round(Math.random() * 10) - 5,
        });
        g.nextId += 1;
      }

      function miss(g, card) {
        g.lives -= 1;
        g.combo = 0;
        g.missed += 1;
        remember(g, card.item.answer);
        if (g.adaptive) {
          g.pace = clamp(g.pace * 0.88 - 0.012, 0.65, 1.8);
        }
        g.toast = {
          text: format(tRef.current('toast.miss'), { answer: card.item.answer, gloss: card.item.gloss }),
          life: 2,
        };
        playTone('bad', settingsRef.current.sound);
        if (g.lives <= 0) endGame(g);
      }

      function resolve(g, card) {
        g.cards = g.cards.filter((item) => item.id !== card.id);
        const config = levelById(g.levelId);
        const remaining = clamp(1 - card.p, 0, 1);
        const base = 10 + config.tier * 5;
        const speedBonus = Math.round(remaining * 30);
        const comboBonus = Math.min(20, g.combo * 2);
        const points = Math.max(5, Math.round((base + speedBonus + comboBonus) * (0.85 + g.pace * 0.15)));
        g.score += points;
        g.combo += 1;
        g.maxCombo = Math.max(g.maxCombo, g.combo);
        g.correct += 1;
        remember(g, card.item.answer);
        if (g.adaptive) {
          const gain = remaining > 0.55 ? 0.055 : remaining > 0.3 ? 0.032 : 0.016;
          g.pace = clamp(g.pace + gain + (g.combo >= 6 ? 0.01 : 0), 0.65, 1.8);
        }

        const size = sizeRef.current;
        const center = laneCenter(card.lane, size.w, card.offset);
        const top = -40 + card.p * (size.h + 40);
        g.floaters.push({
          id: g.nextId,
          x: center.center,
          y: clamp(top + 24, 26, Math.max(26, size.h - 30)),
          text: '+' + points,
          sub: card.item.answer,
          life: 1,
        });
        g.nextId += 1;
        playTone('good', settingsRef.current.sound);
      }

      function start() {
        gameRef.current = {
          levelId: settingsRef.current.level,
          lang: settingsRef.current.lang,
          adaptive: settingsRef.current.adaptive,
          cards: [],
          floaters: [],
          toast: null,
          score: 0,
          combo: 0,
          maxCombo: 0,
          lives: 3,
          correct: 0,
          missed: 0,
          pace: 1,
          elapsed: 0,
          spawnTimer: 0.7,
          nextId: 1,
          recent: loadRecent(),
          ended: false,
          newBest: false,
        };
        setTyped('');
        setWrong(false);
        setScreen('playing');
        forceRender((value) => value + 1);
      }

      function quitToMenu() {
        gameRef.current = null;
        setTyped('');
        setScreen('menu');
      }

      function flagWrong() {
        setWrong(true);
        if (wrongTimer.current) window.clearTimeout(wrongTimer.current);
        wrongTimer.current = window.setTimeout(() => setWrong(false), 1000);
      }

      function toggleSound() {
        setSettings((current) => Object.assign({}, current, { sound: !current.sound }));
        if (screenRef.current === 'playing') {
          requestAnimationFrame(() => {
            if (inputRef.current) inputRef.current.focus();
          });
        }
      }

      function findHit(value) {
        const g = gameRef.current;
        if (!g || g.ended) return null;
        const answer = normalize(value);
        if (!answer) return null;
        return g.cards.find((card) => card.item.answer === answer) || null;
      }

      function handleChange(event) {
        const next = event.target.value;
        setTyped(next);
        if (wrong) setWrong(false);
        if (composingRef.current) return;
        const hit = findHit(next);
        if (hit) {
          resolve(gameRef.current, hit);
          setTyped('');
        }
      }

      function handleKeyDown(event) {
        event.stopPropagation();
        if (event.key !== 'Enter') return;
        event.preventDefault();
        const hit = findHit(typed);
        if (hit) {
          resolve(gameRef.current, hit);
          setTyped('');
        } else {
          flagWrong();
          playTone('bad', settingsRef.current.sound);
        }
      }

      tickRef.current = (dt) => {
        const g = gameRef.current;
        if (!g || g.ended) return;
        const config = levelById(g.levelId);
        g.elapsed += dt;
        g.spawnTimer -= dt;
        if (g.spawnTimer <= 0) {
          spawn(g);
          g.spawnTimer = Math.max(0.85, (config.interval / g.pace) * (0.88 + Math.random() * 0.24));
        }

        const missed = [];
        for (let index = 0; index < g.cards.length; index += 1) {
          const card = g.cards[index];
          card.p += (dt * g.pace * card.jitter) / config.fall;
          if (card.p >= 1) missed.push(card);
        }

        for (let index = 0; index < missed.length; index += 1) {
          const card = missed[index];
          g.cards = g.cards.filter((item) => item.id !== card.id);
          miss(g, card);
          if (g.ended) break;
        }

        for (let index = 0; index < g.floaters.length; index += 1) {
          g.floaters[index].life -= dt;
        }
        g.floaters = g.floaters.filter((floater) => floater.life > 0);
        if (g.toast) {
          g.toast.life -= dt;
          if (g.toast.life <= 0) g.toast = null;
        }
        forceRender((value) => value + 1);
      };

      function renderMenu() {
        return h(
          'div',
          { className: 'wf-menu' },
          h(
            'div',
            { className: 'wf-hero' },
            h('span', { className: 'wf-kicker' }, t('menu.kicker')),
            h('h1', null, t('app.title')),
            h('p', { className: 'wf-tagline' }, t('menu.tagline')),
            h('p', { className: 'wf-desc' }, t('menu.desc'))
          ),
          h(
            'div',
            { className: 'wf-menu-grid' },
            h(
              'div',
              { className: 'wf-levels' },
              h('h2', { className: 'wf-section-label' }, t('menu.level')),
              h(
                'div',
                { className: 'wf-level-grid' },
                LEVELS.map((item) => {
                  const selected = settings.level === item.id;
                  return h(
                    'button',
                    {
                      key: item.id,
                      type: 'button',
                      className: 'wf-level' + (selected ? ' selected' : ''),
                      style: { '--wf-accent': item.color },
                      'aria-pressed': selected,
                      onClick: () => setSettings((current) => Object.assign({}, current, { level: item.id })),
                    },
                    h('span', { className: 'wf-level-cefr' }, item.cefr),
                    h(
                      'span',
                      { className: 'wf-level-body' },
                      h('strong', null, t(item.nameKey)),
                      h('span', null, t(item.descKey))
                    ),
                    h(
                      'span',
                      { className: 'wf-level-speed', 'aria-hidden': true },
                      [0, 1, 2].map((bar) =>
                        h('i', { key: bar, className: bar <= item.tier ? 'on' : '' })
                      )
                    )
                  );
                })
              )
            ),
            h(
              'aside',
              { className: 'wf-options' },
              h('h2', { className: 'wf-section-label' }, t('menu.lang')),
              h(
                'div',
                { className: 'wf-seg', role: 'group', 'aria-label': t('menu.lang') },
                LANGS.map((lang) =>
                  h(
                    'button',
                    {
                      key: lang,
                      type: 'button',
                      className: settings.lang === lang ? 'on' : '',
                      'aria-pressed': settings.lang === lang,
                      onClick: () => setSettings((current) => Object.assign({}, current, { lang })),
                    },
                    t('menu.lang.' + lang)
                  )
                )
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'wf-switch-row',
                  'aria-pressed': settings.adaptive,
                  onClick: () => setSettings((current) => Object.assign({}, current, { adaptive: !current.adaptive })),
                },
                h(
                  'span',
                  { className: 'wf-switch-text' },
                  h('strong', null, t('menu.adaptive')),
                  h('small', null, t(settings.adaptive ? 'menu.adaptive.on' : 'menu.adaptive.off'))
                ),
                h('span', { className: 'wf-switch' + (settings.adaptive ? ' on' : ''), 'aria-hidden': true }, h('span', { className: 'wf-knob' }))
              ),
              h(
                'div',
                { className: 'wf-best-card' },
                h('span', null, t('menu.best')),
                h('b', null, formatScore(best[settings.level] || 0)),
                h('small', null, t(level.nameKey))
              )
            )
          ),
          h(
            'div',
            { className: 'wf-menu-foot' },
            h(
              'button',
              { type: 'button', className: 'wf-primary', onClick: start },
              t('menu.start'),
              h(ArrowIcon, null)
            ),
            h('span', { className: 'wf-tip' }, t('menu.tip'))
          )
        );
      }

      function renderHud(g) {
        const ratio = clamp((g.pace - 0.65) / (1.8 - 0.65), 0, 1);
        const config = levelById(g.levelId);
        return h(
          'div',
          { className: 'wf-hud' },
          h('div', { className: 'wf-stat' }, h('span', null, t('hud.score')), h('b', null, formatScore(g.score))),
          h('div', { className: 'wf-stat' }, h('span', null, t('hud.combo')), h('b', null, '×' + g.combo)),
          h(
            'div',
            { className: 'wf-stat' },
            h('span', null, t('hud.lives')),
            h(
              'span',
              { className: 'wf-hearts', 'aria-label': t('hud.lives') + ' ' + g.lives },
              [0, 1, 2].map((heart) => h('span', { key: heart, className: 'wf-heart' + (heart < g.lives ? ' on' : '') }, '♥'))
            )
          ),
          h(
            'div',
            { className: 'wf-pace' },
            h('span', { className: 'wf-stat' }, h('span', null, t('hud.pace'))),
            g.adaptive
              ? h(
                  'span',
                  { className: 'wf-pace-meter', 'aria-hidden': true },
                  [0, 1, 2, 3, 4].map((bar) => h('i', { key: bar, className: (bar + 1) / 5 <= ratio + 0.001 ? 'on' : '' }))
                )
              : null,
            h('b', null, g.adaptive ? '×' + g.pace.toFixed(2) : t('hud.fixed'))
          ),
          h('div', { className: 'wf-hud-level' }, h('b', null, config.cefr), h('span', null, t(config.nameKey)))
        );
      }

      function renderCard(card, prefix) {
        const size = sizeRef.current;
        const { lanes } = cardMetrics(size.w);
        const position = laneCenter(Math.min(card.lane, lanes - 1), size.w, card.offset);
        const top = -40 + card.p * (size.h + 40);
        const matched = !!prefix && card.item.answer.indexOf(prefix) === 0;
        const urgency = card.p > 0.79 ? ' danger' : card.p > 0.61 ? ' warn' : '';
        const showBoth = game && game.lang === 'both';
        const englishOnly = game && game.lang === 'en';
        const primary = englishOnly ? card.item.en : card.item.zh;
        const primaryCue = englishOnly ? null : card.item.cue;
        return h(
          'article',
          {
            key: card.id,
            className: 'wf-card' + urgency + (matched ? ' wf-card-match' : ''),
            style: { left: position.left + 'px', top: top + 'px', width: position.cardW + 'px' },
          },
          h(
            'div',
            { className: 'wf-card-head' },
            h('b', null, levelById(game.levelId).cefr),
            h('span', null, format(t(game.lang === 'en' ? 'card.letters' : 'card.pattern'), {
              n: card.item.answer.length,
              letter: card.item.answer.charAt(0),
            }))
          ),
          h('p', { className: 'wf-line' }, h(Sentence, { text: primary, highlight: primaryCue })),
          showBoth
            ? h('p', { className: 'wf-line' }, h(Sentence, { text: card.item.en }))
            : game && game.lang === 'zh' && card.p > 0.5
              ? h('p', { className: 'wf-line wf-context' }, h(Sentence, { text: card.item.en }))
              : null,
          game && game.lang === 'en' && card.p > 0.68
            ? h('span', { className: 'wf-card-hint' }, format(t('card.hint'), { letter: card.item.answer.charAt(0) }))
            : null,
          h('div', { className: 'wf-card-bar', style: { width: Math.max(0, Math.round((1 - card.p) * 100)) + '%' } })
        );
      }

      function renderPlay(g) {
        const prefix = normalize(typed);
        const matches = prefix ? g.cards.filter((card) => card.item.answer.indexOf(prefix) === 0).length : 0;
        const noMatch = !!prefix && matches === 0;
        const invalid = noMatch || wrong;
        const hintKey = g.lang === 'en' ? 'input.hint.en' : g.lang === 'both' ? 'input.hint.both' : 'input.hint.zh';
        const hintText = noMatch
          ? t('input.nomatch')
          : wrong
            ? t('input.wrong')
            : prefix && matches
              ? format(t('input.matching'), { n: matches })
              : t(hintKey);
        const paused = screen === 'paused';
        return h(
          'div',
          { className: 'wf-play' },
          h(
            'div',
            {
              ref: fieldRef,
              className: 'wf-field',
              onMouseDown: () => {
                if (inputRef.current) inputRef.current.focus();
              },
            },
            h('div', { className: 'wf-grid' }),
            h('div', { className: 'wf-ground' }),
            g.toast ? h('div', { className: 'wf-toast' }, g.toast.text) : null,
            g.cards.map((card) => renderCard(card, prefix)),
            g.floaters.map((floater) =>
              h(
                'div',
                {
                  key: floater.id,
                  className: 'wf-floater',
                  style: {
                    left: floater.x + 'px',
                    top: floater.y + 'px',
                    opacity: clamp(floater.life, 0, 1),
                    transform: 'translate(-50%, -' + Math.round((1 - floater.life) * 26) + 'px)',
                  },
                },
                floater.text,
                h('small', null, floater.sub)
              )
            )
          ),
          h(
            'div',
            { className: 'wf-composer' },
            h(
              'div',
              { className: 'wf-input-wrap' + (invalid ? ' bad' : '') },
              h('span', { className: 'wf-caret' }, '›'),
              h('input', {
                ref: inputRef,
                className: 'wf-input',
                value: typed,
                placeholder: t('input.placeholder'),
                autoComplete: 'off',
                autoCorrect: 'off',
                autoCapitalize: 'none',
                spellCheck: false,
                'aria-label': t('input.placeholder'),
                disabled: paused,
                onChange: handleChange,
                onKeyDown: handleKeyDown,
                onCompositionStart: () => {
                  composingRef.current = true;
                },
                onCompositionEnd: (event) => {
                  composingRef.current = false;
                  handleChange(event);
                },
              }),
              typed
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'wf-clear',
                      title: t('input.clear'),
                      'aria-label': t('input.clear'),
                      onClick: () => {
                        setTyped('');
                        setWrong(false);
                        if (inputRef.current) inputRef.current.focus();
                      },
                    },
                    '×'
                  )
                : null,
              h('span', { className: 'wf-enter' }, '⏎')
            ),
            h(
              'div',
              { className: 'wf-under' },
              h(
                'span',
                { className: 'wf-under-msg' + (invalid ? ' error' : ''), 'aria-live': 'polite' },
                invalid ? h('b', { 'aria-hidden': true }, '!') : null,
                hintText
              ),
              h('span', { className: 'wf-count' }, g.cards.length + ' ' + t('play.clear'))
            )
          ),
          paused
            ? h(
                'div',
                { className: 'wf-field-overlay' },
                h(
                  'div',
                  { className: 'wf-pause-card' },
                  h('h2', null, t('pause.title')),
                  h(
                    'div',
                    { className: 'wf-pause-stats' },
                    h('span', null, t('hud.score'), h('b', null, formatScore(g.score))),
                    h('span', null, t('over.correct'), h('b', null, g.correct))
                  ),
                  h(
                    'button',
                    { type: 'button', className: 'wf-primary', onClick: () => setScreen('playing') },
                    t('pause.resume')
                  ),
                  h(
                    'div',
                    { className: 'wf-row' },
                    h('button', { type: 'button', className: 'wf-ghost', onClick: start }, t('pause.restart')),
                    h('button', { type: 'button', className: 'wf-ghost', onClick: quitToMenu }, t('pause.quit'))
                  )
                )
              )
            : null
        );
      }

      function renderOver(g) {
        const solved = g.correct + g.missed;
        const accuracy = solved ? Math.round((g.correct / solved) * 100) : 0;
        return h(
          'div',
          { className: 'wf-over' },
          h('span', { className: 'wf-over-badge' }, t('over.title')),
          g.newBest ? h('span', { className: 'wf-newbest' }, t('over.newbest')) : null,
          h('div', { className: 'wf-over-score' }, formatScore(g.score)),
          h(
            'div',
            { className: 'wf-over-best' },
            t('over.best') + ' · ' + formatScore(best[g.levelId] || g.score)
          ),
          h(
            'div',
            { className: 'wf-stats' },
            h('div', { className: 'wf-stat-cell' }, h('b', null, g.correct), h('span', null, t('over.correct'))),
            h('div', { className: 'wf-stat-cell' }, h('b', null, g.missed), h('span', null, t('over.missed'))),
            h('div', { className: 'wf-stat-cell' }, h('b', null, accuracy + '%'), h('span', null, t('over.accuracy'))),
            h('div', { className: 'wf-stat-cell' }, h('b', null, '×' + g.maxCombo), h('span', null, t('over.combo')))
          ),
          h(
            'div',
            { className: 'wf-actions' },
            h('button', { type: 'button', className: 'wf-primary', onClick: start }, t('over.again')),
            h('button', { type: 'button', className: 'wf-ghost', onClick: quitToMenu }, t('over.menu'))
          )
        );
      }

      let body = null;
      if (screen === 'menu' || !game) {
        body = renderMenu();
      } else if (screen === 'over') {
        body = renderOver(game);
      } else {
        body = renderPlay(game);
      }

      const showHud = !!game && (screen === 'playing' || screen === 'paused');

      return h(
        'div',
        {
          className: 'wf-root',
          onMouseDown: (event) => {
            if (event.target !== event.currentTarget) return;
            if (screen === 'playing') setScreen('paused');
            else if (screen !== 'paused') props.onClose();
          },
        },
        h('style', null, GAME_CSS),
        h(
          'section',
          {
            className: 'wf-panel',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': t('app.title'),
            onMouseDown: (event) => event.stopPropagation(),
          },
          h(
            'header',
            { className: 'wf-head' },
            h(
              'div',
              { className: 'wf-brand' },
              h('span', { className: 'wf-logo' }, h(RainIcon, { size: 20 })),
              h(
                'div',
                { className: 'wf-titles' },
                h('strong', null, t('app.title')),
                h('span', null, 'WordFall')
              )
            ),
            h(
              'div',
              { className: 'wf-head-right' },
              screen === 'playing' || screen === 'paused'
                ? h(
                    'button',
                    {
                      type: 'button',
                      className: 'wf-icon-btn',
                      title: t('common.pause'),
                      'aria-label': t('common.pause'),
                      onClick: () => setScreen(screen === 'playing' ? 'paused' : 'playing'),
                    },
                    h(PauseIcon, null)
                  )
                : null,
              h(
                'button',
                {
                  type: 'button',
                  className: 'wf-icon-btn',
                  title: t(settings.sound ? 'common.sound_on' : 'common.sound_off'),
                  'aria-label': t(settings.sound ? 'common.sound_on' : 'common.sound_off'),
                  onClick: toggleSound,
                },
                h(SoundIcon, { on: settings.sound })
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'wf-icon-btn',
                  title: t('common.close'),
                  'aria-label': t('common.close'),
                  onClick: props.onClose,
                },
                h(CloseIcon, null)
              )
            )
          ),
          showHud ? renderHud(game) : null,
          h('div', { className: 'wf-body' }, body)
        )
      );
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => {
          const disposeEn = ctx.locale.register(NS, 'en', EN);
          const disposeZh = ctx.locale.register(NS, 'zh', ZH);
          return () => {
            disposeEn();
            disposeZh();
          };
        });

        ctx.slots.inject('sidebar.footer.action', () =>
          ctx.slots.register(
            {
              name: 'sidebar.footer.action',
              id: 'wordfall.launcher',
              order: 8,
              locale: NS,
              label: () => 'WordFall',
            },
            Launcher
          )
        );

        ctx.slots.inject('shell.overlay', () =>
          ctx.slots.register(
            {
              name: 'shell.overlay',
              id: 'wordfall.game',
              order: 6,
              locale: NS,
              label: () => 'WordFall',
            },
            Overlay
          )
        );
      },
    };
  },
});
