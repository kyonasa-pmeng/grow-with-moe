    /* ------------------------------------------------------------------
     * Catalogue: 10 slots x 5 seasonal / themed sets = 50 collectibles.
     * ------------------------------------------------------------------ */
    const SLOTS = [
      { id: 'hair', zh: '发型', en: 'Hair' },
      { id: 'hat', zh: '头饰', en: 'Headwear' },
      { id: 'face', zh: '脸饰', en: 'Face' },
      { id: 'neck', zh: '颈饰', en: 'Neck' },
      { id: 'top', zh: '上衣', en: 'Top' },
      { id: 'pants', zh: '裤子', en: 'Pants' },
      { id: 'shoes', zh: '鞋子', en: 'Shoes' },
      { id: 'left', zh: '左手持', en: 'Left hand' },
      { id: 'right', zh: '右手持', en: 'Right hand' },
      { id: 'back', zh: '背饰', en: 'Back' },
    ];

    const THEMES = [
      {
        id: 'spring', zh: '春日花园', en: 'Spring Garden',
        main: '#7FD3A8', light: '#D8F7E5', dark: '#3E9E77', accent: '#FF9FC4', accent2: '#FFD97A', ink: '#33594A',
      },
      {
        id: 'summer', zh: '夏日海岸', en: 'Summer Coast',
        main: '#5EC8EC', light: '#CDF1FC', dark: '#2C8FBB', accent: '#FFB05C', accent2: '#FFF0A6', ink: '#2B5668',
      },
      {
        id: 'autumn', zh: '秋日枫林', en: 'Autumn Woods',
        main: '#F3A85C', light: '#FFE1B8', dark: '#B9682F', accent: '#E4584B', accent2: '#FFE6A0', ink: '#69412A',
      },
      {
        id: 'winter', zh: '冬日雪原', en: 'Winter Snow',
        main: '#A9C9F7', light: '#ECF4FF', dark: '#5E7EB8', accent: '#FFFFFF', accent2: '#82E3D3', ink: '#3B5277',
      },
      {
        id: 'magic', zh: '星夜魔法', en: 'Starry Magic',
        main: '#9E82FF', light: '#E1D6FF', dark: '#5A3FBE', accent: '#FFD469', accent2: '#FF86D8', ink: '#3D2F67',
      },
    ];

    const ITEM_DEFS = [
      ['spring-hair', 'spring', 'hair', '樱花双马尾', 'Cherry twin tails'],
      ['spring-hat', 'spring', 'hat', '花瓣发冠', 'Petal crown'],
      ['spring-face', 'spring', 'face', '蝶翼眼镜', 'Butterfly glasses'],
      ['spring-neck', 'spring', 'neck', '花瓣围巾', 'Petal scarf'],
      ['spring-top', 'spring', 'top', '花园背心', 'Garden vest'],
      ['spring-pants', 'spring', 'pants', '嫩芽短裤', 'Sprout shorts'],
      ['spring-shoes', 'spring', 'shoes', '花瓣凉鞋', 'Petal sandals'],
      ['spring-left', 'spring', 'left', '花篮', 'Flower basket'],
      ['spring-right', 'spring', 'right', '浇水壶', 'Watering can'],
      ['spring-back', 'spring', 'back', '蝴蝶翅膀', 'Butterfly wings'],
      ['summer-hair', 'summer', 'hair', '海风短发', 'Sea breeze bob'],
      ['summer-hat', 'summer', 'hat', '草编遮阳帽', 'Straw sun hat'],
      ['summer-face', 'summer', 'face', '爱心墨镜', 'Heart sunglasses'],
      ['summer-neck', 'summer', 'neck', '贝壳项链', 'Shell necklace'],
      ['summer-top', 'summer', 'top', '水手短袖', 'Sailor top'],
      ['summer-pants', 'summer', 'pants', '沙滩短裤', 'Beach shorts'],
      ['summer-shoes', 'summer', 'shoes', '人字拖', 'Flip flops'],
      ['summer-left', 'summer', 'left', '冰淇淋', 'Ice cream'],
      ['summer-right', 'summer', 'right', '沙滩球', 'Beach ball'],
      ['summer-back', 'summer', 'back', '冲浪板', 'Surfboard'],
      ['autumn-hair', 'autumn', 'hair', '栗色卷发', 'Chestnut curls'],
      ['autumn-hat', 'autumn', 'hat', '画家贝雷帽', 'Painter beret'],
      ['autumn-face', 'autumn', 'face', '枫叶单片镜', 'Maple monocle'],
      ['autumn-neck', 'autumn', 'neck', '格纹围巾', 'Plaid scarf'],
      ['autumn-top', 'autumn', 'top', '格纹衬衫', 'Plaid shirt'],
      ['autumn-pants', 'autumn', 'pants', '工装长裤', 'Cargo pants'],
      ['autumn-shoes', 'autumn', 'shoes', '缝线短靴', 'Stitched boots'],
      ['autumn-left', 'autumn', 'left', '枫叶伞', 'Maple umbrella'],
      ['autumn-right', 'autumn', 'right', '南瓜提灯', 'Pumpkin lantern'],
      ['autumn-back', 'autumn', 'back', '枫叶披风', 'Maple cape'],
      ['winter-hair', 'winter', 'hair', '雪白长发', 'Snow-white hair'],
      ['winter-hat', 'winter', 'hat', '绒球毛线帽', 'Pompom beanie'],
      ['winter-face', 'winter', 'face', '雪花护目镜', 'Snow goggles'],
      ['winter-neck', 'winter', 'neck', '毛线围巾', 'Knit scarf'],
      ['winter-top', 'winter', 'top', '羽绒外套', 'Puffer coat'],
      ['winter-pants', 'winter', 'pants', '雪地棉裤', 'Snow pants'],
      ['winter-shoes', 'winter', 'shoes', '雪地靴', 'Snow boots'],
      ['winter-left', 'winter', 'left', '雪人玩偶', 'Snow buddy'],
      ['winter-right', 'winter', 'right', '冰晶魔杖', 'Ice wand'],
      ['winter-back', 'winter', 'back', '雪绒披风', 'Snow cape'],
      ['magic-hair', 'magic', 'hair', '星紫长发', 'Starlit hair'],
      ['magic-hat', 'magic', 'hat', '巫师尖帽', 'Wizard hat'],
      ['magic-face', 'magic', 'face', '星星眼罩', 'Star mask'],
      ['magic-neck', 'magic', 'neck', '星月颈链', 'Star choker'],
      ['magic-top', 'magic', 'top', '星辰斗篷', 'Star cloak'],
      ['magic-pants', 'magic', 'pants', '星纱裙', 'Tulle skirt'],
      ['magic-shoes', 'magic', 'shoes', '流星靴', 'Comet boots'],
      ['magic-left', 'magic', 'left', '魔法书', 'Spellbook'],
      ['magic-right', 'magic', 'right', '星星法杖', 'Star staff'],
      ['magic-back', 'magic', 'back', '星光之翼', 'Starlight wings'],
    ];

    const ITEMS = ITEM_DEFS.map((row) => ({ id: row[0], theme: row[1], slot: row[2], zh: row[3], en: row[4] }));
    const ITEM_BY_ID = {};
    const THEME_BY_ID = {};
    const SLOT_BY_ID = {};
    const THEME_ITEMS = {};
    const SLOT_ITEMS = {};
    ITEMS.forEach((item) => { ITEM_BY_ID[item.id] = item; });
    THEMES.forEach((theme) => { THEME_BY_ID[theme.id] = theme; THEME_ITEMS[theme.id] = []; });
    SLOTS.forEach((slot) => { SLOT_BY_ID[slot.id] = slot; SLOT_ITEMS[slot.id] = []; });
    ITEMS.forEach((item) => { THEME_ITEMS[item.theme].push(item); SLOT_ITEMS[item.slot].push(item); });

    const STAGES = [
      { at: 0, key: 'seed' },
      { at: 6, key: 'bud' },
      { at: 14, key: 'grow' },
      { at: 30, key: 'shine' },
    ];

    const UI_ZH = {
      'app.title': '时光小芽',
      'app.subtitle': 'TIME SPROUT · 时间管理养成',
      'app.launcher': '时光小芽',
      'nav.home': '首页',
      'nav.tasks': '今日日常',
      'nav.dress': '换装',
      'nav.awards': '成就',
      'nav.parent': '成就套装',
      'nav.close': '关闭',
      'common.cancel': '取消',
      'common.confirm': '确定',
      'common.save': '保存',
      'common.delete': '删除',
      'common.close': '关闭',
      'common.back': '返回首页',
      'common.add': '添加',
      'common.none': '无',
      'common.today': '今天',
      'common.owned': '已获得',
      'common.locked': '未解锁',
      'common.wearing': '穿戴中',
      'common.days': '天',
      'common.yuan': '元',
      'common.minute': '分钟',
      'common.piece': '件',
      'common.badge': '枚',
      'common.ticket': '张',
      'common.random': '随机',
      'common.done': '已完成',
      'common.on': '开',
      'common.off': '关',
      'create.title': '创建你的小伙伴',
      'create.sub': '给你的小芽起个名字，选一个样子，一起开始时间冒险。',
      'create.name': '名字',
      'create.namePh': '比如：小星',
      'create.gender': '性别',
      'create.girl': '女孩',
      'create.boy': '男孩',
      'create.start': '开始冒险',
      'create.done': '角色创建成功!',
      'create.nameRule': '名字请填 1–8 个字。',
      'create.cancel': '先不新建',
      'home.level': '等级',
      'home.growth': '成长值',
      'home.next': '再完成 {n} 天升级',
      'home.max': '已是最高成长阶段',
      'home.streak': '连续 {n} 天',
      'home.today': '今日日常',
      'home.todaySub': '{done}/{total} 项完成',
      'home.allDone': '全部完成',
      'home.startTasks': '安排今天',
      'home.goTasks': '去做日常',
      'home.collection': '我的收藏',
      'home.collectionSub': '{n}/{total} 件装扮',
      'home.sets': '{n}/{total} 套集齐',
      'home.awards': '成就与兑换券',
      'home.medals': '{n} 枚奖牌',
      'home.vouchers': '{n} 张待使用',
      'home.goDress': '去换装',
      'home.goAwards': '查看成就',
      'home.newChar': '新建角色',
      'home.tap': '点一点小芽',
      'home.speech.1': '今天也一起加油!',
      'home.speech.2': '先去安排今天的日常吧。',
      'home.speech.3': '每一件小事，都会让小芽长大。',
      'home.speech.4': '我有点期待新装扮啦!',
      'home.speech.5': '慢慢来，专注做一件事。',
      'home.speech.6': '完成 30 天，会有金色惊喜哦!',
      'home.mood.plan': '点「今日日常」，安排今天吧。',
      'home.mood.progress': '已经完成 {done} 项，继续加油!',
      'home.mood.done': '今天的日常全部完成啦!',
      'home.mood.late': '任务都完成了，明天试试更准时!',
      'home.mood.achieved': '新装扮已经放进衣柜，去换装看看吧。',
      'home.emptyTasks': '今天还没有计划',
      'home.noTasks': '还没有安排，去添加吧',
      'home.medalEmpty': '完成套装就能点亮奖牌',
      'stage.seed': '幼苗',
      'stage.bud': '新芽',
      'stage.grow': '蓬勃',
      'stage.shine': '闪耀',
      'tasks.title': '今日日常',
      'tasks.sub': '今天的任务由家长安排；在计划结束前完成它。',
      'tasks.progress': '{done}/{total} 项完成',
      'tasks.add': '添加一项',
      'tasks.newTask': '新的任务',
      'tasks.namePh': '任务名称',
      'tasks.start': '开始',
      'tasks.finish': '完成',
      'tasks.done': '已完成',
      'tasks.running': '进行中',
      'tasks.late': '超时完成',
      'tasks.early': '提前完成',
      'tasks.todo': '待开始',
      'tasks.remaining': '剩 {time}',
      'tasks.overdue': '已超时',
      'tasks.invalid': '结束要晚于开始',
      'tasks.startOk': '开始啦，专注做这一件事!',
      'tasks.startEarly': '提前开始也不错!',
      'tasks.startLate': '计划时间有点紧，加油!',
      'tasks.doneOnTime': '准时完成，好棒!',
      'tasks.doneEarly': '提前完成，太厉害了!',
      'tasks.doneLate': '超出计划时间啦，明天试试更准时。',
      'tasks.dayDone': '今日达成!',
      'tasks.dayDoneSub': '所有日常都在计划时间内完成',
      'tasks.lateNote': '有 {n} 项超时，先把今天做完，明天再来。',
      'tasks.allDone': '全部完成',
      'tasks.setTitle': '优先获得套装',
      'tasks.setRandom': '随机获得',
      'tasks.setSub': '选一套：今日奖励有 50% 概率来自它。',
      'tasks.setProgress': '{n}/10',
      'tasks.reward': '今日奖励',
      'tasks.rewardBody': '全部准时完成，就能获得 1 件新装扮。',
      'tasks.deadline': '今日截止 {time}',
      'tasks.deadlineNote': '打卡项要在 {time} 前全部完成。',
      'tasks.deadlineClamp': '截止时间不能晚于 {time}。',
      'tasks.streakBody': '连续 30 天，还有金色 10 元兑换券。',
      'tasks.total': '共 {n} 项',
      'tasks.empty': '今天还没有安排，点「添加一项」开始吧。',
      'tasks.emptyChild': '家长还没有配置今天的打卡任务，请让家长到家长专区添加。',
      'tasks.back': '返回首页',
      'tasks.timeSep': '至',
      'tasks.itemCount': '{n} 件',
      'dress.title': '换装间',
      'dress.sub': '左边挑一件，右边看看效果，保存后出现在首页。',
      'dress.save': '保存装扮',
      'dress.reset': '还原',
      'dress.saved': '装扮已保存!',
      'dress.unsaved': '有未保存的改动',
      'dress.preview': '当前保存的装扮',
      'dress.draft': '试穿中',
      'dress.slotCount': '{n}/{total}',
      'dress.empty': '这个位置还没有装扮，完成日常就有机会获得。',
      'dress.lockedHint': '完成日常后有机会获得',
      'dress.remove': '不佩戴',
      'dress.removeHint': '恢复基础造型',
      'dress.owned': '已获得 {n} 件',
      'dress.setProgress': '{theme} {n}/10',
      'dress.allSets': '全部套装',
      'dress.itemOwned': '已获得',
      'awards.title': '成就',
      'awards.tabMedals': '奖牌',
      'awards.tabVouchers': '兑换券',
      'awards.medalCount': '{n} 枚奖牌',
      'awards.voucherCount': '{n} 张兑换券',
      'awards.earnedAt': '获得于 {date}',
      'awards.themeMedal': '{theme} · 全套',
      'awards.streakMedal': '连续 {n} 天',
      'awards.customMedal': '家长成就',
      'awards.noMedals': '完成一套装扮就能点亮奖牌。',
      'awards.lockedSets': '待解锁套装',
      'awards.setProgress': '{n}/10',
      'awards.vAll': '全部',
      'awards.vPending': '待使用',
      'awards.vUsed': '已使用',
      'awards.vEmpty': '还没有兑换券。',
      'awards.vEmptyPending': '没有待使用的兑换券。',
      'awards.vEmptyUsed': '还没有用过的兑换券。',
      'awards.vTheme': '零花钱兑换券',
      'awards.vThemeDetail': '{theme} 套装集齐',
      'awards.vStreak': '金色全勤兑换券',
      'awards.vStreakDetail': '连续 {n} 天日常达成',
      'awards.vSlide': '滑动虚线兑换',
      'awards.vSlideDone': '已兑换',
      'awards.vUseOk': '兑换成功! 记得找家长领取哦。',
      'awards.vUsedAt': '使用于 {date}',
      'awards.vHint': '给家长看一眼，由家长发放奖励。',
      'awards.vAmount': '面值 ¥{n}',
      'awards.seeVouchers': '查看兑换券',
      'parent.title': '家长专区',
      'parent.sub': '用一张图片，为孩子定制一枚成就套装。',
      'parent.gateTitle': '家长验证',
      'parent.gateSub': '输入家长密码后继续。',
      'parent.password': '家长密码',
      'parent.pinPh': '4–6 位数字',
      'parent.unlock': '解锁',
      'parent.forgot': '忘记密码?',
      'parent.setupTitle': '设置家长密码',
      'parent.setupSub': '请家长设置 4–6 位数字密码，并记好找回问题的答案。',
      'parent.pin': '家长密码',
      'parent.pinConfirm': '再输一次',
      'parent.question': '找回问题',
      'parent.questionPh': '请选择',
      'parent.answer': '答案',
      'parent.answerPh': '家长填写',
      'parent.setup': '保存密码',
      'parent.changeTitle': '修改家长密码',
      'parent.changeSub': '输入新的 4–6 位数字密码。',
      'parent.change': '修改密码',
      'parent.changeOk': '密码已修改。',
      'parent.wrong': '密码不对，再试试。',
      'parent.answerWrong': '答案不对，再试试。',
      'parent.pinRule': '密码需要 4–6 位数字。',
      'parent.pinMismatch': '两次输入不一致。',
      'parent.answerRule': '请填写找回问题的答案。',
      'parent.pinSaved': '家长密码已设置。',
      'parent.q1': '我最喜欢的颜色是?',
      'parent.q2': '我的生日是几月?',
      'parent.q3': '我小时候的乳名是?',
      'parent.forgotTitle': '重置密码',
      'parent.forgotSub': '回答找回问题，再设置新密码。',
      'parent.resetSub': '设置新的 4–6 位数字密码。',
      'parent.reset': '重置密码',
      'parent.resetOk': '密码已重置。',
      'parent.lock': '锁定离开',
      'parent.locked': '已锁定',
      'parent.createTitle': '新建成就套装',
      'parent.upload': '上传图片',
      'parent.uploadHint': 'JPG / PNG · 会压缩后存在本机',
      'parent.changeImage': '换一张',
      'parent.setName': '成就名称',
      'parent.setNamePh': '比如：全家露营',
      'parent.generate': '生成成就套装',
      'parent.savedTitle': '已保存的成就套装',
      'parent.none': '还没有家长成就。',
      'parent.deleteBody': '删除后这枚家长成就会从成就页消失，无法恢复。',
      'parent.deleted': '已删除。',
      'parent.created': '成就套装已生成!',
      'parent.needImage': '先上传一张图片吧。',
      'parent.needName': '给这个成就起个名字吧。',
      'parent.limit': '最多保存 12 个家长成就。',
      'parent.nameRule': '名称请填 1–12 个字。',
      'parent.storageError': '本机存储空间不足，删掉一些家长成就再试。',
      'parent.imageError': '无法读取这张图片，换一张试试。',
      'parent.imageBig': '图片太大，换一张小一点的吧。',
      'parent.securityTitle': '家长密码',
      'parent.securityNote': '此页需要密码，孩子无法进入。',
      'parent.pinOn': '已设置',
      'parent.pinOff': '未设置',
      'parent.pinStatus': '家长密码',
      'parent.deadlineTitle': '每日打卡截止',
      'parent.deadlineNote': '所有打卡项要在这个时间前完成才算准时。保存后会更新当前任务，之后的新任务也使用这个时间。',
      'parent.deadlineCurrent': '当前 {time}',
      'parent.deadlineSave': '保存截止时间',
      'parent.deadlineSaved': '截止时间已更新。',
      'parent.tasksTitle': '每日打卡任务',
      'parent.tasksNote': '这里可以改任务名称、开始/结束时间，增删任务；改动立即保存，之后的每天沿用。孩子端只读，只能开始/完成打卡。',
      'parent.tasksCurrent': '{n} 项',
      'parent.customBadge': '家长成就',
      'reward.title': '今日达成!',
      'reward.sub': '所有日常都在计划时间内完成。',
      'reward.newItem': '获得新装扮',
      'reward.wear': '立即穿上',
      'reward.keep': '收下',
      'reward.theme': '套装集齐!',
      'reward.themeBody': '{theme} 全套收齐，奖牌和 5 元零花钱券已到手。',
      'reward.streak': '连续 {n} 天!',
      'reward.streakBody': '金色 10 元兑换券已放进成就页。',
      'reward.noItem': '全部装扮都集齐啦!',
      'reward.noItemBody': '你已经是收集大师，明天继续保持!',
      'reward.voucher5': '5 元零花钱券',
      'reward.voucher10': '金色 10 元券',
      'reward.medal': '成就奖牌',
      'reward.close': '回首页',
      'confirm.title': '确认',
      'confirm.ok': '确定',
      'confirm.newCharTitle': '新建角色',
      'confirm.newCharBody': '新建角色会清空当前角色的装扮、奖牌和兑换券，无法恢复。',
      'confirm.deleteTitle': '删除成就',
      'confirm.deleteOk': '删除',
      'toast.saved': '已保存。',
      'toast.welcome': '欢迎回来，{name}!',
      'toast.newDay': '新的一天，来安排今天的计划吧。',
    };

    const UI_EN = {
      'app.title': 'Sprout Time',
      'app.subtitle': 'TIME SPROUT · grow with time',
      'app.launcher': 'Sprout Time',
      'nav.home': 'Home',
      'nav.tasks': 'Today',
      'nav.dress': 'Wardrobe',
      'nav.awards': 'Awards',
      'nav.parent': 'Grown-ups',
      'nav.close': 'Close',
      'common.cancel': 'Cancel',
      'common.confirm': 'Confirm',
      'common.save': 'Save',
      'common.delete': 'Delete',
      'common.close': 'Close',
      'common.back': 'Back home',
      'common.add': 'Add',
      'common.none': 'None',
      'common.today': 'Today',
      'common.owned': 'Owned',
      'common.locked': 'Locked',
      'common.wearing': 'Wearing',
      'common.days': 'days',
      'common.yuan': 'CNY',
      'common.minute': 'min',
      'common.piece': 'items',
      'common.badge': 'medals',
      'common.ticket': 'coupons',
      'common.random': 'Random',
      'common.done': 'Done',
      'common.on': 'On',
      'common.off': 'Off',
      'create.title': 'Create your buddy',
      'create.sub': 'Name your sprout, pick a look, and start a time adventure together.',
      'create.name': 'Name',
      'create.namePh': 'e.g. Mint',
      'create.gender': 'Look',
      'create.girl': 'Girl',
      'create.boy': 'Boy',
      'create.start': 'Start adventure',
      'create.done': 'Character created!',
      'create.nameRule': 'Please use 1–8 characters.',
      'create.cancel': 'Not now',
      'home.level': 'Level',
      'home.growth': 'Growth',
      'home.next': '{n} more days to grow',
      'home.max': 'Fully grown',
      'home.streak': '{n}-day streak',
      'home.today': "Today's routine",
      'home.todaySub': '{done}/{total} done',
      'home.allDone': 'All done',
      'home.startTasks': 'Plan today',
      'home.goTasks': "Do today's tasks",
      'home.collection': 'My collection',
      'home.collectionSub': '{n}/{total} outfits',
      'home.sets': '{n}/{total} sets complete',
      'home.awards': 'Medals & coupons',
      'home.medals': '{n} medals',
      'home.vouchers': '{n} to redeem',
      'home.goDress': 'Dress up',
      'home.goAwards': 'View awards',
      'home.newChar': 'New character',
      'home.tap': 'Tap your sprout',
      'home.speech.1': "Let's do today together!",
      'home.speech.2': 'Plan today’s routine first.',
      'home.speech.3': 'Every little thing helps me grow.',
      'home.speech.4': 'I can’t wait for a new outfit!',
      'home.speech.5': 'Take it slow, one thing at a time.',
      'home.speech.6': 'A golden surprise waits at 30 days!',
      'home.mood.plan': 'Tap Today to plan your day.',
      'home.mood.progress': '{done} done — keep going!',
      'home.mood.done': 'All of today’s tasks are done!',
      'home.mood.late': 'All tasks done — try to be on time tomorrow!',
      'home.mood.achieved': 'A new outfit is in your wardrobe.',
      'home.emptyTasks': 'Nothing planned yet',
      'home.noTasks': 'Nothing planned — add a task',
      'home.medalEmpty': 'Complete a set to light a medal',
      'stage.seed': 'Seedling',
      'stage.bud': 'Bud',
      'stage.grow': 'Bloom',
      'stage.shine': 'Shine',
      'tasks.title': "Today's routine",
      'tasks.sub': 'Today’s tasks are set by your grown-up; finish each before its planned end.',
      'tasks.progress': '{done}/{total} done',
      'tasks.add': 'Add a task',
      'tasks.newTask': 'New task',
      'tasks.namePh': 'Task name',
      'tasks.start': 'Start',
      'tasks.finish': 'Finish',
      'tasks.done': 'Done',
      'tasks.running': 'Running',
      'tasks.late': 'Late',
      'tasks.early': 'Early',
      'tasks.todo': 'To do',
      'tasks.remaining': '{time} left',
      'tasks.overdue': 'Overdue',
      'tasks.invalid': 'End must be after start',
      'tasks.startOk': 'Started — one thing at a time!',
      'tasks.startEarly': 'An early start is great!',
      'tasks.startLate': 'The window is tight — go for it!',
      'tasks.doneOnTime': 'On time — nice!',
      'tasks.doneEarly': 'Finished early — amazing!',
      'tasks.doneLate': 'Past the planned time. Try again tomorrow.',
      'tasks.dayDone': 'Today complete!',
      'tasks.dayDoneSub': 'Every routine finished on time',
      'tasks.lateNote': '{n} late — wrap up today and try again tomorrow.',
      'tasks.allDone': 'All done',
      'tasks.setTitle': 'Priority set',
      'tasks.setRandom': 'Surprise me',
      'tasks.setSub': 'Pick a set: 50% chance today’s reward comes from it.',
      'tasks.setProgress': '{n}/10',
      'tasks.reward': "Today's reward",
      'tasks.rewardBody': 'Finish everything on time to win 1 new outfit.',
      'tasks.deadline': 'Cutoff {time}',
      'tasks.deadlineNote': 'Finish every check-in before {time}.',
      'tasks.deadlineClamp': 'The cutoff cannot be later than {time}.',
      'tasks.streakBody': 'A 30-day streak also wins a golden ¥10 coupon.',
      'tasks.total': '{n} tasks',
      'tasks.empty': 'Nothing planned. Tap “Add a task” to begin.',
      'tasks.emptyChild': 'No check-in tasks yet. Ask a grown-up to add them in the Grown-ups area.',
      'tasks.back': 'Back home',
      'tasks.timeSep': 'to',
      'tasks.itemCount': '{n} items',
      'dress.title': 'Wardrobe',
      'dress.sub': 'Pick on the left, preview on the right, then save it to your home.',
      'dress.save': 'Save outfit',
      'dress.reset': 'Reset',
      'dress.saved': 'Outfit saved!',
      'dress.unsaved': 'Unsaved changes',
      'dress.preview': 'Saved outfit',
      'dress.draft': 'Trying on',
      'dress.slotCount': '{n}/{total}',
      'dress.empty': 'No outfits here yet. Finish daily tasks to win one.',
      'dress.lockedHint': 'Win it by finishing daily tasks',
      'dress.remove': 'None',
      'dress.removeHint': 'Back to the base look',
      'dress.owned': '{n} owned',
      'dress.setProgress': '{theme} {n}/10',
      'dress.allSets': 'All sets',
      'dress.itemOwned': 'Owned',
      'awards.title': 'Awards',
      'awards.tabMedals': 'Medals',
      'awards.tabVouchers': 'Coupons',
      'awards.medalCount': '{n} medals',
      'awards.voucherCount': '{n} coupons',
      'awards.earnedAt': 'Earned {date}',
      'awards.themeMedal': '{theme} · Full set',
      'awards.streakMedal': '{n}-day streak',
      'awards.customMedal': 'Family achievement',
      'awards.noMedals': 'Complete an outfit set to light up a medal.',
      'awards.lockedSets': 'Sets to discover',
      'awards.setProgress': '{n}/10',
      'awards.vAll': 'All',
      'awards.vPending': 'Ready',
      'awards.vUsed': 'Used',
      'awards.vEmpty': 'No coupons yet.',
      'awards.vEmptyPending': 'Nothing ready to redeem.',
      'awards.vEmptyUsed': 'No coupons used yet.',
      'awards.vTheme': 'Allowance coupon',
      'awards.vThemeDetail': '{theme} set complete',
      'awards.vStreak': 'Golden streak coupon',
      'awards.vStreakDetail': '{n} consecutive days',
      'awards.vSlide': 'Slide the dashed line',
      'awards.vSlideDone': 'Redeemed',
      'awards.vUseOk': 'Redeemed! Ask a grown-up for your reward.',
      'awards.vUsedAt': 'Used {date}',
      'awards.vHint': 'Show this to a grown-up, who hands over the reward.',
      'awards.vAmount': 'Value ¥{n}',
      'awards.seeVouchers': 'View coupons',
      'parent.title': 'Grown-ups area',
      'parent.sub': 'Create a custom achievement set for your child from a picture.',
      'parent.gateTitle': 'Grown-up check',
      'parent.gateSub': 'Enter the grown-up password to continue.',
      'parent.password': 'Password',
      'parent.pinPh': '4–6 digits',
      'parent.unlock': 'Unlock',
      'parent.forgot': 'Forgot password?',
      'parent.setupTitle': 'Set a grown-up password',
      'parent.setupSub': 'Choose a 4–6 digit PIN and remember the answer to your recovery question.',
      'parent.pin': 'Password',
      'parent.pinConfirm': 'Repeat password',
      'parent.question': 'Recovery question',
      'parent.questionPh': 'Choose one',
      'parent.answer': 'Answer',
      'parent.answerPh': 'Grown-up fills this in',
      'parent.setup': 'Save password',
      'parent.changeTitle': 'Change grown-up password',
      'parent.changeSub': 'Enter a new 4–6 digit password.',
      'parent.change': 'Change password',
      'parent.changeOk': 'Password updated.',
      'parent.wrong': 'Wrong password. Try again.',
      'parent.answerWrong': 'Wrong answer. Try again.',
      'parent.pinRule': 'The password needs 4–6 digits.',
      'parent.pinMismatch': 'The two passwords do not match.',
      'parent.answerRule': 'Please answer the recovery question.',
      'parent.pinSaved': 'Password saved.',
      'parent.q1': 'What is my favourite colour?',
      'parent.q2': 'Which month is my birthday?',
      'parent.q3': 'What was my childhood nickname?',
      'parent.forgotTitle': 'Reset password',
      'parent.forgotSub': 'Answer your recovery question, then set a new password.',
      'parent.resetSub': 'Choose a new 4–6 digit password.',
      'parent.reset': 'Reset password',
      'parent.resetOk': 'Password reset.',
      'parent.lock': 'Lock and leave',
      'parent.locked': 'Locked',
      'parent.createTitle': 'New achievement set',
      'parent.upload': 'Upload a picture',
      'parent.uploadHint': 'JPG / PNG · resized and kept on this device',
      'parent.changeImage': 'Change picture',
      'parent.setName': 'Achievement name',
      'parent.setNamePh': 'e.g. Family camping',
      'parent.generate': 'Create achievement',
      'parent.savedTitle': 'Saved achievement sets',
      'parent.none': 'No family achievements yet.',
      'parent.deleteBody': 'This family achievement will disappear from the Awards page and cannot be recovered.',
      'parent.deleted': 'Deleted.',
      'parent.created': 'Achievement set created!',
      'parent.needImage': 'Add a picture first.',
      'parent.needName': 'Give this achievement a name.',
      'parent.limit': 'Up to 12 family achievements.',
      'parent.nameRule': 'Please use 1–12 characters.',
      'parent.storageError': 'This device is out of storage. Delete a family achievement and try again.',
      'parent.imageError': 'Could not read that image. Try another one.',
      'parent.imageBig': 'That image is too large. Try a smaller one.',
      'parent.securityTitle': 'Grown-up password',
      'parent.securityNote': 'This page needs a password, so children cannot open it.',
      'parent.pinOn': 'Set',
      'parent.pinOff': 'Not set',
      'parent.pinStatus': 'Password',
      'parent.deadlineTitle': 'Daily check-in cutoff',
      'parent.deadlineNote': 'Check-ins count as on time only before this time. Saving updates current tasks; new tasks use it too.',
      'parent.deadlineCurrent': 'Current {time}',
      'parent.deadlineSave': 'Save cutoff',
      'parent.deadlineSaved': 'Cutoff updated.',
      'parent.tasksTitle': 'Daily check-in tasks',
      'parent.tasksNote': 'Rename, retime, add, or remove tasks here. Changes save immediately and carry over to later days. The child view is read-only; your child can only start and complete check-ins.',
      'parent.tasksCurrent': '{n} tasks',
      'parent.customBadge': 'Family achievement',
      'reward.title': 'Today complete!',
      'reward.sub': 'Every routine finished on time.',
      'reward.newItem': 'New outfit unlocked',
      'reward.wear': 'Wear it now',
      'reward.keep': 'Keep it',
      'reward.theme': 'Full set complete!',
      'reward.themeBody': '{theme} is complete — medal and a ¥5 allowance coupon.',
      'reward.streak': '{n}-day streak!',
      'reward.streakBody': 'A golden ¥10 coupon is now in Awards.',
      'reward.noItem': 'Every outfit collected!',
      'reward.noItemBody': 'You are a true collector. Keep going tomorrow!',
      'reward.voucher5': '¥5 allowance coupon',
      'reward.voucher10': 'Golden ¥10 coupon',
      'reward.medal': 'Achievement medal',
      'reward.close': 'Back home',
      'confirm.title': 'Confirm',
      'confirm.ok': 'Confirm',
      'confirm.newCharTitle': 'New character',
      'confirm.newCharBody': 'Starting a new character clears all outfits, medals, and coupons. This cannot be undone.',
      'confirm.deleteTitle': 'Delete achievement',
      'confirm.deleteOk': 'Delete',
      'toast.saved': 'Saved.',
      'toast.welcome': 'Welcome back, {name}!',
      'toast.newDay': 'A new day — plan it out!',
    };

    function buildNameDict(field) {
      const out = {};
      THEMES.forEach((theme) => { out['theme.' + theme.id] = theme[field]; });
      SLOTS.forEach((slot) => { out['slot.' + slot.id] = slot[field]; });
      ITEMS.forEach((item) => { out['item.' + item.id] = item[field]; });
      return out;
    }

    const ZH = Object.assign({}, UI_ZH, buildNameDict('zh'));
    const EN = Object.assign({}, UI_EN, buildNameDict('en'));

    function formatText(text, vars) {
      if (!vars) return text;
      return String(text).replace(/\{(\w+)\}/g, (match, key) => (
        vars[key] === undefined || vars[key] === null ? match : String(vars[key])
      ));
    }

    function makeTranslator(props) {
      const raw = props && typeof props.t === 'function' ? props.t : null;
      return (key, vars) => {
        let value;
        if (raw) {
          try { value = raw(key); } catch (error) { value = undefined; }
        }
        if (!value || value === key) value = ZH[key] || EN[key] || key;
        return formatText(value, vars);
      };
    }

    function langOf(t) {
      try { return t('app.title') === EN['app.title'] ? 'en' : 'zh'; } catch (error) { return 'zh'; }
    }

    /* ------------------------------------------------------------------
     * Dates, times, storage and pure reward logic.
     * ------------------------------------------------------------------ */
    function pad2(value) {
      return value < 10 ? '0' + value : String(value);
    }

    function dateKey(date) {
      return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
    }

    function parseDateKey(key) {
      const parts = String(key).split('-').map(Number);
      return new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
    }

    function addDays(key, amount) {
      const date = parseDateKey(key);
      date.setDate(date.getDate() + amount);
      return dateKey(date);
    }

    const WEEK_ZH = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const WEEK_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const MONTH_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    function dateLabel(key, lang) {
      const date = parseDateKey(key);
      if (lang === 'en') return WEEK_EN[date.getDay()] + ', ' + MONTH_EN[date.getMonth()] + ' ' + date.getDate();
      return (date.getMonth() + 1) + '月' + date.getDate() + '日 ' + WEEK_ZH[date.getDay()];
    }

    function stampLabel(iso, lang) {
      const date = new Date(iso);
      if (isNaN(date.getTime())) return '';
      if (lang === 'en') {
        return MONTH_EN[date.getMonth()] + ' ' + date.getDate() + ', ' + pad2(date.getHours()) + ':' + pad2(date.getMinutes());
      }
      return date.getFullYear() + '.' + pad2(date.getMonth() + 1) + '.' + pad2(date.getDate()) + ' ' + pad2(date.getHours()) + ':' + pad2(date.getMinutes());
    }

    function timeToMinutes(value) {
      const parts = String(value || '0:0').split(':').map(Number);
      return (parts[0] || 0) * 60 + (parts[1] || 0);
    }

    function minutesToTime(value) {
      const total = Math.max(0, Math.min(23 * 60 + 59, Math.round(value)));
      return pad2(Math.floor(total / 60)) + ':' + pad2(total % 60);
    }

    function validTime(value) {
      return typeof value === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
    }

    function taskWindow(day, task) {
      const base = parseDateKey(day);
      const start = new Date(base.getFullYear(), base.getMonth(), base.getDate(), 0, 0, 0, 0);
      const startAt = timeToMinutes(task.start);
      const endAt = timeToMinutes(task.end);
      return {
        start: new Date(start.getTime() + startAt * 60000),
        end: new Date(start.getTime() + endAt * 60000),
      };
    }

    function taskWindowValid(task) {
      return timeToMinutes(task.end) > timeToMinutes(task.start);
    }

    function deadlineMinutes(deadline) {
      return timeToMinutes(validTime(deadline) ? deadline : DEFAULT_TASK_DEADLINE);
    }

    function clampTaskDeadline(task, deadline) {
      const limit = deadlineMinutes(deadline);
      let end = validTime(task.end) ? task.end : minutesToTime(limit);
      if (timeToMinutes(end) > limit) end = minutesToTime(limit);
      let start = validTime(task.start) ? task.start : '08:00';
      if (timeToMinutes(start) >= timeToMinutes(end)) {
        start = minutesToTime(Math.max(0, timeToMinutes(end) - 30));
      }
      return Object.assign({}, task, { start, end });
    }

    function taskDeadline(day, task, deadline) {
      const end = Math.min(timeToMinutes(task.end), deadlineMinutes(deadline));
      return taskWindow(day, { start: task.start, end: minutesToTime(end) }).end;
    }

    function remainingClock(end, now) {
      const ms = end.getTime() - now.getTime();
      if (ms <= 0) return null;
      const total = Math.floor(ms / 1000);
      const minutes = Math.floor(total / 60);
      const seconds = total % 60;
      if (minutes >= 60) return Math.floor(minutes / 60) + 'h' + pad2(minutes % 60);
      return minutes + ':' + pad2(seconds);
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
        return true;
      } catch (error) {
        return false;
      }
    }

    function uid(prefix) {
      return prefix + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
    }

    function emptyEquipped() {
      const out = {};
      SLOTS.forEach((slot) => { out[slot.id] = null; });
      return out;
    }

    function hashText(input) {
      let a = 0x811c9dc5;
      let b = 0x9e3779b9;
      const text = String(input);
      for (let i = 0; i < text.length; i += 1) {
        const code = text.charCodeAt(i);
        a ^= code;
        a = Math.imul(a, 16777619) >>> 0;
        b = (b + code) >>> 0;
        b = Math.imul(b, 2654435761) >>> 0;
      }
      return a.toString(36) + '.' + b.toString(36);
    }

    function pinHash(pin, salt) {
      return hashText('pin|' + salt + '|' + pin);
    }

    function answerHash(answer, salt) {
      return hashText('ans|' + salt + '|' + String(answer || '').trim().toLowerCase());
    }

    function createPinConfig(pin, question, answer) {
      const salt = Math.random().toString(36).slice(2, 10);
      return {
        salt,
        hash: pinHash(pin, salt),
        question,
        answerHash: answerHash(answer, salt),
      };
    }

    function checkPinConfig(config, pin) {
      return !!config && typeof config === 'object' && config.hash === pinHash(pin, config.salt);
    }

    function checkAnswer(config, answer) {
      return !!config && typeof config === 'object' && config.answerHash === answerHash(answer, config.salt);
    }

    /* ------------------------------------------------------------------
     * Daily plan defaults.
     * ------------------------------------------------------------------ */
    const DEFAULT_TASK_NAMES = {
      zh: ['整理书包', '完成作业', '阅读时间', '动一动', '整理房间', '睡前准备'],
      en: ['Pack the bag', 'Homework', 'Reading time', 'Move around', 'Tidy the room', 'Bedtime routine'],
    };
    const DEFAULT_TASK_DURATIONS = [10, 30, 20, 20, 10, 15];
    const DEFAULT_TASK_DEADLINE = '21:30';

    function defaultTasks(now, lang, deadline) {
      const deadlineValue = validTime(deadline) ? deadline : DEFAULT_TASK_DEADLINE;
      const limit = timeToMinutes(deadlineValue);
      const names = DEFAULT_TASK_NAMES[lang] || DEFAULT_TASK_NAMES.zh;
      const startMinutes = now.getHours() * 60 + now.getMinutes();
      const latestStart = Math.max(0, limit - 30);
      let cursor = Math.ceil((startMinutes + 5) / 5) * 5;
      if (cursor > latestStart) cursor = Math.max(0, latestStart - 30);
      return names.map((name, index) => {
        const duration = DEFAULT_TASK_DURATIONS[index] || 15;
        const start = Math.min(cursor, latestStart);
        cursor = Math.min(start + duration + 5, Math.max(0, limit - 15));
        return {
          id: 'task-' + (index + 1) + '-' + Math.random().toString(36).slice(2, 6),
          title: name,
          start: minutesToTime(start),
          end: deadlineValue,
          done: false,
          late: false,
          startedAt: null,
          doneAt: null,
        };
      });
    }

    function createSave(name, gender, now, lang, deadline) {
      const deadlineValue = validTime(deadline) ? deadline : DEFAULT_TASK_DEADLINE;
      return {
        version: 2,
        character: { name, gender, createdAt: now.toISOString() },
        day: dateKey(now),
        deadline: deadlineValue,
        tasks: defaultTasks(now, lang, deadlineValue),
        completedDates: [],
        streak: 0,
        lastAchievedDate: null,
        owned: [],
        equipped: emptyEquipped(),
        awardedThemes: [],
        selectedTheme: null,
        medals: [],
        vouchers: [],
        pin: null,
      };
    }

    function normalizeSave(raw) {
      if (!raw || typeof raw !== 'object' || !raw.character || typeof raw.character.name !== 'string') return null;
      const owned = Array.isArray(raw.owned) ? raw.owned.filter((id) => !!ITEM_BY_ID[id]) : [];
      const equipped = emptyEquipped();
      SLOTS.forEach((slot) => {
        const id = raw.equipped && raw.equipped[slot.id];
        if (id && ITEM_BY_ID[id] && ITEM_BY_ID[id].slot === slot.id && owned.indexOf(id) >= 0) equipped[slot.id] = id;
      });
      const rawTasks = Array.isArray(raw.tasks) ? raw.tasks.filter((task) => task && typeof task === 'object' && typeof task.id === 'string').map((task) => ({
        id: task.id,
        title: typeof task.title === 'string' ? task.title.slice(0, 24) : '',
        start: validTime(task.start) ? task.start : '08:00',
        end: validTime(task.end) ? task.end : '08:30',
        done: !!task.done,
        late: !!task.late,
        startedAt: typeof task.startedAt === 'string' ? task.startedAt : null,
        doneAt: typeof task.doneAt === 'string' ? task.doneAt : null,
      })) : [];
      const rawVersion = Number(raw.version) || 1;
      const deadline = validTime(raw.deadline) ? raw.deadline : DEFAULT_TASK_DEADLINE;
      const tasks = rawTasks.map((task) => {
        const migrated = rawVersion < 2 ? Object.assign({}, task, { end: deadline }) : task;
        return clampTaskDeadline(migrated, deadline);
      });
      const medals = Array.isArray(raw.medals) ? raw.medals.filter((medal) => medal && typeof medal.id === 'string' && typeof medal.earnedAt === 'string' && (medal.kind === 'theme' || medal.kind === 'streak' || medal.kind === 'custom')).map((medal) => ({
        id: medal.id,
        kind: medal.kind,
        themeId: medal.themeId || null,
        days: Number(medal.days) || null,
        name: typeof medal.name === 'string' ? medal.name.slice(0, 24) : null,
        image: typeof medal.image === 'string' ? medal.image : null,
        earnedAt: medal.earnedAt,
      })) : [];
      const vouchers = Array.isArray(raw.vouchers) ? raw.vouchers.filter((voucher) => voucher && typeof voucher.id === 'string' && (voucher.kind === 'theme' || voucher.kind === 'streak')).map((voucher) => ({
        id: voucher.id,
        kind: voucher.kind,
        amount: voucher.kind === 'streak' ? 10 : 5,
        themeId: voucher.themeId || null,
        days: Number(voucher.days) || null,
        earnedAt: typeof voucher.earnedAt === 'string' ? voucher.earnedAt : new Date().toISOString(),
        used: !!voucher.used,
        usedAt: typeof voucher.usedAt === 'string' ? voucher.usedAt : null,
      })) : [];
      const pin = raw.pin && typeof raw.pin === 'object'
        && typeof raw.pin.salt === 'string' && typeof raw.pin.hash === 'string'
        && typeof raw.pin.question === 'string' && typeof raw.pin.answerHash === 'string'
        ? { salt: raw.pin.salt, hash: raw.pin.hash, question: raw.pin.question, answerHash: raw.pin.answerHash }
        : null;
      return {
        version: 2,
        character: {
          name: raw.character.name.slice(0, 12),
          gender: raw.character.gender === 'boy' ? 'boy' : 'girl',
          createdAt: typeof raw.character.createdAt === 'string' ? raw.character.createdAt : new Date().toISOString(),
        },
        day: typeof raw.day === 'string' ? raw.day : dateKey(new Date()),
        deadline,
        tasks,
        completedDates: Array.isArray(raw.completedDates) ? raw.completedDates.filter((key) => typeof key === 'string') : [],
        streak: Number(raw.streak) || 0,
        lastAchievedDate: typeof raw.lastAchievedDate === 'string' ? raw.lastAchievedDate : null,
        owned,
        equipped,
        awardedThemes: Array.isArray(raw.awardedThemes) ? raw.awardedThemes.filter((id) => !!THEME_BY_ID[id]) : [],
        selectedTheme: THEME_BY_ID[raw.selectedTheme] ? raw.selectedTheme : null,
        medals,
        vouchers,
        pin,
      };
    }

    function rollDay(save, today) {
      if (!save || save.day === today) return save;
      return Object.assign({}, save, {
        day: today,
        tasks: save.tasks.map((task) => Object.assign({}, task, {
          done: false,
          late: false,
          startedAt: null,
          doneAt: null,
        })),
      });
    }

    function themeCount(owned, themeId) {
      const set = new Set(owned);
      return THEME_ITEMS[themeId].filter((item) => set.has(item.id)).length;
    }

    function themeComplete(owned, themeId) {
      return themeCount(owned, themeId) === THEME_ITEMS[themeId].length;
    }

    function displayStreak(save, today) {
      if (!save || !save.lastAchievedDate) return 0;
      if (save.lastAchievedDate === today) return save.streak;
      if (save.lastAchievedDate === addDays(today, -1)) return save.streak;
      return 0;
    }

    function growthInfo(days) {
      let index = 0;
      for (let i = 0; i < STAGES.length; i += 1) {
        if (days >= STAGES[i].at) index = i;
      }
      const current = STAGES[index];
      const next = STAGES[index + 1] || null;
      return {
        index,
        stage: current.key,
        level: 1 + Math.floor(days / 2),
        nextAt: next ? next.at : null,
        remaining: next ? next.at - days : 0,
        progress: next ? Math.min(1, (days - current.at) / (next.at - current.at)) : 1,
      };
    }

    function pickRewardItem(owned, themeId, rng) {
      const random = typeof rng === 'function' ? rng : Math.random;
      const set = new Set(owned);
      const pool = ITEMS.filter((item) => !set.has(item.id));
      if (!pool.length) return null;
      if (themeId) {
        const themed = pool.filter((item) => item.theme === themeId);
        if (themed.length && random() < 0.5) return themed[Math.floor(random() * themed.length)];
      }
      return pool[Math.floor(random() * pool.length)];
    }

    function awardDay(save, now, rng) {
      const today = save.day;
      const item = pickRewardItem(save.owned, save.selectedTheme, rng);
      const owned = save.owned.slice();
      const reward = {
        item: null,
        theme: null,
        themeMedal: null,
        themeVoucher: null,
        streakVoucher: null,
        streakMedal: null,
        streak: save.streak,
      };
      if (item) {
        owned.push(item.id);
        reward.item = item;
        reward.theme = THEME_BY_ID[item.theme];
      }
      const medals = save.medals.slice();
      const vouchers = save.vouchers.slice();
      const awardedThemes = (save.awardedThemes || []).slice();
      if (item) {
        const theme = THEME_BY_ID[item.theme];
        if (themeComplete(owned, item.theme) && awardedThemes.indexOf(item.theme) < 0) {
          awardedThemes.push(item.theme);
          const medal = { id: uid('medal'), kind: 'theme', themeId: item.theme, earnedAt: now.toISOString() };
          medals.push(medal);
          const voucher = {
            id: uid('voucher'),
            kind: 'theme',
            amount: 5,
            themeId: item.theme,
            earnedAt: now.toISOString(),
            used: false,
            usedAt: null,
          };
          vouchers.push(voucher);
          reward.themeMedal = medal;
          reward.themeVoucher = voucher;
        }
      }
      const previousStreak = save.lastAchievedDate === addDays(today, -1) ? (save.streak || 0) : 0;
      const streak = previousStreak + 1;
      reward.streak = streak;
      if (streak > 0 && streak % 30 === 0) {
        const medal = { id: uid('medal'), kind: 'streak', days: streak, earnedAt: now.toISOString() };
        medals.push(medal);
        const voucher = {
          id: uid('voucher'),
          kind: 'streak',
          amount: 10,
          days: streak,
          earnedAt: now.toISOString(),
          used: false,
          usedAt: null,
        };
        vouchers.push(voucher);
        reward.streakVoucher = voucher;
        reward.streakMedal = medal;
      }
      const completedDates = save.completedDates.indexOf(today) >= 0
        ? save.completedDates.slice()
        : save.completedDates.concat([today]);
      return {
        save: Object.assign({}, save, {
          owned,
          medals,
          vouchers,
          awardedThemes,
          streak,
          lastAchievedDate: today,
          completedDates,
        }),
        reward,
      };
    }
