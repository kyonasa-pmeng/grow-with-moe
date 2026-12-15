window.__ModuleLoader__.load({
  id: '@local/sprout-time',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useEffect, useMemo, useRef, useState } = React;

    const NS = 'sprout-time';
    const STORE_KEY = 'sprouttime.save.v1';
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
      'tasks.sub': '给每件事留出时间，在计划结束前完成它。',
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
      'parent.tasksNote': '这里可以改任务名称、时间，增删任务；改动立即保存，之后的每天沿用。孩子也可以在「今日日常」里调整。',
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
      'tasks.sub': 'Give every task a window and finish before it ends.',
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
      'parent.tasksNote': 'Rename, retime, add, or remove tasks here. Changes save immediately and carry over to later days. Your child can also adjust them in Today.',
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
    /* ------------------------------------------------------------------
     * Pixel-art renderer. All artwork is drawn from unit rectangles on a
     * 32 x 40 grid so it stays crisp at any size.
     * ------------------------------------------------------------------ */
    const SKIN = '#FFD9B9';
    const SKIN_D = '#F0B78F';
    const BLUSH = '#FFB3B3';
    const EYE = '#3A4364';
    const MOUTH = '#C8737B';
    const HAIR_GIRL = { main: '#8A5A46', dark: '#6B4232', light: '#B07A5D' };
    const HAIR_BOY = { main: '#4E5B7A', dark: '#3A4460', light: '#6E7C9C' };
    const BASE_TEE = '#FFFDF4';
    const BASE_TEE_SHADE = '#EDE8F7';
    const BASE_TEE_TRIM = '#7FD3A8';
    const DENIM = '#6F9BD8';
    const DENIM_D = '#5B85C2';
    const DENIM_L = '#86AFE6';

    const HAIR_THEME = {
      spring: { main: '#F6A6C8', dark: '#D97FAA', light: '#FFD6E7' },
      summer: { main: '#63B9DA', dark: '#3E90B0', light: '#AEE6F5' },
      autumn: { main: '#C97B4C', dark: '#A05A32', light: '#EBAA7F' },
      winter: { main: '#E8F2FF', dark: '#B9CFEA', light: '#FFFFFF' },
      magic: { main: '#B49BFF', dark: '#8A6BE0', light: '#E4DBFF' },
    };

    function R(list) {
      return list.map((row, index) => h('rect', {
        key: index,
        x: row[0],
        y: row[1],
        width: row[2],
        height: row[3],
        fill: row[4],
        opacity: row[5] === undefined ? 1 : row[5],
      }));
    }

    const BODY = {
      shadow: [[8, 36.5, 16, 1, '#3E3A57', 0.09]],
      legs: [[11, 27, 4, 8, SKIN], [17, 27, 4, 8, SKIN], [11, 34, 4, 2, SKIN_D], [17, 34, 4, 2, SKIN_D]],
      arms: [[7, 19, 3, 9, SKIN], [22, 19, 3, 9, SKIN], [7, 27, 3, 1, SKIN_D], [22, 27, 3, 1, SKIN_D]],
      hands: [[7, 28, 3, 2, SKIN], [22, 28, 3, 2, SKIN]],
      torso: [[10, 18, 12, 10, SKIN]],
      neck: [[14, 16, 4, 2, SKIN], [14, 17, 4, 1, SKIN_D]],
      head: [
        [11, 5, 10, 1, SKIN], [10, 6, 12, 1, SKIN], [9, 7, 14, 7, SKIN],
        [10, 14, 12, 1, SKIN], [11, 15, 10, 1, SKIN],
      ],
      ears: [[8, 9, 1, 3, SKIN], [23, 9, 1, 3, SKIN], [8, 11, 1, 1, SKIN_D], [23, 11, 1, 1, SKIN_D]],
      eyes: [
        [12, 9, 2, 3, EYE], [18, 9, 2, 3, EYE],
        [12, 9, 1, 1, '#FFFFFF'], [18, 9, 1, 1, '#FFFFFF'],
        [12, 11, 2, 1, '#8B93B8'], [18, 11, 2, 1, '#8B93B8'],
      ],
      face: [
        [10, 12, 2, 1, BLUSH], [20, 12, 2, 1, BLUSH],
        [16, 11, 1, 1, SKIN_D],
        [15, 13, 2, 1, MOUTH],
      ],
      top: [
        [9, 18, 14, 10, BASE_TEE],
        [7, 19, 3, 4, BASE_TEE],
        [22, 19, 3, 4, BASE_TEE],
        [13, 18, 6, 1, BASE_TEE_TRIM],
        [9, 26, 14, 1, BASE_TEE_SHADE],
        [7, 22, 3, 1, BASE_TEE_SHADE],
        [22, 22, 3, 1, BASE_TEE_SHADE],
        [17, 20, 4, 4, '#F3EFE0'],
        [18, 21, 2, 2, BASE_TEE_TRIM],
      ],
      pants: [
        [10, 27, 13, 5, DENIM],
        [10, 27, 13, 1, DENIM_L],
        [14, 27, 1, 5, DENIM_D],
        [10, 31, 13, 1, DENIM_D],
        [18, 28, 1, 3, DENIM_D],
      ],
      shoes: [
        [9, 34, 7, 2, '#FFFFFF'], [16, 34, 7, 2, '#FFFFFF'],
        [9, 36, 7, 1, '#C7C1D8'], [16, 36, 7, 1, '#C7C1D8'],
        [9, 34, 2, 1, '#F3F0FA'], [16, 34, 2, 1, '#F3F0FA'],
      ],
    };

    function baseHair(gender) {
      if (gender === 'boy') {
        return {
          back: [[9, 5, 14, 3, HAIR_BOY.main]],
          front: [
            [10, 2, 12, 3, HAIR_BOY.main],
            [9, 5, 14, 2, HAIR_BOY.main],
            [9, 5, 2, 2, HAIR_BOY.main], [12, 5, 1, 1, HAIR_BOY.main],
            [14, 5, 3, 2, HAIR_BOY.main], [18, 5, 1, 1, HAIR_BOY.main], [20, 5, 3, 2, HAIR_BOY.main],
            [8, 7, 1, 3, HAIR_BOY.dark], [23, 7, 1, 3, HAIR_BOY.dark],
            [10, 2, 2, 1, HAIR_BOY.light], [17, 3, 1, 1, HAIR_BOY.light],
          ],
        };
      }
      return {
        back: [
          [7, 7, 4, 10, HAIR_GIRL.main], [21, 7, 4, 10, HAIR_GIRL.main],
          [8, 5, 16, 4, HAIR_GIRL.main],
          [7, 15, 4, 2, HAIR_GIRL.light], [21, 15, 4, 2, HAIR_GIRL.light],
        ],
        front: [
          [9, 2, 14, 4, HAIR_GIRL.main], [10, 2, 12, 1, HAIR_GIRL.light],
          [9, 6, 14, 2, HAIR_GIRL.main],
          [9, 6, 3, 2, HAIR_GIRL.main], [13, 6, 2, 1, HAIR_GIRL.main],
          [16, 6, 3, 1, HAIR_GIRL.main], [20, 6, 3, 2, HAIR_GIRL.main],
          [8, 7, 2, 7, HAIR_GIRL.main], [22, 7, 2, 7, HAIR_GIRL.main],
          [7, 8, 1, 3, HAIR_GIRL.dark], [25, 8, 1, 3, HAIR_GIRL.dark],
          [20, 5, 3, 2, '#FF9FC4'], [22, 4, 2, 1, '#FF9FC4'], [20, 7, 1, 1, '#FFC1D8'],
          [11, 7, 1, 1, HAIR_GIRL.light],
        ],
      };
    }

    function hairArt(theme, P) {
      const H = HAIR_THEME[theme];
      if (theme === 'spring') {
        return {
          back: [
            [5, 9, 4, 9, H.main], [23, 9, 4, 9, H.main],
            [5, 16, 4, 2, H.light], [23, 16, 4, 2, H.light],
            [8, 6, 16, 9, H.main],
          ],
          front: [
            [9, 2, 14, 4, H.main], [10, 2, 12, 1, H.light],
            [9, 6, 14, 2, H.main],
            [9, 6, 3, 2, H.main], [13, 6, 2, 1, H.main], [16, 6, 3, 1, H.main], [20, 6, 3, 2, H.main],
            [8, 7, 2, 7, H.main], [22, 7, 2, 7, H.main],
            [7, 8, 1, 3, H.dark], [25, 8, 1, 3, H.dark],
            [21, 4, 2, 2, P.accent], [23, 3, 2, 2, P.accent], [22, 4, 2, 1, P.accent2],
            [11, 7, 1, 1, H.light],
          ],
        };
      }
      if (theme === 'summer') {
        return {
          back: [[8, 6, 16, 9, H.main], [8, 13, 16, 2, H.light]],
          front: [
            [9, 2, 14, 4, H.main], [10, 2, 12, 1, H.light],
            [9, 5, 14, 2, H.main], [9, 7, 4, 1, H.main], [19, 7, 4, 1, H.main],
            [8, 6, 2, 5, H.main], [22, 6, 2, 5, H.main],
            [21, 4, 3, 2, P.accent2], [21, 6, 3, 1, P.dark],
            [11, 6, 1, 1, H.light],
          ],
        };
      }
      if (theme === 'autumn') {
        return {
          back: [
            [7, 6, 18, 11, H.main], [6, 12, 4, 5, H.light], [22, 12, 4, 5, H.light],
            [5, 16, 3, 3, H.main], [24, 16, 3, 3, H.main],
          ],
          front: [
            [9, 2, 14, 4, H.main], [10, 2, 12, 1, H.light],
            [9, 6, 14, 2, H.main], [9, 6, 3, 2, H.main], [14, 6, 4, 1, H.main], [19, 6, 4, 2, H.main],
            [7, 7, 3, 8, H.main], [22, 7, 3, 8, H.main],
            [6, 10, 2, 3, H.dark], [24, 10, 2, 3, H.dark],
            [11, 7, 1, 1, H.light],
          ],
        };
      }
      if (theme === 'winter') {
        return {
          back: [
            [7, 6, 5, 14, H.main], [20, 6, 5, 14, H.main], [8, 6, 16, 10, H.main],
            [7, 18, 5, 2, H.light], [20, 18, 5, 2, H.light],
          ],
          front: [
            [9, 2, 14, 4, H.main], [10, 2, 12, 1, H.light],
            [9, 6, 14, 2, H.main],
            [7, 6, 2, 12, H.main], [23, 6, 2, 12, H.main],
            [8, 16, 1, 2, H.dark], [23, 16, 1, 2, H.dark],
            [22, 3, 3, 3, P.accent2], [23, 4, 1, 1, '#FFFFFF'],
            [21, 4, 1, 1, P.accent2], [24, 2, 1, 1, P.accent2],
            [11, 7, 1, 1, H.light],
          ],
        };
      }
      return {
        back: [
          [6, 6, 4, 13, H.main], [22, 6, 4, 13, H.main], [8, 6, 16, 10, H.main],
          [6, 17, 4, 2, H.light], [22, 17, 4, 2, H.light],
        ],
        front: [
          [9, 2, 14, 4, H.main], [10, 2, 12, 1, H.light],
          [9, 6, 14, 2, H.main], [9, 6, 4, 2, H.main], [15, 6, 2, 1, H.main], [18, 6, 5, 2, H.main],
          [7, 6, 2, 11, H.main], [23, 6, 2, 11, H.main],
          [20, 3, 4, 4, P.accent2], [20, 4, 4, 2, P.accent2], [21, 2, 2, 2, P.accent],
          [19, 4, 1, 1, P.accent], [24, 4, 1, 1, P.accent],
          [11, 7, 1, 1, H.light],
        ],
      };
    }

    function hatArt(theme, P) {
      if (theme === 'spring') {
        return [
          [9, 4, 14, 2, P.dark],
          [8, 3, 3, 3, P.accent], [9, 2, 1, 1, P.accent2],
          [13, 2, 3, 3, P.accent], [14, 1, 1, 1, P.accent2],
          [18, 3, 3, 3, P.accent], [19, 2, 1, 1, P.accent2],
          [11, 2, 1, 2, P.main], [17, 2, 1, 2, P.main], [22, 3, 1, 2, P.main],
          [10, 3, 1, 1, '#FFFFFF'],
        ];
      }
      if (theme === 'summer') {
        return [
          [6, 6, 20, 2, '#E7C27C'], [6, 8, 20, 1, '#C9A45E'],
          [10, 2, 12, 4, '#F3DCA6'], [11, 2, 10, 1, '#FFF0C8'],
          [10, 5, 12, 1, P.main],
          [14, 3, 2, 2, P.accent2], [15, 4, 1, 1, P.dark],
          [7, 6, 1, 1, '#C9A45E'], [24, 6, 1, 1, '#C9A45E'],
        ];
      }
      if (theme === 'autumn') {
        return [
          [8, 3, 16, 4, P.accent], [9, 2, 14, 1, P.accent],
          [7, 6, 17, 1, P.dark], [8, 7, 15, 1, P.dark],
          [16, 1, 2, 2, P.dark],
          [18, 2, 3, 2, P.main], [19, 1, 2, 2, P.main],
          [9, 3, 6, 1, P.light],
          [12, 4, 3, 1, '#FFFFFF', 0.25],
        ];
      }
      if (theme === 'winter') {
        return [
          [9, 2, 14, 4, P.main], [9, 4, 14, 1, P.light],
          [8, 5, 16, 2, P.light], [8, 7, 16, 1, P.dark],
          [14, 0, 4, 2, '#FFFFFF'],
          [10, 2, 1, 1, '#FFFFFF'], [13, 2, 1, 1, P.accent2], [17, 2, 1, 1, P.accent2], [20, 2, 1, 1, P.accent2],
          [9, 6, 1, 1, P.dark], [12, 6, 1, 1, P.dark], [16, 6, 1, 1, P.dark], [20, 6, 1, 1, P.dark],
        ];
      }
      return [
        [6, 7, 20, 2, P.dark], [6, 8, 20, 1, '#44307F'],
        [14, 0, 4, 1, P.main], [12, 1, 8, 1, P.main], [11, 2, 10, 2, P.main],
        [10, 4, 12, 2, P.main], [9, 6, 14, 1, P.main],
        [9, 7, 14, 2, P.dark],
        [14, 2, 2, 2, P.accent], [11, 5, 1, 1, P.accent2], [18, 5, 1, 1, P.accent2], [15, 4, 1, 1, P.accent2],
        [10, 2, 1, 1, P.light],
      ];
    }

    function faceArt(theme, P) {
      if (theme === 'spring') {
        return [
          [11, 9, 4, 1, P.accent], [11, 12, 4, 1, P.accent], [11, 9, 1, 4, P.accent], [14, 9, 1, 4, P.accent],
          [12, 10, 2, 2, '#FFF4FA', 0.5],
          [17, 9, 4, 1, P.accent], [17, 12, 4, 1, P.accent], [17, 9, 1, 4, P.accent], [20, 9, 1, 4, P.accent],
          [18, 10, 2, 2, '#FFF4FA', 0.5],
          [15, 10, 2, 1, P.accent],
          [9, 8, 2, 2, P.accent], [21, 8, 2, 2, P.accent],
          [16, 9, 1, 1, P.accent2],
        ];
      }
      if (theme === 'summer') {
        return [
          [11, 9, 4, 1, P.accent], [11, 12, 4, 1, P.accent], [11, 9, 1, 4, P.accent], [14, 9, 1, 4, P.accent],
          [12, 10, 2, 2, '#3B4055'],
          [17, 9, 4, 1, P.accent], [17, 12, 4, 1, P.accent], [17, 9, 1, 4, P.accent], [20, 9, 1, 4, P.accent],
          [18, 10, 2, 2, '#3B4055'],
          [15, 10, 2, 1, P.accent],
          [9, 10, 2, 1, P.accent], [21, 10, 2, 1, P.accent],
          [13, 10, 1, 1, '#FFFFFF'], [19, 10, 1, 1, '#FFFFFF'],
          [10, 8, 1, 1, P.accent2], [20, 8, 1, 1, P.accent2],
        ];
      }
      if (theme === 'autumn') {
        return [
          [18, 8, 4, 1, P.accent2], [18, 12, 4, 1, P.accent2], [18, 8, 1, 5, P.accent2], [21, 8, 1, 5, P.accent2],
          [19, 9, 2, 3, '#FFF8E6', 0.45],
          [22, 12, 1, 4, P.accent2], [21, 14, 2, 2, P.accent],
          [19, 8, 1, 1, '#FFFFFF'],
        ];
      }
      if (theme === 'winter') {
        return [
          [8, 9, 2, 1, P.dark], [22, 9, 2, 1, P.dark],
          [9, 9, 14, 2, P.main], [9, 8, 14, 1, P.dark],
          [10, 10, 12, 3, P.light], [10, 10, 12, 1, '#FFFFFF'],
          [12, 11, 1, 1, P.accent2], [15, 11, 1, 1, P.accent2], [18, 11, 1, 1, P.accent2],
          [10, 13, 12, 1, P.dark],
        ];
      }
      return [
        [9, 9, 14, 2, P.dark],
        [11, 8, 3, 3, P.accent], [12, 7, 1, 1, P.accent], [10, 9, 5, 1, P.accent], [11, 10, 3, 1, P.accent],
        [18, 8, 3, 3, P.accent], [19, 7, 1, 1, P.accent], [17, 9, 5, 1, P.accent], [18, 10, 3, 1, P.accent],
        [13, 8, 1, 1, P.light], [20, 8, 1, 1, P.light],
        [9, 7, 6, 1, P.light, 0.25], [17, 7, 6, 1, P.light, 0.25],
      ];
    }

    function neckArt(theme, P) {
      if (theme === 'spring') {
        return [
          [12, 15, 9, 2, P.accent], [12, 17, 7, 2, P.light],
          [18, 17, 3, 5, P.accent], [18, 21, 1, 1, P.light], [20, 21, 1, 1, P.light],
          [13, 16, 1, 1, '#FFFFFF'],
        ];
      }
      if (theme === 'summer') {
        return [
          [12, 16, 9, 1, '#E9D39B'],
          [15, 17, 3, 2, P.accent2], [16, 18, 1, 1, P.main],
          [12, 16, 1, 1, P.accent2], [20, 16, 1, 1, P.accent2],
        ];
      }
      if (theme === 'autumn') {
        return [
          [11, 15, 10, 3, P.main], [11, 17, 10, 1, P.accent],
          [18, 18, 4, 5, P.main], [18, 21, 4, 1, P.accent],
          [18, 23, 1, 1, P.dark], [20, 23, 1, 1, P.dark], [22, 23, 1, 1, P.dark],
        ];
      }
      if (theme === 'winter') {
        return [
          [11, 15, 10, 3, P.light], [11, 16, 10, 1, P.main],
          [19, 18, 4, 6, P.light], [19, 20, 4, 1, P.main],
          [19, 24, 1, 1, '#FFFFFF'], [21, 24, 1, 1, '#FFFFFF'], [23, 24, 1, 1, '#FFFFFF'],
        ];
      }
      return [
        [13, 16, 6, 1, P.accent], [12, 16, 1, 1, P.accent2], [19, 16, 1, 1, P.accent2],
        [15, 17, 2, 2, P.accent], [16, 19, 1, 1, P.light],
        [14, 17, 5, 3, P.light, 0.2],
      ];
    }

    function topArt(theme, P) {
      if (theme === 'spring') {
        return [
          [9, 18, 14, 9, P.light], [10, 18, 12, 1, P.main],
          [14, 18, 4, 2, SKIN], [15, 18, 2, 1, SKIN_D],
          [9, 26, 14, 1, P.main],
          [18, 21, 3, 3, P.main], [19, 22, 1, 1, P.accent],
          [10, 22, 2, 1, P.main], [11, 24, 2, 1, P.main],
          [12, 19, 1, 1, P.main],
        ];
      }
      if (theme === 'summer') {
        return [
          [9, 18, 14, 10, '#FFFFFF'], [9, 21, 14, 1, P.light], [9, 24, 14, 1, P.light],
          [12, 18, 8, 2, P.dark], [14, 19, 4, 2, P.accent],
          [7, 19, 3, 4, '#FFFFFF'], [22, 19, 3, 4, '#FFFFFF'],
          [7, 21, 3, 1, P.light], [22, 21, 3, 1, P.light],
          [9, 27, 14, 1, P.main],
          [15, 20, 2, 1, P.dark],
        ];
      }
      if (theme === 'autumn') {
        return [
          [9, 18, 14, 10, P.light],
          [12, 18, 1, 10, P.dark, 0.35], [17, 18, 1, 10, P.dark, 0.35], [21, 18, 1, 10, P.dark, 0.35],
          [9, 21, 14, 1, P.dark, 0.35], [9, 25, 14, 1, P.dark, 0.35],
          [12, 18, 8, 2, P.main], [15, 18, 2, 1, P.dark],
          [15, 20, 1, 1, P.accent2], [15, 23, 1, 1, P.accent2],
          [7, 19, 3, 5, P.light], [22, 19, 3, 5, P.light],
          [7, 23, 3, 1, P.main], [22, 23, 3, 1, P.main],
          [9, 27, 14, 1, P.main],
        ];
      }
      if (theme === 'winter') {
        return [
          [8, 18, 16, 11, P.main],
          [8, 21, 16, 1, P.light], [8, 24, 16, 1, P.light], [8, 27, 16, 1, P.light],
          [10, 17, 12, 2, '#FFFFFF'], [13, 17, 6, 1, P.light],
          [15, 18, 2, 11, P.accent],
          [6, 19, 4, 6, P.main], [22, 19, 4, 6, P.main],
          [6, 22, 4, 1, P.light], [22, 22, 4, 1, P.light],
          [9, 24, 3, 2, P.dark, 0.35], [20, 24, 3, 2, P.dark, 0.35],
          [8, 28, 16, 1, P.dark],
        ];
      }
      return [
        [9, 18, 14, 10, P.dark],
        [15, 18, 2, 10, P.accent], [9, 27, 14, 1, P.accent],
        [11, 20, 1, 1, P.accent2], [19, 22, 2, 2, P.accent2], [12, 24, 1, 1, P.accent2],
        [11, 17, 10, 3, P.main], [13, 17, 6, 1, '#2F2552'],
        [7, 19, 3, 6, P.dark], [22, 19, 3, 6, P.dark],
        [7, 24, 3, 1, P.accent], [22, 24, 3, 1, P.accent],
        [8, 18, 2, 2, P.main], [22, 18, 2, 2, P.main],
        [10, 19, 1, 1, P.light],
      ];
    }

    function pantsArt(theme, P) {
      if (theme === 'spring') {
        return [
          [10, 27, 13, 5, P.main],
          [10, 31, 13, 1, P.light],
          [10, 27, 13, 1, P.dark],
          [11, 32, 2, 1, P.accent], [20, 32, 2, 1, P.accent],
          [20, 28, 3, 3, P.light],
        ];
      }
      if (theme === 'summer') {
        return [
          [10, 27, 13, 6, P.main],
          [10, 31, 13, 1, P.light], [11, 32, 3, 1, P.light], [17, 32, 3, 1, P.light],
          [15, 27, 2, 1, '#FFFFFF'],
          [20, 27, 3, 6, P.accent],
          [10, 27, 13, 1, P.dark],
        ];
      }
      if (theme === 'autumn') {
        return [
          [10, 27, 13, 8, P.main],
          [11, 29, 3, 2, P.light], [18, 29, 3, 2, P.light],
          [10, 30, 13, 1, P.dark], [10, 33, 13, 1, P.accent],
          [10, 35, 13, 1, P.dark],
        ];
      }
      if (theme === 'winter') {
        return [
          [9, 27, 15, 8, P.light],
          [9, 30, 15, 1, P.main, 0.6], [9, 33, 15, 1, P.main, 0.6],
          [9, 35, 15, 1, P.dark],
          [10, 27, 1, 8, P.main], [22, 27, 1, 8, P.main],
          [14, 27, 1, 4, P.main, 0.5],
        ];
      }
      return [
        [8, 28, 16, 3, P.light], [9, 31, 14, 2, P.main], [11, 27, 10, 1, P.dark],
        [8, 33, 2, 1, P.light], [14, 33, 2, 1, P.light], [20, 33, 2, 1, P.light],
        [11, 29, 1, 1, P.accent], [19, 30, 1, 1, P.accent],
      ];
    }

    function shoesArt(theme, P) {
      if (theme === 'spring') {
        return [
          [10, 34, 6, 2, P.light], [10, 36, 6, 1, P.main],
          [12, 34, 2, 1, P.accent], [10, 33, 2, 1, P.accent],
          [17, 34, 6, 2, P.light], [17, 36, 6, 1, P.main],
          [19, 34, 2, 1, P.accent], [21, 33, 2, 1, P.accent],
        ];
      }
      if (theme === 'summer') {
        return [
          [10, 35, 6, 1, P.accent], [12, 34, 2, 1, P.dark],
          [17, 35, 6, 1, P.accent], [19, 34, 2, 1, P.dark],
          [10, 36, 6, 1, P.accent2], [17, 36, 6, 1, P.accent2],
        ];
      }
      if (theme === 'autumn') {
        return [
          [10, 31, 6, 5, P.dark], [10, 36, 6, 1, '#4A3A2E'],
          [11, 32, 2, 1, P.light], [11, 34, 2, 1, P.light],
          [17, 31, 6, 5, P.dark], [17, 36, 6, 1, '#4A3A2E'],
          [18, 32, 2, 1, P.light], [18, 34, 2, 1, P.light],
        ];
      }
      if (theme === 'winter') {
        return [
          [9, 31, 7, 5, P.light], [9, 31, 7, 1, '#FFFFFF'], [9, 36, 7, 1, P.dark],
          [10, 33, 2, 2, P.main], [15, 33, 1, 1, P.main],
          [16, 31, 7, 5, P.light], [16, 31, 7, 1, '#FFFFFF'], [16, 36, 7, 1, P.dark],
          [17, 33, 2, 2, P.main], [22, 33, 1, 1, P.main],
        ];
      }
      return [
        [10, 32, 6, 4, P.main], [10, 36, 6, 1, P.light],
        [11, 33, 2, 2, P.accent], [15, 32, 1, 2, P.accent],
        [17, 32, 6, 4, P.main], [17, 36, 6, 1, P.light],
        [18, 33, 2, 2, P.accent], [22, 32, 1, 2, P.accent],
      ];
    }

    function handItemArt(theme, P, side) {
      if (side === 'left') {
        if (theme === 'spring') {
          return [
            [3, 27, 6, 4, '#C98A5A'], [4, 25, 1, 2, '#A9703F'], [7, 25, 1, 2, '#A9703F'], [5, 24, 3, 1, '#A9703F'],
            [3, 29, 6, 1, '#A9703F'],
            [3, 24, 3, 2, P.accent], [7, 25, 2, 2, P.light], [4, 23, 1, 1, P.accent2],
          ];
        }
        if (theme === 'summer') {
          return [
            [5, 29, 3, 3, '#E3AE68'], [6, 30, 1, 1, '#C98A4A'],
            [4, 26, 4, 3, P.accent], [5, 25, 2, 1, P.light], [6, 24, 1, 1, '#FF6B7A'],
          ];
        }
        if (theme === 'autumn') {
          return [
            [1, 21, 9, 3, P.accent], [1, 24, 2, 1, P.dark], [4, 24, 2, 1, P.dark], [7, 24, 2, 1, P.dark],
            [4, 21, 1, 3, P.light, 0.5], [7, 21, 1, 3, P.light, 0.5],
            [5, 24, 1, 7, '#8A5A3A'], [5, 31, 2, 1, '#8A5A3A'],
          ];
        }
        if (theme === 'winter') {
          return [
            [4, 28, 4, 4, '#FFFFFF'], [5, 25, 3, 3, '#FFFFFF'],
            [5, 26, 1, 1, '#3E3A57'], [7, 26, 1, 1, '#3E3A57'],
            [8, 26, 1, 1, '#FF9C42'], [4, 28, 4, 1, P.main],
            [3, 27, 1, 1, '#8A6A4A'], [8, 29, 1, 1, '#8A6A4A'],
          ];
        }
        return [
          [3, 26, 6, 6, P.dark], [4, 27, 4, 4, '#FFF8E6'], [3, 26, 1, 6, P.accent],
          [6, 28, 2, 2, P.accent2], [2, 25, 8, 8, P.light, 0.18],
        ];
      }
      if (theme === 'spring') {
        return [
          [24, 27, 5, 4, P.main], [25, 25, 1, 2, P.dark], [27, 25, 1, 2, P.dark], [26, 24, 2, 1, P.dark],
          [28, 28, 2, 1, P.dark], [30, 29, 1, 2, P.light],
          [25, 29, 3, 1, P.light],
        ];
      }
      if (theme === 'summer') {
        return [
          [26, 25, 2, 1, P.light], [25, 26, 4, 1, P.accent], [24, 27, 6, 2, P.accent2],
          [25, 29, 4, 1, '#FFFFFF'], [26, 30, 2, 1, P.accent],
        ];
      }
      if (theme === 'autumn') {
        return [
          [24, 26, 6, 5, P.accent, 0.25],
          [25, 25, 1, 6, '#8A5A3A'], [29, 25, 1, 6, '#8A5A3A'], [25, 30, 5, 1, '#8A5A3A'],
          [26, 26, 3, 4, P.accent2], [27, 23, 1, 2, '#8A5A3A'],
        ];
      }
      if (theme === 'winter') {
        return [
          [26, 23, 1, 9, P.light], [27, 23, 1, 9, P.dark, 0.4],
          [24, 21, 5, 1, P.accent2], [26, 19, 1, 5, P.accent2], [25, 20, 1, 1, P.accent2], [27, 20, 1, 1, P.accent2],
          [23, 18, 7, 7, P.light, 0.25],
        ];
      }
      return [
        [26, 24, 1, 8, '#B98A4A'],
        [25, 19, 3, 1, P.accent], [24, 20, 5, 1, P.accent], [25, 21, 3, 1, P.accent], [26, 22, 1, 1, P.accent],
        [23, 18, 7, 7, P.accent, 0.22],
      ];
    }

    function backArt(theme, P) {
      if (theme === 'spring') {
        return [
          [2, 14, 7, 2, P.light], [1, 16, 8, 4, P.light], [2, 20, 6, 4, P.light], [3, 24, 4, 3, P.light],
          [3, 17, 2, 2, P.accent], [5, 21, 2, 2, P.accent2], [2, 16, 1, 4, P.main], [3, 20, 1, 4, P.main],
          [23, 14, 7, 2, P.light], [23, 16, 8, 4, P.light], [24, 20, 6, 4, P.light], [25, 24, 4, 3, P.light],
          [27, 17, 2, 2, P.accent], [25, 21, 2, 2, P.accent2], [29, 16, 1, 4, P.main], [28, 20, 1, 4, P.main],
        ];
      }
      if (theme === 'summer') {
        return [
          [3, 10, 4, 19, P.accent], [4, 9, 2, 1, P.accent], [4, 29, 2, 1, P.accent],
          [5, 12, 1, 15, P.light], [6, 10, 1, 19, P.dark, 0.3], [7, 26, 2, 2, P.dark],
        ];
      }
      if (theme === 'autumn') {
        return [
          [7, 17, 18, 11, P.accent], [9, 19, 14, 7, P.dark, 0.35],
          [7, 28, 2, 2, P.accent], [12, 28, 2, 2, P.accent], [17, 28, 2, 2, P.accent], [22, 28, 2, 2, P.accent],
          [9, 17, 14, 1, P.main],
          [11, 21, 2, 1, P.light], [17, 24, 2, 1, P.light],
        ];
      }
      if (theme === 'winter') {
        return [
          [7, 17, 18, 12, P.light], [7, 17, 18, 2, '#FFFFFF'], [7, 29, 18, 1, '#FFFFFF'],
          [10, 22, 1, 1, P.main], [17, 25, 1, 1, P.main], [21, 21, 1, 1, P.main],
          [13, 20, 1, 1, P.main], [19, 27, 1, 1, P.main],
        ];
      }
      return [
        [1, 13, 7, 3, P.main], [0, 16, 9, 5, P.main], [1, 21, 7, 5, P.main], [3, 26, 4, 3, P.main],
        [3, 17, 2, 2, P.accent], [5, 23, 1, 1, P.accent2], [2, 16, 1, 4, P.light],
        [23, 13, 7, 3, P.main], [22, 16, 9, 5, P.main], [23, 21, 7, 5, P.main], [25, 26, 4, 3, P.main],
        [27, 17, 2, 2, P.accent], [25, 23, 1, 1, P.accent2], [29, 16, 1, 4, P.light],
      ];
    }

    function artFor(item) {
      const theme = item.theme;
      const P = THEME_BY_ID[theme];
      if (item.slot === 'hair') return hairArt(theme, P);
      if (item.slot === 'hat') return { main: hatArt(theme, P) };
      if (item.slot === 'face') return { main: faceArt(theme, P) };
      if (item.slot === 'neck') return { main: neckArt(theme, P) };
      if (item.slot === 'top') return { main: topArt(theme, P) };
      if (item.slot === 'pants') return { main: pantsArt(theme, P) };
      if (item.slot === 'shoes') return { main: shoesArt(theme, P) };
      if (item.slot === 'left') return { main: handItemArt(theme, P, 'left') };
      if (item.slot === 'right') return { main: handItemArt(theme, P, 'right') };
      return { back: backArt(theme, P) };
    }

    function itemFor(equipped, slot) {
      const id = equipped && equipped[slot];
      return id ? ITEM_BY_ID[id] || null : null;
    }

    function Sparkle(props) {
      const size = props.size || 10;
      return h('svg', { width: size, height: size, viewBox: '0 0 8 8', 'aria-hidden': true, className: props.className, style: props.style },
        h('rect', { x: 3, y: 0, width: 2, height: 2, fill: props.color || '#FFD469' }),
        h('rect', { x: 0, y: 3, width: 2, height: 2, fill: props.color || '#FFD469' }),
        h('rect', { x: 6, y: 3, width: 2, height: 2, fill: props.color || '#FFD469' }),
        h('rect', { x: 3, y: 6, width: 2, height: 2, fill: props.color || '#FFD469' }),
        h('rect', { x: 3, y: 3, width: 2, height: 2, fill: props.color || '#FFD469' })
      );
    }

    function Sprite(props) {
      const gender = props.gender === 'boy' ? 'boy' : 'girl';
      const equipped = props.equipped || {};
      const idle = props.idle !== false;
      const stageLevel = Math.max(0, Math.min(3, Number(props.stage) || 0));
      const hair = itemFor(equipped, 'hair');
      const back = itemFor(equipped, 'back');
      const top = itemFor(equipped, 'top');
      const pants = itemFor(equipped, 'pants');
      const shoes = itemFor(equipped, 'shoes');
      const face = itemFor(equipped, 'face');
      const neck = itemFor(equipped, 'neck');
      const hat = itemFor(equipped, 'hat');
      const left = itemFor(equipped, 'left');
      const right = itemFor(equipped, 'right');
      const hairShape = hair ? artFor(hair) : baseHair(gender);
      const backShape = back ? artFor(back) : null;
      const topShape = top ? artFor(top) : null;
      const pantsShape = pants ? artFor(pants) : null;
      const shoesShape = shoes ? artFor(shoes) : null;
      const faceShape = face ? artFor(face) : null;
      const neckShape = neck ? artFor(neck) : null;
      const hatShape = hat ? artFor(hat) : null;
      const leftShape = left ? artFor(left) : null;
      const rightShape = right ? artFor(right) : null;
      const aura = stageLevel >= 3
        ? [[2, 9, 1, 1, '#FFD469'], [29, 10, 1, 1, '#FFD469'], [4, 24, 1, 1, '#FFE9A3'], [27, 25, 1, 1, '#FFE9A3'], [8, 35, 1, 1, '#FFD469'], [23, 35, 1, 1, '#FFD469'], [15, 0, 1, 1, '#FFF3C4'], [11, 2, 1, 1, '#FFE9A3'], [20, 2, 1, 1, '#FFE9A3'], [16, 4, 1, 1, '#FFD469']]
        : stageLevel === 2
          ? [[4, 19, 1, 1, '#9BE7C4'], [27, 20, 1, 1, '#9BE7C4'], [7, 33, 1, 1, '#8FE0B6'], [24, 33, 1, 1, '#8FE0B6'], [15, 2, 1, 1, '#C8F4DC'], [16, 5, 1, 1, '#9BE7C4']]
          : stageLevel === 1
            ? [[6, 34, 1, 1, '#9BE7C4'], [25, 34, 1, 1, '#9BE7C4'], [16, 4, 1, 1, '#C8F4DC']]
            : [];
      const cssClass = 'st-svg' + (idle ? ' st-idle' : '') + (props.happy ? ' st-happy' : '') + (props.className ? ' ' + props.className : '');
      return h('svg', {
        className: cssClass,
        viewBox: '0 0 32 40',
        role: 'img',
        'aria-label': props.label || '',
        shapeRendering: 'crispEdges',
        style: props.style,
      },
        aura.length ? h('g', { className: 'st-aura' }, R(aura)) : null,
        h('g', null, R(BODY.shadow)),
        h('g', { className: idle ? 'st-bob' : undefined },
          backShape ? h('g', null, R(backShape.back || backShape.main || [])) : null,
          h('g', null, R(hairShape.back || [])),
          h('g', null, R(BODY.legs)),
          pantsShape ? null : h('g', null, R(BODY.pants)),
          shoesShape ? null : h('g', null, R(BODY.shoes)),
          pantsShape ? h('g', null, R(pantsShape.main || [])) : null,
          shoesShape ? h('g', null, R(shoesShape.main || [])) : null,
          h('g', null, R(BODY.torso)),
          h('g', null, R(BODY.arms)),
          topShape ? h('g', null, R(topShape.main || [])) : h('g', null, R(BODY.top)),
          h('g', null, R(BODY.hands)),
          h('g', null, R(BODY.neck)),
          h('g', null, R(BODY.head)),
          h('g', null, R(BODY.ears)),
          h('g', { className: idle ? 'st-blink' : undefined }, R(BODY.eyes)),
          h('g', null, R(BODY.face)),
          h('g', { className: idle ? 'st-hair' : undefined }, R(hairShape.front || [])),
          faceShape ? h('g', null, R(faceShape.main || [])) : null,
          neckShape ? h('g', null, R(neckShape.main || [])) : null,
          hatShape ? h('g', null, R(hatShape.main || [])) : null,
          leftShape ? h('g', { className: idle ? 'st-sway-l' : undefined }, R(leftShape.main || [])) : null,
          rightShape ? h('g', { className: idle ? 'st-sway-r' : undefined }, R(rightShape.main || [])) : null,
          h('g', { className: 'st-sparks' },
            h('rect', { className: 'st-twinkle', x: 4, y: 10, width: 1, height: 1, fill: '#FFD469' }),
            h('rect', { className: 'st-twinkle st-d2', x: 27, y: 15, width: 1, height: 1, fill: '#FF9FC4' }),
            h('rect', { className: 'st-twinkle st-d3', x: 6, y: 24, width: 1, height: 1, fill: '#8FE0B6' })
          )
        )
      );
    }

    function Scenery(props) {
      const season = props.season || 'spring';
      const palette = season === 'summer'
        ? { back: '#D6F2F0', mid: '#C2EBE6', front: '#B2E3C1' }
        : season === 'autumn'
          ? { back: '#F7E6C8', mid: '#F0D3A6', front: '#C9E8C6' }
          : season === 'winter'
            ? { back: '#EAF3FF', mid: '#DCEBFF', front: '#CDE3FA' }
            : { back: '#DDF3E4', mid: '#CDEDD9', front: '#B9E6C9' };
      const flower = season === 'autumn' ? '#E4584B' : season === 'winter' ? '#FFFFFF' : season === 'summer' ? '#FFB05C' : '#FF9FC4';
      return h('svg', {
        className: 'st-scene',
        viewBox: '0 0 320 180',
        preserveAspectRatio: 'xMidYMax slice',
        'aria-hidden': true,
        shapeRendering: 'crispEdges',
      },
        h('defs', null,
          h('linearGradient', { id: 'spout-sky', x1: '0', y1: '0', x2: '0', y2: '1' },
            h('stop', { offset: '0%', stopColor: '#E8F8FF' }),
            h('stop', { offset: '100%', stopColor: '#FAFFF7' })
          )
        ),
        h('rect', { x: 0, y: 0, width: 320, height: 180, fill: 'url(#spout-sky)' }),
        h('g', { opacity: 0.9 },
          h('rect', { x: 248, y: 12, width: 20, height: 4, fill: '#FFE38A' }),
          h('rect', { x: 244, y: 16, width: 28, height: 12, fill: '#FFEAA6' }),
          h('rect', { x: 248, y: 28, width: 20, height: 4, fill: '#FFE38A' }),
          h('rect', { x: 240, y: 20, width: 4, height: 4, fill: '#FFE38A' }),
          h('rect', { x: 272, y: 20, width: 4, height: 4, fill: '#FFE38A' })
        ),
        h('g', { fill: '#FFFFFF', opacity: 0.92 },
          h('rect', { x: 28, y: 30, width: 26, height: 6 }),
          h('rect', { x: 34, y: 26, width: 14, height: 4 }),
          h('rect', { x: 64, y: 32, width: 20, height: 5 }),
          h('rect', { x: 190, y: 24, width: 24, height: 6 }),
          h('rect', { x: 196, y: 20, width: 12, height: 4 }),
          h('rect', { x: 140, y: 48, width: 16, height: 4, opacity: 0.6 })
        ),
        h('rect', { x: -30, y: 120, width: 230, height: 70, rx: 40, fill: palette.back }),
        h('rect', { x: 150, y: 128, width: 220, height: 70, rx: 40, fill: palette.mid }),
        h('rect', { x: 40, y: 142, width: 260, height: 50, rx: 28, fill: palette.front }),
        h('rect', { x: 0, y: 152, width: 320, height: 28, fill: '#AEE0BE' }),
        h('g', null,
          h('rect', { x: 30, y: 132, width: 4, height: 16, fill: '#B08A64' }),
          h('rect', { x: 22, y: 118, width: 20, height: 14, rx: 6, fill: '#8ED9B0' }),
          h('rect', { x: 26, y: 112, width: 12, height: 10, rx: 5, fill: '#A6E6C2' })
        ),
        h('g', null,
          h('rect', { x: 286, y: 138, width: 3, height: 12, fill: '#B08A64' }),
          h('rect', { x: 278, y: 128, width: 18, height: 12, rx: 5, fill: '#8ED9B0' }),
          h('rect', { x: 282, y: 123, width: 10, height: 8, rx: 4, fill: '#A6E6C2' })
        ),
        h('g', null,
          h('rect', { x: 251, y: 124, width: 34, height: 28, fill: '#FFF4E2' }),
          h('rect', { x: 245, y: 116, width: 46, height: 8, fill: '#FFB3A0' }),
          h('rect', { x: 245, y: 112, width: 38, height: 4, fill: '#FFC2B2' }),
          h('rect', { x: 262, y: 138, width: 10, height: 14, fill: '#C98A5A' }),
          h('rect', { x: 274, y: 130, width: 8, height: 8, fill: '#BDEBF7' }),
          h('rect', { x: 276, y: 132, width: 4, height: 4, fill: '#8FD3F0' })
        ),
        h('g', null,
          h('rect', { x: 96, y: 154, width: 2, height: 6, fill: '#5FA97C' }),
          h('rect', { x: 93, y: 151, width: 4, height: 3, fill: flower }),
          h('rect', { x: 98, y: 150, width: 4, height: 3, fill: flower }),
          h('rect', { x: 132, y: 158, width: 2, height: 5, fill: '#5FA97C' }),
          h('rect', { x: 129, y: 155, width: 4, height: 3, fill: season === 'autumn' ? '#FFE6A0' : flower }),
          h('rect', { x: 212, y: 155, width: 2, height: 6, fill: '#5FA97C' }),
          h('rect', { x: 209, y: 151, width: 4, height: 3, fill: flower }),
          h('rect', { x: 215, y: 152, width: 3, height: 2, fill: season === 'winter' ? '#DDEBFF' : '#FFFFFF' })
        ),
        h('g', { fill: flower, opacity: 0.9 },
          h('rect', { className: 'st-twinkle', x: 46, y: 62, width: 3, height: 3 }),
          h('rect', { className: 'st-twinkle st-d2', x: 118, y: 40, width: 2, height: 2 }),
          h('rect', { className: 'st-twinkle st-d3', x: 208, y: 76, width: 3, height: 3 }),
          h('rect', { className: 'st-twinkle st-d2', x: 164, y: 96, width: 2, height: 2 }),
          h('rect', { className: 'st-twinkle', x: 286, y: 60, width: 2, height: 2 })
        )
      );
    }
    /* ------------------------------------------------------------------
     * Design system: bright paper, mint + sky + lilac, chunky pixel edges.
     * ------------------------------------------------------------------ */
    const GAME_CSS = `
      @keyframes st-fade { from { opacity: 0; } to { opacity: 1; } }
      @keyframes st-pop { 0% { opacity: 0; transform: translateY(10px) scale(.97); } 100% { opacity: 1; transform: none; } }
      @keyframes st-rise { 0% { opacity: 0; transform: translateY(14px); } 100% { opacity: 1; transform: none; } }
      @keyframes st-bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
      @keyframes st-blink { 0%, 90%, 100% { transform: scaleY(1); } 94%, 97% { transform: scaleY(.12); } }
      @keyframes st-sway { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(1.4deg); } }
      @keyframes st-sway-l { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(-2.4deg); } }
      @keyframes st-sway-r { 0%, 100% { transform: rotate(0deg); } 50% { transform: rotate(2.6deg); } }
      @keyframes st-hop { 0% { transform: translateY(0) scale(1); } 30% { transform: translateY(-10px) scale(1.03, .97); } 55% { transform: translateY(0) scale(.98, 1.02); } 75% { transform: translateY(-4px); } 100% { transform: translateY(0); } }
      @keyframes st-twinkle { 0%, 100% { opacity: 0; } 45% { opacity: 1; } }
      @keyframes st-float-heart { 0% { opacity: 0; transform: translateY(0) scale(.8); } 25% { opacity: 1; } 100% { opacity: 0; transform: translateY(-46px) scale(1.1); } }
      @keyframes st-toast { 0% { opacity: 0; transform: translate(-50%, 10px); } 100% { opacity: 1; transform: translate(-50%, 0); } }
      @keyframes st-shake { 0%, 100% { transform: translateX(0); } 20%, 60% { transform: translateX(-6px); } 40%, 80% { transform: translateX(6px); } }
      @keyframes st-confetti { 0% { opacity: 0; transform: translateY(-20px) rotate(0); } 20% { opacity: 1; } 100% { opacity: 0; transform: translateY(230px) rotate(220deg); } }
      @keyframes st-pulse { 0%, 100% { box-shadow: 0 0 0 0 rgba(127, 211, 168, .5); } 50% { box-shadow: 0 0 0 7px rgba(127, 211, 168, 0); } }

      .st-frame, .st-frame *, .st-frame *::before, .st-frame *::after { box-sizing: border-box; }
      .st-overlay {
        position: fixed; inset: 0; z-index: 46; display: grid; place-items: center; padding: 14px;
        background: rgba(43, 36, 66, .42); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
        animation: st-fade .18s ease; color: #3E3A57; text-align: left; pointer-events: auto;
        font-family: "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", system-ui, -apple-system, sans-serif;
        font-size: 13px; line-height: 1.45;
      }
      .st-frame {
        --ink: #3E3A57; --muted: #8E89A8; --line: #EFEAF8; --paper: #FFFDF7;
        --mint: #7FD3A8; --mint-d: #2E8F6B; --sky: #5EC8EC; --pink: #FF9FC4; --gold: #FFD469; --lilac: #9E82FF;
        position: relative; display: flex; flex-direction: column; overflow: hidden;
        width: min(1120px, 100%); height: min(810px, 100%);
        background: var(--paper); border-radius: 26px;
        box-shadow: 0 40px 100px -32px rgba(34, 26, 60, .55), 0 0 0 1px rgba(255, 255, 255, .5);
        animation: st-rise .24s cubic-bezier(.2, .8, .2, 1);
      }
      .st-frame::before {
        content: ""; position: absolute; left: 0; right: 0; top: 63px; height: 3px; z-index: 6; opacity: .7;
        background: linear-gradient(90deg, #7FD3A8, #5EC8EC, #9E82FF, #FF9FC4, #FFD469);
        pointer-events: none;
      }
      .st-head { display: flex; align-items: center; gap: 10px; flex: none; height: 64px; padding: 0 14px 0 16px; background: #FFFFFF; }
      .st-brand { display: flex; align-items: center; gap: 9px; min-width: 0; }
      .st-logo { display: grid; place-items: center; width: 38px; height: 38px; flex: none; border-radius: 12px; background: linear-gradient(135deg, #E9FBF2, #E4F5FF); border: 2px solid #DFF3E9; }
      .st-brand-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
      .st-brand-title { font-size: 15.5px; font-weight: 900; letter-spacing: .01em; line-height: 1.1; white-space: nowrap; }
      .st-brand-sub { font-size: 8.5px; font-weight: 800; letter-spacing: .16em; color: #A39DBA; white-space: nowrap; }
      .st-nav { display: flex; gap: 3px; margin-left: 8px; overflow-x: auto; scrollbar-width: none; }
      .st-nav::-webkit-scrollbar { display: none; }
      .st-nav-btn { display: inline-flex; align-items: center; gap: 5px; height: 34px; padding: 0 10px; border: 0; border-radius: 10px; background: transparent; color: #7B7597; font: inherit; font-size: 12px; font-weight: 800; white-space: nowrap; cursor: pointer; }
      .st-nav-btn:hover { background: #F6F3FC; color: var(--ink); }
      .st-nav-btn.on { background: #EAFBF2; color: var(--mint-d); box-shadow: inset 0 0 0 1.5px #C7EEDA; }
      .st-nav-btn:focus-visible { outline: 2px solid var(--mint); outline-offset: 1px; }
      .st-head-right { display: flex; align-items: center; gap: 4px; margin-left: auto; flex: none; }
      .st-icon-btn { display: grid; place-items: center; width: 34px; height: 34px; border: 0; border-radius: 10px; background: transparent; color: #8E89A8; cursor: pointer; }
      .st-icon-btn:hover { background: #F6F3FC; color: var(--ink); }
      .st-icon-btn:focus-visible { outline: 2px solid var(--mint); outline-offset: 1px; }
      .st-body { flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; overscroll-behavior: contain; scrollbar-width: thin; }

      .st-btn { display: inline-flex; align-items: center; justify-content: center; gap: 6px; height: 38px; padding: 0 16px; border: 0; border-radius: 12px; background: #F4F1FB; color: #655A9A; box-shadow: 0 3px 0 #E6DFF6; font: inherit; font-size: 12.5px; font-weight: 800; cursor: pointer; transition: transform .08s ease, box-shadow .08s ease, filter .12s ease; white-space: nowrap; }
      .st-btn:hover { filter: brightness(.985); }
      .st-btn:active { transform: translateY(2px); box-shadow: 0 1px 0 #E6DFF6; }
      .st-btn:focus-visible { outline: 2px solid var(--mint); outline-offset: 2px; }
      .st-btn.primary { background: linear-gradient(180deg, #93E3BB, #6FCDA0); color: #17543B; box-shadow: 0 3px 0 #56B98B; }
      .st-btn.primary:active { box-shadow: 0 1px 0 #56B98B; }
      .st-btn.sky { background: linear-gradient(180deg, #8EDCF7, #5EC8EC); color: #104B60; box-shadow: 0 3px 0 #3FA8CB; }
      .st-btn.sky:active { box-shadow: 0 1px 0 #3FA8CB; }
      .st-btn.gold { background: linear-gradient(180deg, #FFE393, #FFD469); color: #7A5A00; box-shadow: 0 3px 0 #E1B342; }
      .st-btn.gold:active { box-shadow: 0 1px 0 #E1B342; }
      .st-btn.ghost { background: #FFFFFF; box-shadow: 0 3px 0 #F0EBFA; color: #6B6588; border: 2px solid var(--line); }
      .st-btn.danger { background: #FFF1ED; color: #B94B38; box-shadow: 0 3px 0 #F3D8D1; }
      .st-btn.small { height: 31px; padding: 0 11px; font-size: 11.5px; border-radius: 10px; }
      .st-btn.icon { width: 38px; padding: 0; }
      .st-btn.wide { width: 100%; }
      .st-btn:disabled { opacity: .4; cursor: not-allowed; transform: none; box-shadow: none; }
      .st-btn.ghost:disabled { box-shadow: none; }

      .st-card { background: #FFFFFF; border: 2px solid var(--line); border-radius: 18px; padding: 14px; box-shadow: 0 6px 0 rgba(190, 180, 230, .08); }
      .st-card.grow { flex: 1; display: flex; flex-direction: column; min-height: 0; }
      .st-card-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 9px; }
      .st-card-title { display: flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 900; color: var(--ink); }
      .st-card-sub { font-size: 10.5px; font-weight: 700; color: var(--muted); }
      .st-bar { height: 8px; border-radius: 99px; background: #F2EEFA; overflow: hidden; }
      .st-bar > i { display: block; height: 100%; border-radius: 99px; background: linear-gradient(90deg, #7FD3A8, #5EC8EC); transition: width .25s ease; }
      .st-bar.gold > i { background: linear-gradient(90deg, #FFD469, #FFB05C); }

      .st-chip { display: inline-flex; align-items: center; gap: 4px; padding: 4px 9px; border-radius: 999px; background: rgba(255, 255, 255, .88); border: 1.5px solid #E6F1E9; color: #4C7A63; font-size: 10.5px; font-weight: 800; white-space: nowrap; }
      .st-chip.hot { color: #C25E4A; border-color: #FFDCD1; background: #FFF7F2; }
      .st-chip.gold { color: #8A6500; border-color: #F3DEA2; background: #FFF9E4; }
      .st-chip.lilac { color: #6550B8; border-color: #E2D9FB; background: #F6F2FF; }

      .st-home { display: grid; grid-template-columns: 1.15fr .85fr; gap: 16px; padding: 16px; min-height: 100%; align-items: stretch; }
      .st-stage { position: relative; display: flex; flex-direction: column; overflow: hidden; min-height: 556px; border-radius: 22px; border: 2px solid #E2F1E8; background: linear-gradient(180deg, #EAF8FF, #F7FFF9 55%, #EDFBF0); }
      .st-scene { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
      .st-stage-chips { position: absolute; z-index: 4; top: 12px; left: 12px; right: 12px; display: flex; gap: 6px; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; }
      .st-hero { position: relative; z-index: 2; flex: 1; display: flex; align-items: flex-end; justify-content: center; padding: 20px 0 112px; cursor: pointer; -webkit-tap-highlight-color: transparent; }
      .st-hero .st-svg { width: clamp(168px, 19vw, 236px); height: auto; filter: drop-shadow(0 14px 10px rgba(80, 130, 100, .16)); }
      .st-bubble { position: absolute; z-index: 4; top: 62px; right: 14px; max-width: 176px; padding: 8px 11px; border-radius: 13px 13px 13px 4px; background: #FFFFFF; border: 2px solid #EAF0FA; color: #5B5578; font-size: 11.5px; font-weight: 700; line-height: 1.45; box-shadow: 0 5px 0 rgba(170, 190, 220, .12); }
      .st-bubble::after { content: ""; position: absolute; left: -6px; bottom: 8px; width: 8px; height: 8px; background: #FFFFFF; border-left: 2px solid #EAF0FA; border-bottom: 2px solid #EAF0FA; transform: skewX(28deg); }
      .st-plate { position: absolute; z-index: 4; left: 14px; right: 14px; bottom: 14px; padding: 9px 12px 10px; border-radius: 16px; background: rgba(255, 255, 255, .92); border: 2px solid #E7F4EC; -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px); box-shadow: 0 6px 0 rgba(160, 210, 180, .14); }
      .st-plate-row { display: flex; align-items: center; gap: 7px; min-width: 0; }
      .st-plate-name { font-size: 15px; font-weight: 900; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .st-plate-tag { flex: none; padding: 2px 8px; border-radius: 999px; background: #EAFBF2; color: var(--mint-d); font-size: 10px; font-weight: 800; }
      .st-plate-tag.pink { background: #FFF0F7; color: #C2517F; }
      .st-growth { display: flex; align-items: center; gap: 8px; margin-top: 7px; color: #7E8B84; font-size: 10px; font-weight: 700; }
      .st-growth .st-bar { flex: 1; height: 7px; background: #EFF5F0; }
      .st-growth .st-bar > i { background: linear-gradient(90deg, #9BE7C4, #5EC8EC); }
      .st-hearts { position: absolute; z-index: 5; left: 50%; bottom: 150px; width: 0; height: 0; pointer-events: none; }
      .st-heart { position: absolute; left: -22px; bottom: 0; animation: st-float-heart 1.1s ease-out forwards; color: #FF8FB8; }
      .st-hint { position: absolute; z-index: 4; left: 50%; bottom: 108px; transform: translateX(-50%); font-size: 9.5px; font-weight: 800; letter-spacing: .08em; color: #9DB7A8; white-space: nowrap; pointer-events: none; }

      .st-col { display: flex; flex-direction: column; gap: 14px; min-height: 0; }
      .st-stat-row { display: flex; gap: 8px; }
      .st-stat { flex: 1; min-width: 0; padding: 8px 10px; border-radius: 12px; background: #FBFAFE; border: 1.5px solid #F3EFFB; }
      .st-stat b { display: block; font-size: 16px; font-weight: 900; color: var(--ink); line-height: 1.1; }
      .st-stat span { display: block; margin-top: 1px; font-size: 10px; font-weight: 700; color: var(--muted); }
      .st-mini { display: flex; align-items: center; gap: 7px; padding: 4px 0; font-size: 11.5px; color: #5B5578; }
      .st-mini-dot { width: 8px; height: 8px; flex: none; border-radius: 2px; background: #EAE5F5; }
      .st-mini-dot.on { background: var(--mint); box-shadow: 0 0 0 2px #E7F9F0; }
      .st-mini-time { margin-left: auto; font-size: 10px; color: #A39DBA; font-weight: 700; font-variant-numeric: tabular-nums; }
      .st-set-line { display: flex; align-items: center; gap: 7px; padding: 3px 0; font-size: 11px; font-weight: 700; color: #6B6588; }
      .st-set-dot { width: 9px; height: 9px; border-radius: 3px; flex: none; }
      .st-set-line .st-bar { flex: 1; height: 6px; }
      .st-set-line b { margin-left: auto; font-size: 10px; color: #A39DBA; font-weight: 800; font-variant-numeric: tabular-nums; }
      .st-actions { display: flex; gap: 8px; margin-top: auto; padding-top: 10px; }
      .st-actions .st-btn { flex: 1; }
      .st-link { display: inline-flex; align-items: center; gap: 4px; border: 0; background: transparent; color: #9A93B5; font: inherit; font-size: 10.5px; font-weight: 800; cursor: pointer; padding: 4px 2px; }
      .st-link:hover { color: #655A9A; }
      .st-link:focus-visible { outline: 2px solid var(--mint); outline-offset: 1px; border-radius: 6px; }

      .st-tasks { display: grid; grid-template-columns: 1.38fr .62fr; gap: 16px; padding: 16px; align-items: start; }
      .st-page-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 10px; margin-bottom: 12px; }
      .st-page-title { font-size: 19px; font-weight: 900; letter-spacing: .01em; line-height: 1.15; }
      .st-page-sub { margin-top: 3px; font-size: 11px; font-weight: 600; color: var(--muted); }
      .st-date-tag { flex: none; padding: 5px 10px; border-radius: 10px; background: #F4F1FB; color: #655A9A; font-size: 10.5px; font-weight: 800; }
      .st-progress-line { display: flex; align-items: center; gap: 9px; margin: 10px 0 2px; }
      .st-progress-line .st-bar { flex: 1; }
      .st-progress-line b { font-size: 11px; color: #6B6588; font-weight: 800; font-variant-numeric: tabular-nums; white-space: nowrap; }
      .st-task-list { display: flex; flex-direction: column; gap: 9px; margin-top: 12px; }
      .st-task { display: grid; grid-template-columns: 32px 1fr; gap: 10px; padding: 10px 11px; border-radius: 14px; border: 2px solid #F1ECFA; background: #FFFFFF; transition: border-color .14s ease, opacity .14s ease; }
      .st-task.running { border-color: #BFE8F8; background: #FAFDFF; }
      .st-task.done { border-color: #DDF3E7; background: #F8FEFB; }
      .st-task.late { border-color: #FCE1DA; background: #FFFBF9; }
      .st-task.invalid { border-color: #F7D9D4; }
      .st-task-index { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 10px; background: #F5F2FC; color: #8B84A7; font-size: 12px; font-weight: 900; }
      .st-task-index.on { background: #E7F9F0; color: var(--mint-d); }
      .st-task-index.late { background: #FFF0EB; color: #C25E4A; }
      .st-task-main { min-width: 0; }
      .st-task-top { display: flex; align-items: center; gap: 8px; }
      .st-task-title-input { flex: 1; min-width: 0; height: 25px; padding: 0; border: 0; background: transparent; color: var(--ink); font: inherit; font-size: 13px; font-weight: 800; outline: none; border-bottom: 1.5px dashed transparent; }
      .st-task-title-input:hover { border-bottom-color: #E5DFF2; }
      .st-task-title-input:focus { border-bottom-color: var(--mint); }
      .st-task-title-input:disabled { color: #6B6588; }
      .st-status { flex: none; padding: 2.5px 8px; border-radius: 999px; font-size: 9.5px; font-weight: 800; white-space: nowrap; }
      .st-status.todo { background: #F3F0FB; color: #8B84A7; }
      .st-status.run { background: #EAF7FF; color: #2C7FA6; }
      .st-status.done { background: #E7F9F0; color: var(--mint-d); }
      .st-status.late { background: #FFF0EB; color: #C25E4A; }
      .st-status.early { background: #F1F0FF; color: #6550B8; }
      .st-task-meta { display: flex; align-items: center; gap: 5px; margin-top: 7px; flex-wrap: wrap; }
      .st-time { width: 74px; height: 28px; padding: 0 4px; border-radius: 8px; border: 1.5px solid #EAE4F5; background: #FBFAFE; color: #5B5578; font: inherit; font-size: 11px; font-weight: 700; outline: none; font-variant-numeric: tabular-nums; }
      .st-time:focus { border-color: #8FE0B6; box-shadow: 0 0 0 3px #E9F9F0; }
      .st-time:disabled { opacity: .55; }
      .st-time-sep { color: #B6AFCA; font-size: 10px; font-weight: 800; }
      .st-task-note { margin-left: auto; font-size: 9.5px; font-weight: 700; color: #A39DBA; }
      .st-task-note.warn { color: #C25E4A; }
      .st-task-actions { display: flex; align-items: center; gap: 5px; margin-top: 8px; }
      .st-task-actions .st-btn { height: 30px; font-size: 11px; padding: 0 12px; border-radius: 9px; }
      .st-remove { margin-left: auto; display: grid; place-items: center; width: 26px; height: 26px; border: 0; border-radius: 8px; background: transparent; color: #B6AFCA; cursor: pointer; }
      .st-remove:hover { background: #FFF1ED; color: #C25E4A; }
      .st-task-add { margin-top: 10px; width: 100%; height: 38px; border: 2px dashed #E3DCF1; border-radius: 13px; background: transparent; color: #8B84A7; font: inherit; font-size: 11.5px; font-weight: 800; cursor: pointer; }
      .st-task-add:hover { border-color: #BFE8D3; color: var(--mint-d); background: #F8FEFB; }
      .st-empty { padding: 22px 12px; text-align: center; color: #A39DBA; font-size: 11.5px; font-weight: 600; line-height: 1.6; }
      .st-note { display: flex; gap: 7px; align-items: flex-start; padding: 9px 10px; border-radius: 11px; background: #FFF8E8; color: #8A6A1E; font-size: 10.5px; font-weight: 700; line-height: 1.5; }
      .st-note.green { background: #F2FCF6; color: #2E8F6B; }
      .st-note.red { background: #FFF6F2; color: #B4573F; }
      .st-set-option { display: flex; align-items: center; gap: 8px; width: 100%; padding: 7px 8px; margin-top: 5px; border: 2px solid #F3EFFB; border-radius: 11px; background: #FFFFFF; color: #5B5578; font: inherit; font-size: 11px; font-weight: 700; cursor: pointer; text-align: left; }
      .st-set-option:hover { border-color: #D8F0E2; }
      .st-set-option.on { border-color: var(--mint); background: #F5FEF9; }
      .st-radio { width: 14px; height: 14px; flex: none; border-radius: 50%; border: 2px solid #D7D0E6; background: #FFFFFF; }
      .st-set-option.on .st-radio { border-color: var(--mint-d); background: radial-gradient(circle at center, var(--mint-d) 0 3.5px, #FFFFFF 4px); }
      .st-set-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .st-set-option b { flex: none; font-size: 9.5px; font-weight: 800; color: #A39DBA; font-variant-numeric: tabular-nums; }
      .st-gift-hint { margin-top: 9px; padding: 10px; border-radius: 12px; background: linear-gradient(135deg, #F2FFF9, #EDF9FF); border: 1.5px dashed #C9EBD9; font-size: 10.5px; font-weight: 700; color: #4F7C69; line-height: 1.55; }
      .st-gift-hint b { color: var(--mint-d); }

      .st-dress { display: grid; grid-template-columns: 142px minmax(0, 1fr) 286px; gap: 14px; padding: 16px; align-items: start; }
      .st-slot-list { display: flex; flex-direction: column; gap: 3px; }
      .st-slot-btn { display: flex; align-items: center; gap: 7px; width: 100%; height: 38px; padding: 0 9px; border: 2px solid transparent; border-radius: 11px; background: transparent; color: #7B7597; font: inherit; font-size: 11.5px; font-weight: 800; cursor: pointer; text-align: left; }
      .st-slot-btn:hover { background: #F8F5FE; }
      .st-slot-btn.on { background: #EAFBF2; border-color: #C7EEDA; color: var(--mint-d); }
      .st-slot-count { margin-left: auto; font-size: 9.5px; font-weight: 800; color: #B0AAC4; font-variant-numeric: tabular-nums; }
      .st-slot-btn.on .st-slot-count { color: #5DAE8A; }
      .st-item-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(104px, 1fr)); gap: 9px; }
      .st-item { position: relative; display: flex; flex-direction: column; align-items: center; gap: 3px; padding: 8px 5px 7px; border: 2px solid #F1ECFA; border-radius: 14px; background: #FFFFFF; cursor: pointer; transition: transform .1s ease, border-color .12s ease, box-shadow .12s ease; }
      .st-item:hover { transform: translateY(-2px); border-color: #CFEEDD; }
      .st-item.on { border-color: var(--mint); box-shadow: 0 0 0 3px #E9F9F0; }
      .st-item.locked { cursor: default; background: #FBFAFE; }
      .st-item.locked:hover { transform: none; border-color: #F1ECFA; }
      .st-item .st-svg { width: 56px; height: auto; }
      .st-item.locked .st-svg { filter: brightness(0) opacity(.16); }
      .st-item-name { max-width: 100%; font-size: 10px; font-weight: 700; color: #6B6588; text-align: center; line-height: 1.25; }
      .st-item.locked .st-item-name { color: #B0AAC4; }
      .st-item-badge { position: absolute; top: 5px; right: 5px; padding: 1.5px 5px; border-radius: 6px; background: #EAFBF2; color: var(--mint-d); font-size: 8.5px; font-weight: 900; }
      .st-item-badge.lock { background: #F2EEFA; color: #A39DBA; }
      .st-lock-overlay { position: absolute; top: 34px; left: 50%; transform: translateX(-50%); display: grid; place-items: center; width: 22px; height: 22px; border-radius: 7px; background: rgba(251, 250, 254, .82); color: #A39DBA; }
      .st-preview-card { position: sticky; top: 0; }
      .st-preview-stage { position: relative; display: flex; align-items: flex-end; justify-content: center; overflow: hidden; padding: 16px 8px 10px; border-radius: 16px; border: 2px solid #E7F4EC; background: linear-gradient(180deg, #F0FBFF, #F4FFF6); }
      .st-preview-stage .st-svg { width: 178px; height: auto; filter: drop-shadow(0 10px 8px rgba(80, 130, 100, .14)); }
      .st-draft-tag { position: absolute; top: 9px; left: 9px; padding: 3px 8px; border-radius: 999px; background: #FFF4DA; color: #946B00; font-size: 9px; font-weight: 900; }
      .st-draft-tag.saved { background: #EAFBF2; color: var(--mint-d); }
      .st-preview-name { margin-top: 9px; text-align: center; font-size: 11px; font-weight: 800; color: #8B84A7; }
      .st-preview-actions { display: flex; gap: 7px; margin-top: 9px; }
      .st-preview-actions .st-btn { flex: 1; }
      .st-set-mini { display: flex; flex-direction: column; gap: 7px; margin-top: 12px; }
      .st-set-mini-row { display: flex; align-items: center; gap: 6px; font-size: 9.5px; font-weight: 700; color: #7B7597; }
      .st-set-mini-row .st-bar { flex: 1; height: 5px; }
      .st-set-mini-row b { flex: none; font-size: 9px; color: #A39DBA; font-variant-numeric: tabular-nums; }

      .st-awards { display: flex; flex-direction: column; gap: 14px; padding: 16px; }
      .st-awards-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
      .st-tabs { display: inline-flex; gap: 3px; padding: 3px; border-radius: 12px; background: #F4F1FB; }
      .st-tab { height: 30px; padding: 0 13px; border: 0; border-radius: 9px; background: transparent; color: #8B84A7; font: inherit; font-size: 11.5px; font-weight: 800; cursor: pointer; }
      .st-tab.on { background: #FFFFFF; color: var(--ink); box-shadow: 0 2px 0 #E7E1F5; }
      .st-tab:focus-visible { outline: 2px solid var(--mint); outline-offset: 1px; }
      .st-medal-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(188px, 1fr)); gap: 10px; }
      .st-medal { display: flex; align-items: center; gap: 10px; padding: 10px 11px; border: 2px solid #F1ECFA; border-radius: 15px; background: #FFFFFF; }
      .st-medal.locked { filter: grayscale(1); opacity: .5; }
      .st-medal-art { width: 52px; height: 52px; flex: none; }
      .st-medal-img { width: 52px; height: 52px; flex: none; object-fit: cover; border-radius: 12px; border: 2px solid #F4DEA6; }
      .st-medal-info { min-width: 0; }
      .st-medal-name { font-size: 11.5px; font-weight: 900; color: var(--ink); line-height: 1.25; }
      .st-medal-date { margin-top: 3px; font-size: 9px; font-weight: 700; color: #A39DBA; }
      .st-medal-progress { margin-top: 4px; display: flex; align-items: center; gap: 5px; }
      .st-medal-progress .st-bar { flex: 1; height: 5px; }
      .st-medal-progress b { font-size: 9px; color: #A39DBA; font-weight: 800; }
      .st-section-title { display: flex; align-items: center; gap: 7px; margin: 4px 0 8px; font-size: 12px; font-weight: 900; color: #6B6588; }
      .st-voucher-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 11px; }
      .st-voucher { position: relative; padding: 13px 15px 11px; border: 2px solid #CBEEDD; border-radius: 18px; background: linear-gradient(135deg, #ECFFF6, #E2F6FF); overflow: hidden; }
      .st-voucher.gold { border-color: #F0D28C; background: linear-gradient(135deg, #FFF7DC, #FFEDBB); }
      .st-voucher.used { filter: grayscale(1); opacity: .62; }
      .st-voucher-head { display: flex; align-items: center; gap: 11px; }
      .st-amount { display: grid; place-items: center; width: 52px; height: 52px; flex: none; border-radius: 14px; background: rgba(255, 255, 255, .9); color: #2E8F6B; font-size: 17px; font-weight: 900; letter-spacing: -.02em; box-shadow: 0 3px 0 rgba(80, 150, 120, .12); }
      .st-voucher.gold .st-amount { color: #B58200; box-shadow: 0 3px 0 rgba(180, 140, 40, .18); }
      .st-voucher-info { min-width: 0; flex: 1; }
      .st-voucher-title { display: flex; align-items: center; gap: 5px; font-size: 12.5px; font-weight: 900; color: var(--ink); }
      .st-voucher-sub { margin-top: 2px; font-size: 10px; font-weight: 700; color: #6F8A7C; }
      .st-voucher.gold .st-voucher-sub { color: #8A6C2A; }
      .st-voucher-amount { flex: none; font-size: 9.5px; font-weight: 800; color: #8A9C93; }
      .st-voucher.used .st-voucher-amount { color: #9A93B5; }
      .st-dash { position: relative; display: flex; align-items: center; justify-content: center; height: 34px; margin-top: 10px; border: 2px dashed #B9DFC9; border-radius: 11px; background: rgba(255, 255, 255, .68); overflow: hidden; touch-action: none; user-select: none; -webkit-user-select: none; }
      .st-voucher.gold .st-dash { border-color: #E8C878; }
      .st-voucher.used .st-dash { border-color: #D9D4E6; background: #F8F6FC; }
      .st-dash-fill { position: absolute; inset: 0 auto 0 0; background: linear-gradient(90deg, #C8F4DC, #9BE7C4); }
      .st-voucher.gold .st-dash-fill { background: linear-gradient(90deg, #FFE9AB, #FFD469); }
      .st-dash-label { position: relative; z-index: 1; font-size: 9.5px; font-weight: 900; letter-spacing: .06em; color: #77947F; }
      .st-voucher.gold .st-dash-label { color: #9A7A22; }
      .st-knob { position: absolute; top: 2px; z-index: 2; display: grid; place-items: center; width: 44px; height: 26px; border-radius: 8px; border: 1.5px solid #D5EEDF; background: #FFFFFF; color: #2E8F6B; cursor: grab; box-shadow: 0 2px 0 #DDEFE6; touch-action: none; }
      .st-knob:active { cursor: grabbing; }
      .st-knob:focus-visible { outline: 2px solid var(--mint); outline-offset: 2px; }
      .st-voucher.gold .st-knob { border-color: #EAD49A; color: #A47B11; box-shadow: 0 2px 0 #F0E0B2; }
      .st-used-stamp { position: absolute; right: 12px; top: 44px; z-index: 3; transform: rotate(-8deg); padding: 3px 9px; border: 2px solid #9A93B5; border-radius: 8px; color: #7B7597; font-size: 10px; font-weight: 900; letter-spacing: .08em; background: rgba(255, 255, 255, .7); }
      .st-voucher-meta { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 6px; font-size: 9px; font-weight: 700; color: #8A9C93; }
      .st-voucher.gold .st-voucher-meta { color: #9A7A22; }
      .st-voucher.used .st-voucher-meta { color: #9A93B5; }
      .st-filter { display: flex; gap: 5px; flex-wrap: wrap; }
      .st-filter button { height: 28px; padding: 0 10px; border: 1.5px solid #EDE8F8; border-radius: 999px; background: #FFFFFF; color: #8B84A7; font: inherit; font-size: 10.5px; font-weight: 800; cursor: pointer; }
      .st-filter button.on { border-color: #BFE8D3; background: #EAFBF2; color: var(--mint-d); }
      .st-filter button:focus-visible { outline: 2px solid var(--mint); outline-offset: 1px; }

      .st-parent { display: grid; grid-template-columns: 1.05fr .95fr; gap: 16px; padding: 16px; align-items: start; }
      .st-upload { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; min-height: 168px; padding: 14px; border: 2px dashed #D9EEDF; border-radius: 16px; background: #FAFFFC; color: #7E9C8C; font-size: 11px; font-weight: 700; cursor: pointer; text-align: center; transition: border-color .14s ease, background .14s ease; }
      .st-upload:hover { border-color: #A9E3C2; background: #F3FFF8; }
      .st-upload:focus-within { outline: 2px solid var(--mint); outline-offset: 2px; }
      .st-upload img { width: 100%; max-height: 230px; object-fit: contain; border-radius: 12px; background: #FFFFFF; }
      .st-upload input { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
      .st-field { margin-top: 10px; }
      .st-field-label { display: block; margin-bottom: 4px; font-size: 10.5px; font-weight: 800; color: #7B7597; }
      .st-input { width: 100%; height: 38px; padding: 0 11px; border: 2px solid #EAE4F5; border-radius: 11px; background: #FFFFFF; color: var(--ink); font: inherit; font-size: 12.5px; font-weight: 700; outline: none; }
      .st-input::placeholder { color: #B7B1C8; font-weight: 600; }
      .st-input:focus { border-color: #8FE0B6; box-shadow: 0 0 0 3px #E9F9F0; }
      .st-input.pin { letter-spacing: .4em; text-align: center; font-size: 17px; }
      .st-error { margin-top: 7px; padding: 7px 9px; border-radius: 9px; background: #FFF1ED; color: #B4573F; font-size: 10.5px; font-weight: 700; }
      .st-custom-list { display: flex; flex-direction: column; gap: 8px; margin-top: 4px; }
      .st-custom { display: flex; align-items: center; gap: 9px; padding: 7px 8px; border: 1.5px solid #F1ECFA; border-radius: 12px; background: #FFFFFF; }
      .st-custom img { width: 42px; height: 42px; flex: none; object-fit: cover; border-radius: 9px; border: 1.5px solid #F4DEA6; }
      .st-custom-info { min-width: 0; flex: 1; }
      .st-custom-name { font-size: 11px; font-weight: 900; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
      .st-custom-date { margin-top: 1px; font-size: 9px; color: #A39DBA; font-weight: 700; }
      .st-custom .st-icon-btn { width: 28px; height: 28px; }
      .st-pin-status { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 9px 10px; border-radius: 11px; background: #FBFAFE; border: 1.5px solid #F3EFFB; font-size: 11px; font-weight: 800; color: #6B6588; }
      .st-pin-status b { color: var(--mint-d); font-size: 10px; padding: 2px 7px; border-radius: 999px; background: #EAFBF2; }
      .st-pin-status b.off { color: #B4573F; background: #FFF1ED; }
      .st-security-note { margin-top: 8px; font-size: 10px; line-height: 1.5; color: #A39DBA; font-weight: 600; }
      .st-parent-lock { display: flex; align-items: center; gap: 8px; }

      .st-modal-wrap { position: absolute; inset: 0; z-index: 30; display: grid; place-items: center; padding: 18px; background: rgba(58, 48, 82, .34); -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px); animation: st-fade .16s ease; }
      .st-modal { width: min(440px, 100%); max-height: 100%; overflow-y: auto; padding: 19px; border: 2px solid #F0EBFA; border-radius: 22px; background: #FFFDF7; box-shadow: 0 30px 80px -20px rgba(45, 35, 80, .45); animation: st-pop .22s cubic-bezier(.2, .9, .3, 1.1); }
      .st-modal.shake { animation: st-shake .35s ease; }
      .st-modal-title { display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 900; }
      .st-modal-sub { margin-top: 4px; font-size: 10.5px; font-weight: 600; line-height: 1.55; color: var(--muted); }
      .st-modal-actions { display: flex; gap: 8px; margin-top: 14px; }
      .st-modal-actions .st-btn { flex: 1; }
      .st-pin-dots { display: flex; justify-content: center; gap: 7px; height: 18px; margin: 14px 0 4px; }
      .st-pin-dot { width: 11px; height: 11px; border-radius: 4px; background: #ECE7F7; }
      .st-pin-dot.on { background: var(--mint); box-shadow: 0 0 0 2px #E7F9F0; }
      .st-question { margin-top: 9px; padding: 9px 11px; border-radius: 10px; background: #F8F5FE; color: #655A9A; font-size: 11px; font-weight: 800; }
      .st-pin-foot { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-top: 10px; }

      .st-reward { position: relative; width: min(452px, 100%); max-height: 100%; overflow-y: auto; padding: 22px 22px 20px; border: 2px solid #F3E4B7; border-radius: 24px; background: radial-gradient(circle at 50% 0%, #FFFDF0 0%, #FFFDF7 55%); box-shadow: 0 30px 80px -20px rgba(45, 35, 80, .45); text-align: center; animation: st-pop .26s cubic-bezier(.2, .9, .3, 1.1); }
      .st-reward-title { font-size: 21px; font-weight: 900; letter-spacing: .01em; }
      .st-reward-sub { margin-top: 3px; font-size: 10.5px; font-weight: 700; color: var(--muted); }
      .st-reward-item { margin: 14px auto 0; padding: 10px 12px 12px; width: 100%; border-radius: 18px; border: 2px solid #DDEFE2; background: linear-gradient(180deg, #F2FFF9, #F4FBFF); }
      .st-reward-item .st-svg { width: 132px; height: auto; margin: 0 auto; display: block; filter: drop-shadow(0 10px 8px rgba(80, 130, 100, .16)); }
      .st-reward-item-name { margin-top: 4px; font-size: 13px; font-weight: 900; }
      .st-reward-item-meta { margin-top: 2px; font-size: 9.5px; font-weight: 700; color: var(--muted); }
      .st-reward-block { margin-top: 10px; padding: 10px 12px; border-radius: 14px; background: #FFF9E8; border: 2px solid #F5E5B7; text-align: left; display: flex; gap: 10px; align-items: center; }
      .st-reward-block.green { background: #F2FCF6; border-color: #CDEEDC; }
      .st-reward-block .st-medal-art { width: 46px; height: 46px; }
      .st-reward-block-title { font-size: 12px; font-weight: 900; color: #6B5A1C; }
      .st-reward-block.green .st-reward-block-title { color: #2E8F6B; }
      .st-reward-block-sub { margin-top: 2px; font-size: 10px; font-weight: 600; color: #94824A; line-height: 1.45; }
      .st-reward-block.green .st-reward-block-sub { color: #6F9C87; }
      .st-reward .st-modal-actions { margin-top: 14px; }
      .st-confetti { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
      .st-confetti i { position: absolute; top: -12px; width: 7px; height: 7px; border-radius: 1px; animation: st-confetti 2.4s linear infinite; }

      .st-toast { position: absolute; left: 50%; bottom: 20px; z-index: 60; transform: translateX(-50%); padding: 9px 15px; border-radius: 999px; background: #3E3A57; color: #FFFFFF; font-size: 11.5px; font-weight: 800; box-shadow: 0 12px 30px -10px rgba(30, 22, 55, .65); animation: st-toast .2s ease; max-width: calc(100% - 32px); text-align: center; }
      .st-toast.good { background: #2E8F6B; }
      .st-toast.warn { background: #B4573F; }

      .st-create { display: grid; place-items: center; min-height: 100%; padding: 24px; }
      .st-create-card { display: grid; grid-template-columns: 1.05fr .95fr; gap: 22px; width: min(760px, 100%); padding: 24px; border: 2px solid #F0EBFA; border-radius: 24px; background: #FFFFFF; box-shadow: 0 20px 50px -25px rgba(60, 45, 110, .3); }
      .st-create-title { font-size: 23px; font-weight: 900; letter-spacing: .01em; }
      .st-create-sub { margin-top: 5px; font-size: 11.5px; font-weight: 600; color: var(--muted); line-height: 1.6; }
      .st-gender-row { display: flex; gap: 8px; margin-top: 12px; }
      .st-gender { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 7px 6px 8px; border: 2px solid #F1ECFA; border-radius: 14px; background: #FBFAFE; cursor: pointer; font: inherit; font-size: 11px; font-weight: 800; color: #8B84A7; }
      .st-gender .st-svg { width: 62px; height: auto; }
      .st-gender.on { border-color: var(--mint); background: #F3FEF8; color: var(--mint-d); box-shadow: 0 0 0 3px #E9F9F0; }
      .st-gender:focus-visible { outline: 2px solid var(--mint); outline-offset: 2px; }
      .st-create-stage { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; min-height: 300px; padding: 16px; border-radius: 20px; border: 2px solid #E2F1E8; background: linear-gradient(180deg, #EAF8FF, #F6FFF8 60%, #EDFBF0); overflow: hidden; }
      .st-create-stage .st-scene { opacity: .9; }
      .st-create-stage .st-svg.big { position: relative; z-index: 2; width: 190px; height: auto; filter: drop-shadow(0 12px 9px rgba(80, 130, 100, .16)); }
      .st-create-hint { position: relative; z-index: 2; margin-top: 6px; font-size: 10px; font-weight: 800; color: #86A292; }
      .st-create-actions { display: flex; gap: 8px; margin-top: 16px; }

      .st-svg .st-bob { transform-origin: 16px 38px; animation: st-bob 3.6s ease-in-out infinite; }
      .st-svg .st-blink { transform-box: fill-box; transform-origin: center; animation: st-blink 5.2s infinite; }
      .st-svg .st-hair { transform-box: fill-box; transform-origin: 50% 12%; animation: st-sway 4.8s ease-in-out infinite; }
      .st-svg .st-sway-l { transform-box: fill-box; transform-origin: 70% 20%; animation: st-sway-l 4.2s ease-in-out infinite; }
      .st-svg .st-sway-r { transform-box: fill-box; transform-origin: 30% 20%; animation: st-sway-r 4.6s ease-in-out infinite; }
      .st-svg .st-twinkle { animation: st-twinkle 3s ease-in-out infinite; }
      .st-svg .st-d2 { animation-delay: 1s; }
      .st-svg .st-d3 { animation-delay: 1.9s; }
      .st-svg .st-aura { animation: st-twinkle 3.4s ease-in-out infinite; }
      .st-svg.st-happy { animation: st-hop .7s cubic-bezier(.3, .9, .4, 1); }
      .st-scene .st-twinkle { animation: st-twinkle 4s ease-in-out infinite; }
      .st-scene .st-d2 { animation-delay: 1.4s; }
      .st-scene .st-d3 { animation-delay: 2.6s; }

      .st-header-lock { display: inline-flex; align-items: center; gap: 3px; }

      @media (max-width: 1000px) {
        .st-home, .st-tasks, .st-parent { grid-template-columns: 1fr; }
        .st-dress { grid-template-columns: 1fr; }
        .st-slot-list { flex-direction: row; overflow-x: auto; padding-bottom: 3px; }
        .st-slot-btn { width: auto; flex: none; }
        .st-slot-count { display: none; }
        .st-preview-card { position: static; }
        .st-stage { min-height: 440px; }
        .st-preview-stage .st-svg { width: 150px; }
        .st-bubble { max-width: 150px; top: 58px; }
      }
      @media (max-width: 720px) {
        .st-overlay { padding: 0; }
        .st-frame { width: 100%; height: 100%; border-radius: 0; }
        .st-brand-text { display: none; }
        .st-head { gap: 6px; padding: 0 8px; }
        .st-nav { margin-left: 2px; }
        .st-nav-btn { padding: 0 8px; font-size: 11px; }
        .st-home, .st-tasks, .st-dress, .st-awards, .st-parent { padding: 10px; gap: 10px; }
        .st-stage { min-height: 400px; }
        .st-bubble { display: none; }
        .st-create { padding: 12px; }
        .st-create-card { grid-template-columns: 1fr; padding: 16px; }
        .st-create-stage { min-height: 240px; order: -1; }
        .st-voucher-list { grid-template-columns: 1fr; }
        .st-frame::before { top: 55px; }
        .st-head { height: 56px; }
      }
      @media (prefers-reduced-motion: reduce) {
        .st-svg .st-bob, .st-svg .st-blink, .st-svg .st-hair, .st-svg .st-sway-l, .st-svg .st-sway-r, .st-svg .st-twinkle, .st-scene .st-twinkle { animation: none; }
      }
    `;

    const LAUNCHER_CSS = `
      .st-launch { display: inline-flex; align-items: center; justify-content: center; gap: 7px; height: 32px; padding: 0 9px; border: 1px solid transparent; border-radius: 8px; background: transparent; color: var(--dsw-alias-label-secondary); font: inherit; font-size: 12.5px; line-height: 1; cursor: pointer; white-space: nowrap; transition: background .14s ease, color .14s ease; }
      .st-launch:hover { background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); }
      .st-launch:focus-visible { outline: 2px solid var(--dsw-alias-brand-primary); outline-offset: 1px; }
      .st-launch svg { flex: none; }
      .st-launch-label { overflow: hidden; text-overflow: ellipsis; }
    `;

    function createOpenStore() {
      let open = false;
      const listeners = new Set();
      return {
        get() { return open; },
        set(next) {
          if (open === next) return;
          open = next;
          listeners.forEach((listener) => listener());
        },
        subscribe(listener) {
          listeners.add(listener);
          return () => { listeners.delete(listener); };
        },
      };
    }
    const openStore = createOpenStore();

    function Icon(props) {
      const size = props.size || 16;
      const common = {
        width: size, height: size, viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor',
        strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true,
      };
      switch (props.name) {
        case 'home':
          return h('svg', common, h('path', { d: 'M3.4 9.4 10 3.6l6.6 5.8' }), h('path', { d: 'M5.2 8.7v7.6h9.6V8.7' }), h('path', { d: 'M8.4 16.3v-4.1h3.2v4.1' }));
        case 'list':
          return h('svg', common,
            h('path', { d: 'M7.2 5.2h9.2M7.2 10h9.2M7.2 14.8h9.2' }),
            h('circle', { cx: 3.9, cy: 5.2, r: 1.15, fill: 'currentColor', stroke: 'none' }),
            h('circle', { cx: 3.9, cy: 10, r: 1.15, fill: 'currentColor', stroke: 'none' }),
            h('circle', { cx: 3.9, cy: 14.8, r: 1.15, fill: 'currentColor', stroke: 'none' }));
        case 'shirt':
          return h('svg', common, h('path', { d: 'M7.2 3.8 4.1 5.7l1.2 3.2 1.7-.6v8h6v-8l1.7.6 1.2-3.2-3.1-1.9-1.5 1.4a2 2 0 0 1-2.6 0z' }));
        case 'medal':
          return h('svg', common, h('circle', { cx: 10, cy: 7.8, r: 4.3 }), h('path', { d: 'M7.4 11.4 5.8 16.6l3-1.4 1.2 1.4 1.2-1.4 3 1.4-1.6-5.2' }), h('path', { d: 'M10 5.6v4.4M8 7.8h4' }));
        case 'lock':
          return h('svg', common, h('rect', { x: 5, y: 9.2, width: 10, height: 7.2, rx: 2 }), h('path', { d: 'M7.2 9.2V6.6a2.8 2.8 0 0 1 5.6 0v2.6' }), h('circle', { cx: 10, cy: 12.8, r: 0.9, fill: 'currentColor', stroke: 'none' }));
        case 'close':
          return h('svg', common, h('path', { d: 'm5 5 10 10M15 5 5 15' }));
        case 'plus':
          return h('svg', common, h('path', { d: 'M10 4.5v11M4.5 10h11' }));
        case 'check':
          return h('svg', common, h('path', { d: 'm4.5 10.4 3.4 3.4L15.6 6' }));
        case 'clock':
          return h('svg', common, h('circle', { cx: 10, cy: 10, r: 6.6 }), h('path', { d: 'M10 6.4V10l2.6 1.6' }));
        case 'flame':
          return h('svg', common, h('path', { d: 'M10.6 3.4c.4 2.4-1.8 3.2-1.8 5.2 0 .9.7 1.6 1.5 1.6 1 0 1.7-.8 1.7-1.9 1.3 1.1 2.2 2.6 2.2 4.2a4.3 4.3 0 0 1-8.6 0c0-2.8 2.4-4.1 3.4-6.1.5-1.1.8-2 1.6-3z' }));
        case 'gift':
          return h('svg', common, h('rect', { x: 4, y: 9, width: 12, height: 7.6, rx: 1.6 }), h('path', { d: 'M3.2 9h13.6M10 9v7.6M10 9c-2.6 0-4.2-.7-4.2-2.2S7 4.6 8.1 5.2C9.3 5.9 10 9 10 9zm0 0c2.6 0 4.2-.7 4.2-2.2S13 4.6 11.9 5.2C10.7 5.9 10 9 10 9z' }));
        case 'star':
          return h('svg', common, h('path', { d: 'm10 3.4 2 4.1 4.5.7-3.2 3.2.8 4.5-4.1-2.1-4.1 2.1.8-4.5L3.5 8.2l4.5-.7z' }));
        case 'right':
          return h('svg', common, h('path', { d: 'M4.5 10h11M11.5 6l4 4-4 4' }));
        case 'left':
          return h('svg', common, h('path', { d: 'M15.5 10h-11M8.5 6l-4 4 4 4' }));
        case 'upload':
          return h('svg', common, h('path', { d: 'M10 13.2V4.2M6.4 7.4 10 3.8l3.6 3.6' }), h('path', { d: 'M4.4 13v2.8h11.2V13' }));
        case 'trash':
          return h('svg', common, h('path', { d: 'M4.6 6.2h10.8M8 6.2V4.4h4v1.8M6.2 6.2l.6 9.4h6.4l.6-9.4' }));
        case 'key':
          return h('svg', common, h('circle', { cx: 7, cy: 8, r: 3.2 }), h('path', { d: 'm9.3 10.3 6.3 6.3M13.4 12.4l1.4-1.4M15 14l1.4-1.4' }));
        case 'sparkle':
          return h('svg', common, h('path', { d: 'M10 3.6 11.3 8 15.6 9.4 11.3 10.8 10 15.2 8.7 10.8 4.4 9.4 8.7 8z' }), h('path', { d: 'M15.4 14.2v3M13.9 15.7h3' }));
        case 'user':
          return h('svg', common, h('circle', { cx: 10, cy: 7, r: 3.2 }), h('path', { d: 'M4.4 16.4c.7-2.6 2.9-4.2 5.6-4.2s4.9 1.6 5.6 4.2' }));
        case 'heart':
          return h('svg', common, h('path', { d: 'M10 16.2c-1.1-.9-5.9-4-5.9-7.4A3.2 3.2 0 0 1 10 6.6a3.2 3.2 0 0 1 5.9 2.2c0 3.4-4.8 6.5-5.9 7.4z' }));
        default:
          return null;
      }
    }

    function SproutMark(props) {
      const size = props.size || 22;
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', shapeRendering: 'crispEdges', 'aria-hidden': true },
        h('rect', { x: 11, y: 8, width: 2, height: 10, fill: '#57B98C' }),
        h('rect', { x: 6, y: 9, width: 5, height: 3, rx: 1.5, fill: '#7FD3A8' }),
        h('rect', { x: 5, y: 7, width: 3, height: 3, rx: 1.5, fill: '#9BE7C4' }),
        h('rect', { x: 13, y: 10, width: 5, height: 3, rx: 1.5, fill: '#7FD3A8' }),
        h('rect', { x: 16, y: 8, width: 3, height: 3, rx: 1.5, fill: '#9BE7C4' }),
        h('rect', { x: 8, y: 18, width: 8, height: 3, rx: 1.5, fill: '#C98A5A' }),
        h('rect', { x: 9, y: 3, width: 2, height: 2, fill: '#FFD469' })
      );
    }

    function Launcher(props) {
      const t = makeTranslator(props);
      const wide = props && props.wide !== false;
      const label = t('app.launcher');
      return h(React.Fragment, null,
        h('style', null, LAUNCHER_CSS),
        h('button', {
          type: 'button',
          className: 'st-launch',
          title: t('app.subtitle'),
          'aria-label': label,
          onClick: () => openStore.set(true),
        },
          h(SproutMark, { size: 19 }),
          wide ? h('span', { className: 'st-launch-label' }, label) : null
        )
      );
    }

    function Modal(props) {
      return h('div', {
        className: 'st-modal-wrap',
        onPointerDown: (event) => {
          if (event.target === event.currentTarget && props.onClose) props.onClose();
        },
      },
        h('div', {
          className: 'st-modal' + (props.className ? ' ' + props.className : ''),
          role: 'dialog',
          'aria-modal': 'true',
          'aria-label': props.title,
        }, props.children)
      );
    }

    function Toast(props) {
      if (!props.toast) return null;
      return h('div', { className: 'st-toast ' + (props.toast.tone || ''), role: 'status', 'aria-live': 'polite' }, props.toast.msg);
    }

    function MedalBadge(props) {
      const medal = props.medal;
      if (!medal) return null;
      if (medal.kind === 'custom' && medal.image) {
        return h('img', { className: 'st-medal-img', src: medal.image, alt: medal.name || '' });
      }
      const theme = medal.themeId ? THEME_BY_ID[medal.themeId] : null;
      const main = theme ? theme.main : '#FFD469';
      const dark = theme ? theme.dark : '#D9A62E';
      const ink = theme ? theme.ink : '#8A6500';
      return h('svg', { className: 'st-medal-art', viewBox: '0 0 48 48', shapeRendering: 'crispEdges', 'aria-hidden': true },
        h('rect', { x: 13, y: 30, width: 7, height: 13, fill: dark }),
        h('rect', { x: 28, y: 30, width: 7, height: 13, fill: main }),
        h('rect', { x: 13, y: 30, width: 3, height: 13, fill: '#FFFFFF', opacity: 0.25 }),
        h('rect', { x: 5, y: 10, width: 38, height: 4, fill: dark }),
        h('rect', { x: 5, y: 30, width: 38, height: 4, fill: dark }),
        h('rect', { x: 3, y: 14, width: 42, height: 16, fill: dark }),
        h('rect', { x: 7, y: 12, width: 34, height: 20, fill: '#FFFFFF' }),
        h('rect', { x: 9, y: 14, width: 30, height: 16, fill: main }),
        h('rect', { x: 11, y: 16, width: 26, height: 4, fill: '#FFFFFF', opacity: 0.28 }),
        medal.kind === 'streak'
          ? h('path', { d: 'M24 16c.5 3-2.2 4-2.2 6.5 0 1.1.9 2 1.9 2 1.2 0 2.1-1 2.1-2.4 1.6 1.4 2.7 3.2 2.7 5.2a5.4 5.4 0 0 1-10.8 0c0-3.5 3-5.1 4.2-7.6.6-1.4 1-2.5 2.1-3.7z', fill: dark })
          : h('path', { d: 'm24 15 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z', fill: ink, opacity: 0.9 }),
        h('rect', { x: 9, y: 28, width: 30, height: 2, fill: dark, opacity: 0.35 })
      );
    }

    function VoucherCard(props) {
      const t = props.t;
      const lang = props.lang;
      const voucher = props.voucher;
      const theme = voucher.themeId ? THEME_BY_ID[voucher.themeId] : null;
      const title = voucher.kind === 'streak' ? t('awards.vStreak') : t('awards.vTheme');
      const detail = voucher.kind === 'streak'
        ? t('awards.vStreakDetail', { n: voucher.days || 30 })
        : t('awards.vThemeDetail', { theme: theme ? t('theme.' + theme.id) : '' });
      const [pct, setPct] = useState(voucher.used ? 1 : 0);
      const pctRef = useRef(pct);
      const trackRef = useRef(null);
      const dragRef = useRef(false);
      useEffect(() => {
        const next = voucher.used ? 1 : 0;
        pctRef.current = next;
        setPct(next);
      }, [voucher.used]);
      const setFromClientX = (clientX) => {
        const el = trackRef.current;
        if (!el) return pctRef.current;
        const rect = el.getBoundingClientRect();
        const usable = Math.max(1, rect.width - 50);
        const next = Math.max(0, Math.min(1, (clientX - rect.left - 25) / usable));
        pctRef.current = next;
        setPct(next);
        return next;
      };
      const complete = (next) => {
        if (voucher.used) return;
        if (next >= 0.86) {
          pctRef.current = 1;
          setPct(1);
          props.onUse(voucher);
        } else {
          pctRef.current = 0;
          setPct(0);
        }
      };
      return h('div', { className: 'st-voucher' + (voucher.kind === 'streak' ? ' gold' : '') + (voucher.used ? ' used' : '') },
        h('div', { className: 'st-voucher-head' },
          h('div', { className: 'st-amount' }, '¥' + voucher.amount),
          h('div', { className: 'st-voucher-info' },
            h('div', { className: 'st-voucher-title' }, h(Icon, { name: voucher.kind === 'streak' ? 'star' : 'gift', size: 13 }), title),
            h('div', { className: 'st-voucher-sub' }, detail)
          ),
          h('div', { className: 'st-voucher-amount' }, t('awards.vAmount', { n: voucher.amount }))
        ),
        h('div', {
          ref: trackRef,
          className: 'st-dash',
          onPointerDown: (event) => {
            if (voucher.used) return;
            event.preventDefault();
            dragRef.current = true;
            try { event.currentTarget.setPointerCapture(event.pointerId); } catch (error) { /* pointer capture is best effort */ }
            setFromClientX(event.clientX);
          },
          onPointerMove: (event) => {
            if (!dragRef.current) return;
            setFromClientX(event.clientX);
          },
          onPointerUp: (event) => {
            if (!dragRef.current) return;
            dragRef.current = false;
            const next = setFromClientX(event.clientX);
            complete(next);
          },
          onPointerCancel: () => {
            dragRef.current = false;
            if (!voucher.used) { pctRef.current = 0; setPct(0); }
          },
        },
          h('div', { className: 'st-dash-fill', style: { width: Math.round(pct * 100) + '%' } }),
          h('div', { className: 'st-dash-label' }, voucher.used ? t('awards.vSlideDone') : t('awards.vSlide')),
          h('div', {
            className: 'st-knob',
            role: 'slider',
            tabIndex: 0,
            'aria-label': t('awards.vSlide'),
            'aria-valuemin': 0,
            'aria-valuemax': 100,
            'aria-valuenow': Math.round(pct * 100),
            style: { left: 'calc(' + (pct * 100) + '% - ' + (pct * 50) + 'px + 3px)' },
            onKeyDown: (event) => {
              if (voucher.used) return;
              if (event.key === 'ArrowRight') {
                event.preventDefault();
                const next = Math.min(1, pctRef.current + 0.2);
                pctRef.current = next;
                setPct(next);
                if (next >= 0.86) complete(next);
              } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                const next = Math.max(0, pctRef.current - 0.2);
                pctRef.current = next;
                setPct(next);
              } else if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                if (pctRef.current >= 0.86) complete(pctRef.current);
              }
            },
          }, voucher.used ? h(Icon, { name: 'check', size: 14 }) : h(Icon, { name: 'right', size: 14 }))
        ),
        h('div', { className: 'st-voucher-meta' },
          h('span', null, t('awards.vHint')),
          voucher.used && voucher.usedAt
            ? h('span', null, t('awards.vUsedAt', { date: stampLabel(voucher.usedAt, lang) }))
            : h('span', null, stampLabel(voucher.earnedAt, lang))
        ),
      );
    }

    function ConfirmModal(props) {
      const t = props.t;
      const data = props.data;
      return h(Modal, { title: data.title, onClose: props.onClose },
        h('div', { className: 'st-modal-title' }, h(Icon, { name: 'sparkle', size: 17 }), data.title),
        h('div', { className: 'st-modal-sub' }, data.body),
        h('div', { className: 'st-modal-actions' },
          h('button', { type: 'button', className: 'st-btn ghost', onClick: props.onClose }, t('common.cancel')),
          h('button', {
            type: 'button',
            className: 'st-btn ' + (data.danger ? 'danger' : 'primary'),
            onClick: () => { props.onClose(); data.onConfirm(); },
          }, data.confirmLabel || t('confirm.ok'))
        )
      );
    }

    function RewardModal(props) {
      const t = props.t;
      const reward = props.reward;
      const confetti = useMemo(() => {
        const colors = ['#FF9FC4', '#7FD3A8', '#5EC8EC', '#FFD469', '#9E82FF'];
        return Array.from({ length: 22 }, (_, index) => ({
          left: (index * 37 + 11) % 100,
          delay: ((index * 13) % 20) / 10,
          duration: 1.9 + ((index * 7) % 9) / 10,
          color: colors[index % colors.length],
          rotate: (index * 47) % 90,
        }));
      }, []);
      const item = reward && reward.item;
      const theme = item ? THEME_BY_ID[item.theme] : null;
      return h('div', { className: 'st-modal-wrap' },
        h('div', { className: 'st-reward', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('reward.title') },
          h('div', { className: 'st-confetti', 'aria-hidden': true },
            confetti.map((piece, index) => h('i', {
              key: index,
              style: {
                left: piece.left + '%',
                background: piece.color,
                animationDelay: piece.delay + 's',
                animationDuration: piece.duration + 's',
                transform: 'rotate(' + piece.rotate + 'deg)',
              },
            }))
          ),
          h('div', { className: 'st-reward-title' }, t('reward.title')),
          h('div', { className: 'st-reward-sub' }, t('reward.sub')),
          item
            ? h('div', { className: 'st-reward-item' },
                h(Sprite, {
                  equipped: Object.assign({}, props.equipped, { [item.slot]: item.id }),
                  gender: props.gender,
                  stage: props.stage,
                  label: t('item.' + item.id),
                }),
                h('div', { className: 'st-reward-item-name' }, t('reward.newItem'), ' · ', t('item.' + item.id)),
                h('div', { className: 'st-reward-item-meta' }, t('theme.' + item.theme), ' · ', t('slot.' + item.slot))
              )
            : h('div', { className: 'st-reward-item' },
                h('div', { className: 'st-reward-item-name', style: { marginTop: 6 } }, t('reward.noItem')),
                h('div', { className: 'st-reward-item-meta' }, t('reward.noItemBody')),
                theme ? h('div', { className: 'st-reward-item-meta' }, t('theme.' + theme.id)) : null
              ),
          reward && reward.themeMedal
            ? h('div', { className: 'st-reward-block green' },
                h(MedalBadge, { medal: reward.themeMedal }),
                h('div', null,
                  h('div', { className: 'st-reward-block-title' }, t('reward.theme')),
                  h('div', { className: 'st-reward-block-sub' }, t('reward.themeBody', { theme: t('theme.' + reward.themeMedal.themeId) }))
                )
              )
            : null,
          reward && reward.streakVoucher
            ? h('div', { className: 'st-reward-block' },
                h('div', { className: 'st-amount', style: { width: 44, height: 44, fontSize: 14 } }, '¥10'),
                h('div', null,
                  h('div', { className: 'st-reward-block-title' }, t('reward.streak', { n: reward.streak })),
                  h('div', { className: 'st-reward-block-sub' }, t('reward.streakBody'))
                )
              )
            : null,
          h('div', { className: 'st-modal-actions' },
            item
              ? h('button', { type: 'button', className: 'st-btn primary', onClick: () => props.onEquip(item) }, t('reward.wear'))
              : null,
            h('button', {
              type: 'button',
              className: 'st-btn ' + (item ? 'ghost' : 'primary'),
              onClick: props.onClose,
            }, item ? t('reward.keep') : t('reward.close'))
          )
        )
      );
    }
    /* ------------------------------------------------------------------
     * Screens.
     * ------------------------------------------------------------------ */
    function seasonOfNow() {
      const month = new Date().getMonth() + 1;
      if (month >= 3 && month <= 5) return 'spring';
      if (month >= 6 && month <= 8) return 'summer';
      if (month >= 9 && month <= 11) return 'autumn';
      return 'winter';
    }

    function clockLabel(iso) {
      if (!iso) return '';
      const date = new Date(iso);
      if (isNaN(date.getTime())) return '';
      return pad2(date.getHours()) + ':' + pad2(date.getMinutes());
    }

    function pct(value) {
      return Math.round(Math.max(0, Math.min(1, value)) * 100);
    }

    function CreateScreen(props) {
      const t = props.t;
      const [name, setName] = useState('');
      const [gender, setGender] = useState('girl');
      const [error, setError] = useState('');
      return h('div', { className: 'st-create' },
        h('form', {
          className: 'st-create-card',
          onSubmit: (event) => {
            event.preventDefault();
            const trimmed = name.trim();
            if (!trimmed) {
              setError(t('create.nameRule'));
              return;
            }
            props.onCreate(trimmed.slice(0, 8), gender);
          },
        },
          h('div', null,
            h('div', { className: 'st-create-title' }, t('create.title')),
            h('div', { className: 'st-create-sub' }, t('create.sub')),
            h('div', { className: 'st-field' },
              h('label', { className: 'st-field-label', htmlFor: 'st-create-name' }, t('create.name')),
              h('input', {
                id: 'st-create-name',
                className: 'st-input',
                value: name,
                maxLength: 8,
                placeholder: t('create.namePh'),
                autoComplete: 'off',
                autoFocus: true,
                onChange: (event) => { setName(event.target.value); setError(''); },
              })
            ),
            h('div', { className: 'st-field' },
              h('span', { className: 'st-field-label' }, t('create.gender')),
              h('div', { className: 'st-gender-row' },
                ['girl', 'boy'].map((option) => h('button', {
                  key: option,
                  type: 'button',
                  className: 'st-gender' + (gender === option ? ' on' : ''),
                  'aria-pressed': gender === option,
                  onClick: () => setGender(option),
                },
                  h(Sprite, { gender: option, idle: false }),
                  t(option === 'girl' ? 'create.girl' : 'create.boy')
                ))
              )
            ),
            error ? h('div', { className: 'st-error' }, error) : null,
            h('div', { className: 'st-create-actions' },
              h('button', { type: 'submit', className: 'st-btn primary', style: { flex: 1 } },
                h(Icon, { name: 'sparkle' }), t('create.start')),
              props.canCancel
                ? h('button', { type: 'button', className: 'st-btn ghost', onClick: props.onCancel }, t('create.cancel'))
                : null
            )
          ),
          h('div', { className: 'st-create-stage' },
            h(Scenery, { season: seasonOfNow() }),
            h(Sprite, { gender, idle: true, className: 'big', label: t('create.title') }),
            h('div', { className: 'st-create-hint' }, t('home.tap'))
          )
        )
      );
    }

    function HomeScreen(props) {
      const save = props.save;
      const t = props.t;
      const lang = langOf(t);
      const today = save.day;
      const growth = growthInfo(save.completedDates.length);
      const streak = displayStreak(save, today);
      const total = save.tasks.length;
      const done = save.tasks.filter((task) => task.done).length;
      const achieved = save.completedDates.indexOf(today) >= 0;
      const setsDone = THEMES.filter((theme) => themeComplete(save.owned, theme.id)).length;
      const pending = save.vouchers.filter((voucher) => !voucher.used).length;
      const [happy, setHappy] = useState(false);
      const [speech, setSpeech] = useState(0);
      const timers = useRef([]);
      useEffect(() => () => { timers.current.forEach((id) => window.clearTimeout(id)); }, []);
      const mood = achieved
        ? t('home.mood.achieved')
        : (total > 0 && done === total)
          ? t('home.mood.late')
          : done > 0
            ? t('home.mood.progress', { done })
            : t('home.mood.plan');
      const bubble = speech > 0 ? t('home.speech.' + (((speech - 1) % 6) + 1)) : mood;
      const tap = () => {
        setHappy(true);
        setSpeech((value) => value + 1);
        timers.current.forEach((id) => window.clearTimeout(id));
        timers.current = [
          window.setTimeout(() => setHappy(false), 760),
          window.setTimeout(() => setSpeech(0), 4200),
        ];
      };
      const ownedCount = save.owned.length;
      return h('div', { className: 'st-home' },
        h('div', { className: 'st-stage' },
          h(Scenery, { season: seasonOfNow() }),
          h('div', { className: 'st-stage-chips' },
            h('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } },
              h('span', { className: 'st-chip' }, h(Icon, { name: 'star', size: 11 }), t('home.level') + ' ' + growth.level),
              h('span', { className: 'st-chip lilac' }, t('stage.' + growth.stage)),
              streak > 0
                ? h('span', { className: 'st-chip hot' }, h(Icon, { name: 'flame', size: 11 }), t('home.streak', { n: streak }))
                : null
            ),
            achieved ? h('span', { className: 'st-chip gold' }, h(Icon, { name: 'check', size: 11 }), t('home.allDone')) : null
          ),
          h('div', { className: 'st-bubble' }, bubble),
          h('div', {
            className: 'st-hero',
            role: 'button',
            tabIndex: 0,
            'aria-label': t('home.tap'),
            onClick: tap,
            onKeyDown: (event) => {
              if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); tap(); }
            },
          },
            h(Sprite, {
              gender: save.character.gender,
              equipped: save.equipped,
              stage: growth.index,
              idle: true,
              happy,
              label: save.character.name,
            }),
            happy
              ? h('div', { className: 'st-hearts' },
                  [0, 1, 2].map((index) => h('span', {
                    key: index,
                    className: 'st-heart',
                    style: { left: (index * 18 - 18) + 'px', animationDelay: (index * 0.12) + 's' },
                  }, h(Icon, { name: 'heart', size: 15 })))
                )
              : null
          ),
          h('div', { className: 'st-hint' }, t('home.tap')),
          h('div', { className: 'st-plate' },
            h('div', { className: 'st-plate-row' },
              h('div', { className: 'st-plate-name' }, save.character.name),
              h('span', { className: 'st-plate-tag' }, t('home.level') + ' ' + growth.level + ' · ' + t('stage.' + growth.stage)),
              h('span', { className: 'st-plate-tag pink' }, save.character.gender === 'boy' ? t('create.boy') : t('create.girl'))
            ),
            h('div', { className: 'st-growth' },
              h('span', { style: { flex: 'none' } }, t('home.growth')),
              h('div', { className: 'st-bar' }, h('i', { style: { width: pct(growth.progress) + '%' } })),
              h('span', { style: { flex: 'none' } }, growth.nextAt ? t('home.next', { n: growth.remaining }) : t('home.max'))
            )
          )
        ),
        h('div', { className: 'st-col' },
          h('div', { className: 'st-card' },
            h('div', { className: 'st-card-head' },
              h('div', { className: 'st-card-title' }, h(Icon, { name: 'list' }), t('home.today')),
              h('div', { className: 'st-card-sub' }, dateLabel(today, lang))
            ),
            h('div', { style: { display: 'flex', alignItems: 'baseline', gap: '6px' } },
              h('b', { style: { fontSize: '24px', fontWeight: 900, lineHeight: 1 } }, done + '/' + total),
              h('span', { style: { fontSize: '10px', color: '#A39DBA', fontWeight: 700 } }, t('home.todaySub', { done, total }))
            ),
            h('div', { className: 'st-bar', style: { marginTop: '8px' } },
              h('i', { style: { width: (total ? Math.round(done / total * 100) : 0) + '%' } })),
            h('div', { style: { marginTop: '6px' } },
              total === 0
                ? h('div', { className: 'st-empty', style: { padding: '8px 0' } }, t('home.emptyTasks'))
                : save.tasks.slice(0, 3).map((task) => h('div', { key: task.id, className: 'st-mini' },
                    h('span', { className: 'st-mini-dot' + (task.done ? ' on' : '') }),
                    h('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, task.title || t('tasks.namePh')),
                    h('span', { className: 'st-mini-time' }, task.start + '–' + task.end)
                  ))
            ),
            h('div', { className: 'st-actions' },
              h('button', { type: 'button', className: 'st-btn primary', onClick: () => props.onNavigate('tasks') },
                achieved ? t('home.goTasks') : t('home.startTasks'), h(Icon, { name: 'right', size: 14 }))
            )
          ),
          h('div', { className: 'st-card grow' },
            h('div', { className: 'st-card-head' },
              h('div', { className: 'st-card-title' }, h(Icon, { name: 'shirt' }), t('home.collection')),
              h('div', { className: 'st-card-sub' }, t('home.collectionSub', { n: ownedCount, total: ITEMS.length }))
            ),
            h('div', { className: 'st-bar' }, h('i', { style: { width: pct(ownedCount / ITEMS.length) + '%' } })),
            h('div', { style: { marginTop: '7px' } },
              THEMES.map((theme) => {
                const count = themeCount(save.owned, theme.id);
                return h('div', { key: theme.id, className: 'st-set-line' },
                  h('span', { className: 'st-set-dot', style: { background: theme.main } }),
                  h('span', { style: { flex: 'none' } }, t('theme.' + theme.id)),
                  h('div', { className: 'st-bar' }, h('i', { style: { width: pct(count / 10) + '%', background: theme.main } })),
                  h('b', null, count + '/10')
                );
              })
            ),
            h('div', { className: 'st-actions' },
              h('button', { type: 'button', className: 'st-btn sky', onClick: () => props.onNavigate('dress') },
                t('home.goDress'), h(Icon, { name: 'right', size: 14 }))
            )
          ),
          h('div', { className: 'st-card' },
            h('div', { className: 'st-card-head' },
              h('div', { className: 'st-card-title' }, h(Icon, { name: 'medal' }), t('home.awards')),
              h('div', { className: 'st-card-sub' }, t('home.sets', { n: setsDone, total: THEMES.length }))
            ),
            h('div', { className: 'st-stat-row' },
              h('div', { className: 'st-stat' }, h('b', null, save.medals.length), h('span', null, t('awards.tabMedals'))),
              h('div', { className: 'st-stat' }, h('b', null, pending), h('span', null, t('awards.vPending')))
            ),
            h('div', { className: 'st-actions' },
              h('button', { type: 'button', className: 'st-btn ghost', onClick: () => props.onNavigate('awards') },
                t('home.goAwards'))
            ),
            h('button', { type: 'button', className: 'st-link', onClick: props.onNewCharacter, style: { marginTop: '4px' } },
              h(Icon, { name: 'plus', size: 12 }), t('home.newChar'))
          )
        )
      );
    }

    function TasksScreen(props) {
      const save = props.save;
      const t = props.t;
      const lang = langOf(t);
      const [, setTick] = useState(0);
      useEffect(() => {
        const id = window.setInterval(() => setTick((value) => value + 1), 1000);
        return () => window.clearInterval(id);
      }, []);
      const now = new Date();
      const total = save.tasks.length;
      const done = save.tasks.filter((task) => task.done).length;
      const achieved = save.completedDates.indexOf(save.day) >= 0;
      const lateCount = save.tasks.filter((task) => task.done && task.late).length;
      const selected = save.selectedTheme || null;
      const renderStatus = (task, remaining, isLate) => {
        if (task.done && isLate) return h('span', { className: 'st-status late' }, t('tasks.late'));
        if (task.done) return h('span', { className: 'st-status done' }, h(Icon, { name: 'check', size: 10 }), t('tasks.done'));
        if (task.startedAt) return h('span', { className: 'st-status run' }, remaining ? t('tasks.remaining', { time: remaining }) : t('tasks.overdue'));
        return h('span', { className: 'st-status todo' }, t('tasks.todo'));
      };
      return h('div', { className: 'st-tasks' },
        h('div', { className: 'st-card' },
          h('div', { className: 'st-page-head' },
            h('div', null,
              h('div', { className: 'st-page-title' }, t('tasks.title')),
              h('div', { className: 'st-page-sub' }, t('tasks.sub'))
            ),
            h('div', { style: { display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px' } },
              h('span', { className: 'st-date-tag' }, dateLabel(save.day, lang)),
              h('span', { className: 'st-chip gold' }, h(Icon, { name: 'clock', size: 11 }), t('tasks.deadline', { time: save.deadline }))
            )
          ),
          h('div', { className: 'st-progress-line' },
            h('div', { className: 'st-bar' }, h('i', { style: { width: (total ? Math.round(done / total * 100) : 0) + '%' } })),
            h('b', null, t('tasks.progress', { done, total }))
          ),
          achieved
            ? h('div', { className: 'st-note green', style: { marginTop: '10px' } },
                h(Icon, { name: 'check', size: 14 }),
                h('span', null, t('tasks.dayDone') + ' · ' + t('tasks.dayDoneSub'))
              )
            : lateCount > 0
              ? h('div', { className: 'st-note red', style: { marginTop: '10px' } },
                  h(Icon, { name: 'clock', size: 14 }),
                  h('span', null, t('tasks.lateNote', { n: lateCount }))
                )
              : null,
          h('div', { className: 'st-task-list' },
            save.tasks.length === 0
              ? h('div', { className: 'st-empty' }, t('tasks.empty'))
              : save.tasks.map((task, index) => {
                  const limit = { start: taskWindow(save.day, task).start, end: taskDeadline(save.day, task, save.deadline) };
                  const invalid = !taskWindowValid(task);
                  const running = !task.done && !!task.startedAt;
                  const remaining = running ? remainingClock(limit.end, now) : null;
                  const earlyDone = task.done && task.doneAt && new Date(task.doneAt).getTime() < limit.start.getTime();
                  const minutes = Math.max(0, timeToMinutes(task.end) - timeToMinutes(task.start));
                  return h('div', {
                    key: task.id,
                    className: 'st-task'
                      + (task.done ? (task.late ? ' late' : ' done') : '')
                      + (running ? ' running' : '')
                      + (invalid ? ' invalid' : ''),
                  },
                    h('div', { className: 'st-task-index ' + (task.done ? (task.late ? 'late' : 'on') : '') },
                      task.done ? h(Icon, { name: task.late ? 'clock' : 'check', size: 15 }) : String(index + 1)),
                    h('div', { className: 'st-task-main' },
                      h('div', { className: 'st-task-top' },
                        h('input', {
                          className: 'st-task-title-input',
                          value: task.title,
                          maxLength: 24,
                          disabled: task.done || achieved,
                          placeholder: t('tasks.namePh'),
                          'aria-label': t('tasks.namePh'),
                          onChange: (event) => props.onTitleChange(task.id, event.target.value),
                        }),
                        renderStatus(task, remaining, task.late)
                      ),
                      h('div', { className: 'st-task-meta' },
                        h('input', {
                          className: 'st-time',
                          type: 'time',
                          value: task.start,
                          disabled: task.done || running || achieved,
                          'aria-label': t('tasks.start'),
                          onChange: (event) => props.onTimeChange(task.id, 'start', event.target.value),
                        }),
                        h('span', { className: 'st-time-sep' }, t('tasks.timeSep')),
                        h('input', {
                          className: 'st-time',
                          type: 'time',
                          value: task.end,
                          max: save.deadline,
                          disabled: task.done || running || achieved,
                          'aria-label': t('tasks.finish'),
                          onChange: (event) => props.onTimeChange(task.id, 'end', event.target.value),
                        }),
                        h('span', { className: 'st-task-note' + (invalid ? ' warn' : '') },
                          invalid
                            ? t('tasks.invalid')
                            : running
                              ? (remaining ? t('tasks.remaining', { time: remaining }) : t('tasks.overdue'))
                              : task.done
                                ? (task.late ? t('tasks.doneLate') : clockLabel(task.doneAt) + (earlyDone ? ' · ' + t('tasks.early') : ''))
                                : minutes + ' ' + t('common.minute'))
                      ),
                      h('div', { className: 'st-task-actions' },
                        !task.done
                          ? h('button', {
                              type: 'button',
                              className: 'st-btn ' + (running ? 'primary' : 'sky') + ' small',
                              disabled: invalid || achieved,
                              onClick: () => (running ? props.onComplete(task.id) : props.onStart(task.id)),
                            }, running ? t('tasks.finish') : t('tasks.start'))
                          : null,
                        !task.done && !achieved
                          ? h('button', {
                              type: 'button',
                              className: 'st-remove',
                              title: t('common.delete'),
                              'aria-label': t('common.delete'),
                              onClick: () => props.onRemoveTask(task.id),
                            }, h(Icon, { name: 'trash', size: 14 }))
                          : null
                      )
                    )
                  );
                }),
            !achieved
              ? h('button', { type: 'button', className: 'st-task-add', onClick: props.onAddTask },
                  h(Icon, { name: 'plus', size: 13 }), t('tasks.add'))
              : null
          )
        ),
        h('div', { className: 'st-col' },
          h('div', { className: 'st-card' },
            h('div', { className: 'st-card-head' },
              h('div', { className: 'st-card-title' }, h(Icon, { name: 'gift' }), t('tasks.setTitle')),
              h('div', { className: 'st-card-sub' }, t('tasks.total', { n: total }))
            ),
            h('div', { className: 'st-card-sub', style: { marginBottom: '4px' } }, t('tasks.setSub')),
            h('button', {
              type: 'button',
              className: 'st-set-option' + (selected === null ? ' on' : ''),
              onClick: () => props.onSelectTheme(null),
            },
              h('span', { className: 'st-radio' }),
              h('span', { className: 'st-set-name' }, t('tasks.setRandom'))
            ),
            THEMES.map((theme) => {
              const count = themeCount(save.owned, theme.id);
              return h('button', {
                key: theme.id,
                type: 'button',
                className: 'st-set-option' + (selected === theme.id ? ' on' : ''),
                onClick: () => props.onSelectTheme(theme.id),
              },
                h('span', { className: 'st-radio' }),
                h('span', { className: 'st-set-dot', style: { background: theme.main } }),
                h('span', { className: 'st-set-name' }, t('theme.' + theme.id)),
                h('b', null, count + '/10')
              );
            })
          ),
          h('div', { className: 'st-card' },
            h('div', { className: 'st-card-title' }, h(Icon, { name: 'sparkle' }), t('tasks.reward')),
            h('div', { className: 'st-gift-hint' },
              h('div', null, t('tasks.deadlineNote', { time: save.deadline })),
              h('div', { style: { marginTop: '4px' } }, t('tasks.rewardBody')),
              h('div', { style: { marginTop: '4px' } }, t('tasks.streakBody'))
            )
          ),
          h('button', { type: 'button', className: 'st-btn ghost wide', onClick: props.onGoHome },
            h(Icon, { name: 'left', size: 14 }), t('tasks.back'))
        )
      );
    }

    function DressScreen(props) {
      const save = props.save;
      const t = props.t;
      const lang = langOf(t);
      const [slot, setSlot] = useState('hair');
      const [draft, setDraft] = useState(() => Object.assign({}, save.equipped));
      const dirty = SLOTS.some((entry) => (draft[entry.id] || null) !== (save.equipped[entry.id] || null));
      const items = SLOT_ITEMS[slot];
      const ownedSet = new Set(save.owned);
      const selectedItem = draft[slot] ? ITEM_BY_ID[draft[slot]] : null;
      const previewEquipped = dirty ? draft : save.equipped;
      return h('div', { className: 'st-dress' },
        h('div', { className: 'st-slot-list' },
          SLOTS.map((entry) => {
            const count = SLOT_ITEMS[entry.id].filter((item) => ownedSet.has(item.id)).length;
            return h('button', {
              key: entry.id,
              type: 'button',
              className: 'st-slot-btn' + (slot === entry.id ? ' on' : ''),
              onClick: () => setSlot(entry.id),
            },
              h(Icon, { name: 'shirt', size: 14 }),
              h('span', null, t('slot.' + entry.id)),
              h('span', { className: 'st-slot-count' }, count + '/' + SLOT_ITEMS[entry.id].length)
            );
          })
        ),
        h('div', { className: 'st-card' },
          h('div', { className: 'st-page-head' },
            h('div', null,
              h('div', { className: 'st-page-title', style: { fontSize: '18px' } }, t('dress.title') + ' · ' + t('slot.' + slot)),
              h('div', { className: 'st-page-sub' }, t('dress.sub'))
            ),
            h('span', { className: 'st-date-tag' }, t('dress.owned', { n: SLOT_ITEMS[slot].filter((item) => ownedSet.has(item.id)).length }))
          ),
          h('div', { className: 'st-item-grid' },
            h('button', {
              type: 'button',
              className: 'st-item' + ((draft[slot] || null) === null ? ' on' : ''),
              onClick: () => setDraft(Object.assign({}, draft, { [slot]: null })),
            },
              h(Sprite, { gender: save.character.gender, equipped: {}, idle: false }),
              h('span', { className: 'st-item-name' }, t('dress.remove')),
              (draft[slot] || null) === null ? h('span', { className: 'st-item-badge' }, t('common.wearing')) : null
            ),
            items.map((item) => {
              const owned = ownedSet.has(item.id);
              const active = draft[slot] === item.id;
              return h('button', {
                key: item.id,
                type: 'button',
                className: 'st-item' + (active ? ' on' : '') + (owned ? '' : ' locked'),
                'aria-pressed': active,
                onClick: () => {
                  if (!owned) {
                    props.toast(t('dress.lockedHint'), '');
                    return;
                  }
                  setDraft(Object.assign({}, draft, { [slot]: item.id }));
                },
              },
                h(Sprite, { gender: save.character.gender, equipped: { [slot]: item.id }, idle: false }),
                h('span', { className: 'st-item-name' }, owned ? t('item.' + item.id) : '???'),
                active
                  ? h('span', { className: 'st-item-badge' }, t('common.wearing'))
                  : owned
                    ? h('span', { className: 'st-item-badge' }, t('dress.itemOwned'))
                    : h('span', { className: 'st-item-badge lock' }, h(Icon, { name: 'lock', size: 9 })),
                owned ? null : h('span', { className: 'st-lock-overlay' }, h(Icon, { name: 'lock', size: 13 }))
              );
            })
          ),
          items.length === 0 ? h('div', { className: 'st-empty' }, t('dress.empty')) : null,
          h('div', { className: 'st-card-sub', style: { marginTop: '10px' } }, t('dress.lockedHint'))
        ),
        h('div', { className: 'st-card st-preview-card' },
          h('div', { className: 'st-preview-stage' },
            h('span', { className: 'st-draft-tag' + (dirty ? '' : ' saved') }, dirty ? t('dress.draft') : t('dress.preview')),
            h(Sprite, {
              gender: save.character.gender,
              equipped: previewEquipped,
              stage: growthInfo(save.completedDates.length).index,
              idle: true,
              label: save.character.name,
            })
          ),
          h('div', { className: 'st-preview-name' },
            selectedItem
              ? t('slot.' + slot) + ' · ' + t('item.' + selectedItem.id)
              : t('slot.' + slot) + ' · ' + t('dress.remove')),
          h('div', { className: 'st-preview-actions' },
            h('button', {
              type: 'button',
              className: 'st-btn primary',
              disabled: !dirty,
              onClick: () => {
                props.onSaveOutfit(draft);
                props.toast(t('dress.saved'), 'good');
              },
            }, h(Icon, { name: 'check', size: 14 }), t('dress.save')),
            h('button', {
              type: 'button',
              className: 'st-btn ghost',
              disabled: !dirty,
              onClick: () => setDraft(Object.assign({}, save.equipped)),
            }, t('dress.reset'))
          ),
          h('div', { className: 'st-set-mini' },
            THEMES.map((theme) => {
              const count = themeCount(save.owned, theme.id);
              return h('div', { key: theme.id, className: 'st-set-mini-row' },
                h('span', { style: { width: 7, height: 7, borderRadius: 2, background: theme.main, flex: 'none' } }),
                h('span', { style: { flex: 'none' } }, t('theme.' + theme.id)),
                h('div', { className: 'st-bar' }, h('i', { style: { width: pct(count / 10) + '%', background: theme.main } })),
                h('b', null, count + '/10')
              );
            })
          )
        )
      );
    }

    function AwardsScreen(props) {
      const save = props.save;
      const t = props.t;
      const lang = langOf(t);
      const [tab, setTab] = useState('medals');
      const [filter, setFilter] = useState('all');
      const medals = save.medals.slice().sort((a, b) => new Date(b.earnedAt).getTime() - new Date(a.earnedAt).getTime());
      const themeMedals = {};
      medals.forEach((medal) => { if (medal.kind === 'theme' && medal.themeId) themeMedals[medal.themeId] = medal; });
      const lockedThemes = THEMES.filter((theme) => !themeMedals[theme.id]);
      const vouchers = save.vouchers.slice().sort((a, b) => new Date(b.earnedAt).getTime() - new Date(a.earnedAt).getTime());
      const vouchersPending = vouchers.filter((voucher) => !voucher.used);
      const vouchersUsed = vouchers.filter((voucher) => voucher.used);
      const shown = filter === 'pending' ? vouchersPending : filter === 'used' ? vouchersUsed : vouchers;
      const medalName = (medal) => {
        if (medal.kind === 'theme') return t('awards.themeMedal', { theme: t('theme.' + medal.themeId) });
        if (medal.kind === 'streak') return t('awards.streakMedal', { n: medal.days });
        return medal.name || t('awards.customMedal');
      };
      return h('div', { className: 'st-awards' },
        h('div', { className: 'st-awards-head' },
          h('div', null,
            h('div', { className: 'st-page-title' }, t('awards.title')),
            h('div', { className: 'st-page-sub' },
              t('awards.medalCount', { n: save.medals.length }) + ' · '
              + t('awards.voucherCount', { n: save.vouchers.length }) + ' · '
              + t('awards.vPending') + ' ' + vouchersPending.length)
          ),
          h('div', { className: 'st-tabs' },
            h('button', { type: 'button', className: 'st-tab' + (tab === 'medals' ? ' on' : ''), onClick: () => setTab('medals') }, t('awards.tabMedals')),
            h('button', { type: 'button', className: 'st-tab' + (tab === 'vouchers' ? ' on' : ''), onClick: () => setTab('vouchers') }, t('awards.tabVouchers'))
          )
        ),
        tab === 'medals'
          ? h(React.Fragment, null,
              medals.length === 0
                ? h('div', { className: 'st-card' }, h('div', { className: 'st-empty' }, t('awards.noMedals')))
                : h('div', { className: 'st-medal-grid' },
                    medals.map((medal) => h('div', { key: medal.id, className: 'st-medal' },
                      h(MedalBadge, { medal }),
                      h('div', { className: 'st-medal-info' },
                        h('div', { className: 'st-medal-name' }, medalName(medal)),
                        h('div', { className: 'st-medal-date' }, t('awards.earnedAt', { date: stampLabel(medal.earnedAt, lang) })),
                        medal.kind === 'custom' ? h('div', { className: 'st-medal-date' }, t('parent.customBadge')) : null
                      )
                    ))
                  ),
              lockedThemes.length > 0
                ? h(React.Fragment, null,
                    h('div', { className: 'st-section-title' }, h(Icon, { name: 'lock', size: 13 }), t('awards.lockedSets')),
                    h('div', { className: 'st-medal-grid' },
                      lockedThemes.map((theme) => {
                        const count = themeCount(save.owned, theme.id);
                        return h('div', { key: theme.id, className: 'st-medal locked' },
                          h(MedalBadge, { medal: { kind: 'theme', themeId: theme.id } }),
                          h('div', { className: 'st-medal-info' },
                            h('div', { className: 'st-medal-name' }, t('theme.' + theme.id)),
                            h('div', { className: 'st-medal-progress' },
                              h('div', { className: 'st-bar' }, h('i', { style: { width: pct(count / 10) + '%' } })),
                              h('b', null, t('awards.setProgress', { n: count }))
                            ),
                            h('div', { className: 'st-medal-date' }, t('awards.themeMedal', { theme: t('theme.' + theme.id) }))
                          )
                        );
                      })
                    )
                  )
                : null
            )
          : h(React.Fragment, null,
              h('div', { className: 'st-filter' },
                h('button', { type: 'button', className: filter === 'all' ? 'on' : '', onClick: () => setFilter('all') },
                  t('awards.vAll') + ' ' + vouchers.length),
                h('button', { type: 'button', className: filter === 'pending' ? 'on' : '', onClick: () => setFilter('pending') },
                  t('awards.vPending') + ' ' + vouchersPending.length),
                h('button', { type: 'button', className: filter === 'used' ? 'on' : '', onClick: () => setFilter('used') },
                  t('awards.vUsed') + ' ' + vouchersUsed.length)
              ),
              shown.length === 0
                ? h('div', { className: 'st-card' },
                    h('div', { className: 'st-empty' },
                      filter === 'pending' ? t('awards.vEmptyPending') : filter === 'used' ? t('awards.vEmptyUsed') : t('awards.vEmpty')))
                : h('div', { className: 'st-voucher-list' },
                    shown.map((voucher) => h(VoucherCard, {
                      key: voucher.id,
                      voucher,
                      t,
                      lang,
                      onUse: props.onUseVoucher,
                    }))
                  ),
              vouchersPending.length > 0
                ? h('div', { className: 'st-note green' }, h(Icon, { name: 'key', size: 13 }), h('span', null, t('awards.vHint')))
                : null
            )
      );
    }

    function readImageFile(file) {
      return new Promise((resolve, reject) => {
        if (!file || !/^image\//.test(file.type)) { reject(new Error('type')); return; }
        if (file.size > 10 * 1024 * 1024) { reject(new Error('big')); return; }
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('read'));
        reader.onload = () => {
          const image = new Image();
          image.onerror = () => reject(new Error('decode'));
          image.onload = () => {
            try {
              const max = 560;
              const scale = Math.min(1, max / Math.max(image.width || 1, image.height || 1));
              const canvas = document.createElement('canvas');
              canvas.width = Math.max(1, Math.round((image.width || 1) * scale));
              canvas.height = Math.max(1, Math.round((image.height || 1) * scale));
              const ctx = canvas.getContext('2d');
              ctx.fillStyle = '#FFFDF7';
              ctx.fillRect(0, 0, canvas.width, canvas.height);
              ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
              resolve(canvas.toDataURL('image/jpeg', 0.82));
            } catch (error) {
              reject(new Error('encode'));
            }
          };
          image.src = String(reader.result);
        };
        reader.readAsDataURL(file);
      });
    }

    function ParentScreen(props) {
      const save = props.save;
      const t = props.t;
      const lang = langOf(t);
      const [image, setImage] = useState(null);
      const [name, setName] = useState('');
      const [error, setError] = useState('');
      const [busy, setBusy] = useState(false);
      const [deadlineDraft, setDeadlineDraft] = useState(save.deadline);
      const inputRef = useRef(null);
      useEffect(() => { setDeadlineDraft(save.deadline); }, [save.deadline]);
      const customs = save.medals.filter((medal) => medal.kind === 'custom')
        .sort((a, b) => new Date(b.earnedAt).getTime() - new Date(a.earnedAt).getTime());
      const onFile = async (event) => {
        const file = event.target.files && event.target.files[0];
        event.target.value = '';
        if (!file) return;
        setError('');
        setBusy(true);
        try {
          const data = await readImageFile(file);
          setImage(data);
        } catch (err) {
          setError(t(err && err.message === 'big' ? 'parent.imageBig' : 'parent.imageError'));
        } finally {
          setBusy(false);
        }
      };
      const submit = () => {
        setError('');
        if (!image) { setError(t('parent.needImage')); return; }
        const trimmed = name.trim();
        if (!trimmed) { setError(t('parent.needName')); return; }
        if (trimmed.length > 12) { setError(t('parent.nameRule')); return; }
        if (customs.length >= 12) { setError(t('parent.limit')); return; }
        const ok = props.onAddCustom(trimmed, image);
        if (!ok) { setError(t('parent.storageError')); return; }
        setImage(null);
        setName('');
        props.toast(t('parent.created'), 'good');
      };
      return h('div', { className: 'st-parent' },
        h('div', { className: 'st-card' },
          h('div', { className: 'st-page-head' },
            h('div', null,
              h('div', { className: 'st-page-title', style: { fontSize: '18px' } }, t('parent.title')),
              h('div', { className: 'st-page-sub' }, t('parent.sub'))
            ),
            h('button', { type: 'button', className: 'st-btn ghost small', onClick: props.onLock },
              h(Icon, { name: 'lock', size: 13 }), t('parent.lock'))
          ),
          h('div', { className: 'st-card-title', style: { marginBottom: '8px' } }, h(Icon, { name: 'plus', size: 14 }), t('parent.createTitle')),
          h('label', { className: 'st-upload' },
            h('input', {
              ref: inputRef,
              type: 'file',
              accept: 'image/png,image/jpeg,image/webp,image/gif',
              onChange: onFile,
            }),
            image
              ? h('img', { src: image, alt: '' })
              : h(React.Fragment, null,
                  h(Icon, { name: 'upload', size: 26 }),
                  h('span', null, busy ? '…' : t('parent.upload')),
                  h('span', { style: { fontSize: '9px', fontWeight: 600 } }, t('parent.uploadHint'))
                ),
            image ? h('span', { style: { fontSize: '10px', fontWeight: 800, color: '#2E8F6B' } }, t('parent.changeImage')) : null
          ),
          h('div', { className: 'st-field' },
            h('label', { className: 'st-field-label', htmlFor: 'st-achievement-name' }, t('parent.setName')),
            h('input', {
              id: 'st-achievement-name',
              className: 'st-input',
              value: name,
              maxLength: 12,
              placeholder: t('parent.setNamePh'),
              onChange: (event) => { setName(event.target.value); setError(''); },
            })
          ),
          error ? h('div', { className: 'st-error' }, error) : null,
          h('button', {
            type: 'button',
            className: 'st-btn primary wide',
            style: { marginTop: '12px' },
            disabled: busy,
            onClick: submit,
          }, h(Icon, { name: 'sparkle', size: 14 }), t('parent.generate'))
        ),
        h('div', { className: 'st-col' },
          h('div', { className: 'st-card' },
            h('div', { className: 'st-card-head' },
              h('div', { className: 'st-card-title' }, h(Icon, { name: 'medal' }), t('parent.savedTitle')),
              h('div', { className: 'st-card-sub' }, customs.length + '/12')
            ),
            customs.length === 0
              ? h('div', { className: 'st-empty' }, t('parent.none'))
              : h('div', { className: 'st-custom-list' },
                  customs.map((medal) => h('div', { key: medal.id, className: 'st-custom' },
                    h('img', { src: medal.image, alt: '' }),
                    h('div', { className: 'st-custom-info' },
                      h('div', { className: 'st-custom-name' }, medal.name || t('awards.customMedal')),
                      h('div', { className: 'st-custom-date' }, stampLabel(medal.earnedAt, lang))
                    ),
                    h('button', {
                      type: 'button',
                      className: 'st-icon-btn',
                      title: t('common.delete'),
                      'aria-label': t('common.delete'),
                      onClick: () => props.askConfirm({
                        title: t('confirm.deleteTitle'),
                        body: t('parent.deleteBody'),
                        confirmLabel: t('confirm.deleteOk'),
                        danger: true,
                        onConfirm: () => props.onDeleteCustom(medal.id),
                      }),
                    }, h(Icon, { name: 'trash', size: 15 }))
                  ))
                )
          ),
          h('div', { className: 'st-card' },
            h('div', { className: 'st-card-head' },
              h('div', { className: 'st-card-title' }, h(Icon, { name: 'clock' }), t('parent.deadlineTitle')),
              h('div', { className: 'st-card-sub' }, t('parent.deadlineCurrent', { time: save.deadline }))
            ),
            h('div', { className: 'st-security-note' }, t('parent.deadlineNote')),
            h('div', { style: { display: 'flex', gap: '8px', alignItems: 'center', marginTop: '10px' } },
              h('input', {
                type: 'time',
                className: 'st-input',
                style: { flex: 1, minWidth: 0 },
                value: deadlineDraft,
                'aria-label': t('parent.deadlineTitle'),
                onChange: (event) => setDeadlineDraft(event.target.value),
              }),
              h('button', {
                type: 'button',
                className: 'st-btn primary small',
                disabled: !deadlineDraft || deadlineDraft === save.deadline,
                onClick: () => props.onChangeDeadline(deadlineDraft),
              }, t('parent.deadlineSave'))
            )
          ),
          h('div', { className: 'st-card' },
            h('div', { className: 'st-card-head' },
              h('div', { className: 'st-card-title' }, h(Icon, { name: 'list' }), t('parent.tasksTitle')),
              h('div', { className: 'st-card-sub' }, t('parent.tasksCurrent', { n: save.tasks.length }))
            ),
            h('div', { className: 'st-security-note' }, t('parent.tasksNote')),
            h('div', { className: 'st-custom-list', style: { marginTop: '8px' } },
              save.tasks.length === 0
                ? h('div', { className: 'st-empty', style: { padding: '8px 0' } }, t('tasks.empty'))
                : save.tasks.map((task) => h('div', {
                    key: task.id,
                    className: 'st-custom',
                    style: { flexDirection: 'column', alignItems: 'stretch', gap: '6px' },
                  },
                    h('div', { style: { display: 'flex', gap: '6px', alignItems: 'center' } },
                      h('input', {
                        className: 'st-input',
                        style: { height: '32px', fontSize: '11.5px', flex: 1, minWidth: 0 },
                        value: task.title,
                        maxLength: 24,
                        disabled: task.done,
                        placeholder: t('tasks.namePh'),
                        'aria-label': t('tasks.namePh'),
                        onChange: (event) => props.onTaskTitleChange(task.id, event.target.value),
                      }),
                      h('button', {
                        type: 'button',
                        className: 'st-icon-btn',
                        disabled: task.done,
                        style: { opacity: task.done ? 0.35 : 1 },
                        title: t('common.delete'),
                        'aria-label': t('common.delete'),
                        onClick: () => props.onRemoveTask(task.id),
                      }, h(Icon, { name: 'trash', size: 15 }))
                    ),
                    h('div', { style: { display: 'flex', gap: '6px', alignItems: 'center' } },
                      h('input', {
                        className: 'st-time',
                        type: 'time',
                        value: task.start,
                        disabled: task.done,
                        'aria-label': t('tasks.start'),
                        onChange: (event) => props.onTaskTimeChange(task.id, 'start', event.target.value),
                      }),
                      h('span', { className: 'st-time-sep' }, t('tasks.timeSep')),
                      h('input', {
                        className: 'st-time',
                        type: 'time',
                        value: task.end,
                        max: save.deadline,
                        disabled: task.done,
                        'aria-label': t('tasks.finish'),
                        onChange: (event) => props.onTaskTimeChange(task.id, 'end', event.target.value),
                      }),
                      task.done ? h('span', { className: 'st-status done' }, h(Icon, { name: 'check', size: 10 }), t('tasks.done')) : null
                    )
                  ))
            ),
            h('button', { type: 'button', className: 'st-task-add', onClick: props.onAddTask },
              h(Icon, { name: 'plus', size: 13 }), t('tasks.add'))
          ),
          h('div', { className: 'st-card' },
            h('div', { className: 'st-card-head' },
              h('div', { className: 'st-card-title' }, h(Icon, { name: 'key' }), t('parent.securityTitle'))
            ),
            h('div', { className: 'st-pin-status' },
              h('span', null, t('parent.pinStatus')),
              h('b', { className: save.pin ? '' : 'off' }, save.pin ? t('parent.pinOn') : t('parent.pinOff'))
            ),
            h('div', { className: 'st-security-note' }, t('parent.securityNote')),
            h('div', { className: 'st-actions' },
              h('button', { type: 'button', className: 'st-btn ghost small', onClick: props.onChangePin },
                t('parent.change'))
            )
          )
        )
      );
    }

    function PinModal(props) {
      const t = props.t;
      const config = props.config;
      const mode = props.mode;
      const [step, setStep] = useState(
        mode === 'reset' ? 'forgot' : mode === 'gate' && !config ? 'setup' : 'unlock'
      );
      const [pin, setPin] = useState('');
      const [pin2, setPin2] = useState('');
      const [question, setQuestion] = useState(config && config.question ? config.question : 'q1');
      const [answer, setAnswer] = useState('');
      const [error, setError] = useState('');
      const [shake, setShake] = useState(false);
      const fail = (message) => {
        setError(message);
        setShake(true);
        window.setTimeout(() => setShake(false), 420);
      };
      const submit = (event) => {
        event.preventDefault();
        setError('');
        if (step === 'unlock') {
          if (!checkPinConfig(config, pin)) { fail(t('parent.wrong')); return; }
          if (mode === 'change') {
            setPin('');
            setPin2('');
            setStep('setup');
            return;
          }
          props.onDone(null, { unlocked: true });
          return;
        }
        if (step === 'forgot') {
          if (!checkAnswer(config, answer)) { fail(t('parent.answerWrong')); return; }
          setPin('');
          setPin2('');
          setStep('reset');
          return;
        }
        if (!/^\d{4,6}$/.test(pin)) { fail(t('parent.pinRule')); return; }
        if (pin !== pin2) { fail(t('parent.pinMismatch')); return; }
        if (step === 'setup' && !config) {
          if (!answer.trim()) { fail(t('parent.answerRule')); return; }
          props.onDone(createPinConfig(pin, question, answer), { unlocked: true, saved: true });
          return;
        }
        const base = config || {};
        props.onDone(Object.assign({}, base, { hash: pinHash(pin, base.salt) }), {
          unlocked: true,
          saved: true,
          reset: step === 'reset',
        });
      };
      const title = step === 'setup'
        ? (mode === 'change' ? t('parent.changeTitle') : t('parent.setupTitle'))
        : step === 'forgot' || step === 'reset'
          ? t('parent.forgotTitle')
          : t('parent.gateTitle');
      const sub = step === 'setup'
        ? (mode === 'change' ? t('parent.changeSub') : t('parent.setupSub'))
        : step === 'reset'
          ? t('parent.resetSub')
          : step === 'forgot'
            ? t('parent.forgotSub')
            : t('parent.gateSub');
      return h(Modal, { title, onClose: props.onClose, className: shake ? 'shake' : '' },
        h('div', { className: 'st-modal-title' }, h(Icon, { name: 'lock', size: 17 }), title),
        h('div', { className: 'st-modal-sub' }, sub),
        h('form', { onSubmit: submit },
          step === 'unlock'
            ? h(React.Fragment, null,
                h('div', { className: 'st-field' },
                  h('label', { className: 'st-field-label', htmlFor: 'st-pin' }, t('parent.password')),
                  h('input', {
                    id: 'st-pin',
                    className: 'st-input pin',
                    type: 'password',
                    inputMode: 'numeric',
                    autoComplete: 'off',
                    maxLength: 6,
                    value: pin,
                    autoFocus: true,
                    placeholder: '••••',
                    onChange: (event) => { setPin(event.target.value.replace(/\D/g, '')); setError(''); },
                  })
                ),
                h('div', { className: 'st-pin-foot' },
                  h('button', {
                    type: 'button',
                    className: 'st-link',
                    style: { marginLeft: 'auto' },
                    onClick: () => { setError(''); setStep('forgot'); },
                  }, t('parent.forgot'))
                )
              )
            : null,
          step === 'setup' && !config
            ? h(React.Fragment, null,
                h('div', { className: 'st-field' },
                  h('label', { className: 'st-field-label', htmlFor: 'st-pin-new' }, t('parent.pin')),
                  h('input', {
                    id: 'st-pin-new',
                    className: 'st-input pin',
                    type: 'password',
                    inputMode: 'numeric',
                    autoComplete: 'off',
                    maxLength: 6,
                    value: pin,
                    autoFocus: true,
                    placeholder: '••••',
                    onChange: (event) => { setPin(event.target.value.replace(/\D/g, '')); setError(''); },
                  })
                ),
                h('div', { className: 'st-field' },
                  h('label', { className: 'st-field-label', htmlFor: 'st-pin-confirm' }, t('parent.pinConfirm')),
                  h('input', {
                    id: 'st-pin-confirm',
                    className: 'st-input pin',
                    type: 'password',
                    inputMode: 'numeric',
                    autoComplete: 'off',
                    maxLength: 6,
                    value: pin2,
                    placeholder: '••••',
                    onChange: (event) => { setPin2(event.target.value.replace(/\D/g, '')); setError(''); },
                  })
                ),
                h('div', { className: 'st-field' },
                  h('label', { className: 'st-field-label', htmlFor: 'st-pin-question' }, t('parent.question')),
                  h('select', {
                    id: 'st-pin-question',
                    className: 'st-input',
                    value: question,
                    onChange: (event) => setQuestion(event.target.value),
                  },
                    ['q1', 'q2', 'q3'].map((key) => h('option', { key, value: key }, t('parent.' + key)))
                  )
                ),
                h('div', { className: 'st-field' },
                  h('label', { className: 'st-field-label', htmlFor: 'st-pin-answer' }, t('parent.answer')),
                  h('input', {
                    id: 'st-pin-answer',
                    className: 'st-input',
                    value: answer,
                    autoComplete: 'off',
                    placeholder: t('parent.answerPh'),
                    onChange: (event) => { setAnswer(event.target.value); setError(''); },
                  })
                )
              )
            : null,
          step === 'setup' && config
            ? h(React.Fragment, null,
                h('div', { className: 'st-field' },
                  h('label', { className: 'st-field-label', htmlFor: 'st-pin-new' }, t('parent.pin')),
                  h('input', {
                    id: 'st-pin-new',
                    className: 'st-input pin',
                    type: 'password',
                    inputMode: 'numeric',
                    autoComplete: 'off',
                    maxLength: 6,
                    value: pin,
                    autoFocus: true,
                    placeholder: '••••',
                    onChange: (event) => { setPin(event.target.value.replace(/\D/g, '')); setError(''); },
                  })
                ),
                h('div', { className: 'st-field' },
                  h('label', { className: 'st-field-label', htmlFor: 'st-pin-confirm' }, t('parent.pinConfirm')),
                  h('input', {
                    id: 'st-pin-confirm',
                    className: 'st-input pin',
                    type: 'password',
                    inputMode: 'numeric',
                    autoComplete: 'off',
                    maxLength: 6,
                    value: pin2,
                    placeholder: '••••',
                    onChange: (event) => { setPin2(event.target.value.replace(/\D/g, '')); setError(''); },
                  })
                )
              )
            : null,
          step === 'forgot'
            ? h(React.Fragment, null,
                h('div', { className: 'st-question' }, config ? t('parent.' + config.question) : ''),
                h('div', { className: 'st-field' },
                  h('label', { className: 'st-field-label', htmlFor: 'st-pin-answer' }, t('parent.answer')),
                  h('input', {
                    id: 'st-pin-answer',
                    className: 'st-input',
                    value: answer,
                    autoComplete: 'off',
                    autoFocus: true,
                    placeholder: t('parent.answerPh'),
                    onChange: (event) => { setAnswer(event.target.value); setError(''); },
                  })
                )
              )
            : null,
          step === 'reset'
            ? h(React.Fragment, null,
                h('div', { className: 'st-field' },
                  h('label', { className: 'st-field-label', htmlFor: 'st-pin-new' }, t('parent.pin')),
                  h('input', {
                    id: 'st-pin-new',
                    className: 'st-input pin',
                    type: 'password',
                    inputMode: 'numeric',
                    autoComplete: 'off',
                    maxLength: 6,
                    value: pin,
                    autoFocus: true,
                    placeholder: '••••',
                    onChange: (event) => { setPin(event.target.value.replace(/\D/g, '')); setError(''); },
                  })
                ),
                h('div', { className: 'st-field' },
                  h('label', { className: 'st-field-label', htmlFor: 'st-pin-confirm' }, t('parent.pinConfirm')),
                  h('input', {
                    id: 'st-pin-confirm',
                    className: 'st-input pin',
                    type: 'password',
                    inputMode: 'numeric',
                    autoComplete: 'off',
                    maxLength: 6,
                    value: pin2,
                    placeholder: '••••',
                    onChange: (event) => { setPin2(event.target.value.replace(/\D/g, '')); setError(''); },
                  })
                )
              )
            : null,
          error ? h('div', { className: 'st-error' }, error) : null,
          h('div', { className: 'st-modal-actions' },
            h('button', { type: 'button', className: 'st-btn ghost', onClick: props.onClose }, t('common.cancel')),
            h('button', { type: 'submit', className: 'st-btn primary' },
              step === 'unlock' ? t('parent.unlock')
                : step === 'forgot' ? t('common.confirm')
                  : step === 'reset' ? t('parent.reset')
                    : t('parent.setup'))
          )
        )
      );
    }
    function Header(props) {
      const t = props.t;
      const items = [
        ['home', 'home'],
        ['tasks', 'list'],
        ['dress', 'shirt'],
        ['awards', 'medal'],
        ['parent', 'lock'],
      ];
      return h('div', { className: 'st-head' },
        h('div', { className: 'st-brand' },
          h('div', { className: 'st-logo' }, h(SproutMark, { size: 25 })),
          h('div', { className: 'st-brand-text' },
            h('div', { className: 'st-brand-title' }, t('app.title')),
            h('div', { className: 'st-brand-sub' }, t('app.subtitle'))
          )
        ),
        props.showNav
          ? h('nav', { className: 'st-nav', 'aria-label': t('app.title') },
              items.map(([id, icon]) => h('button', {
                key: id,
                type: 'button',
                className: 'st-nav-btn' + (props.screen === id ? ' on' : ''),
                onClick: () => props.onNavigate(id),
              },
                h(Icon, { name: id === 'parent' && props.unlocked ? 'key' : icon, size: 14 }),
                t('nav.' + id)
              ))
            )
          : null,
        h('div', { className: 'st-head-right' },
          h('button', {
            type: 'button',
            className: 'st-icon-btn',
            title: t('nav.close'),
            'aria-label': t('nav.close'),
            onClick: props.onClose,
          }, h(Icon, { name: 'close', size: 18 }))
        )
      );
    }

    function Game(props) {
      const t = useMemo(() => makeTranslator(props), [props.t]);
      const lang = langOf(t);
      const [save, setSave] = useState(() => {
        const stored = normalizeSave(safeRead(STORE_KEY, null));
        return stored ? rollDay(stored, dateKey(new Date())) : null;
      });
      const [screen, setScreen] = useState('home');
      const [unlocked, setUnlocked] = useState(false);
      const [pinFlow, setPinFlow] = useState(null);
      const [reward, setReward] = useState(null);
      const [confirm, setConfirm] = useState(null);
      const [toast, setToast] = useState(null);
      const toastTimer = useRef(0);

      const showToast = (message, tone) => {
        if (!message) return;
        window.clearTimeout(toastTimer.current);
        setToast({ msg: message, tone: tone || '' });
        toastTimer.current = window.setTimeout(() => setToast(null), 2500);
      };

      useEffect(() => () => window.clearTimeout(toastTimer.current), []);

      useEffect(() => {
        if (save) safeWrite(STORE_KEY, save);
      }, [save]);

      useEffect(() => {
        const check = () => {
          const key = dateKey(new Date());
          setSave((prev) => (prev ? rollDay(prev, key) : prev));
        };
        check();
        const id = window.setInterval(check, 30000);
        window.addEventListener('focus', check);
        return () => {
          window.clearInterval(id);
          window.removeEventListener('focus', check);
        };
      }, []);

      useEffect(() => {
        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = previous; };
      }, []);

      useEffect(() => {
        const onKey = (event) => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          event.stopPropagation();
          if (pinFlow) { setPinFlow(null); return; }
          if (reward) { setReward(null); return; }
          if (confirm) { setConfirm(null); return; }
          props.onClose();
        };
        window.addEventListener('keydown', onKey, true);
        return () => window.removeEventListener('keydown', onKey, true);
      }, [pinFlow, reward, confirm, props.onClose]);

      const navigate = (id) => {
        if (id === 'parent') {
          if (!save) return;
          if (unlocked) { setScreen('parent'); return; }
          setPinFlow({ intent: 'parent' });
          return;
        }
        if (unlocked) setUnlocked(false);
        setScreen(id);
      };

      const createCharacter = (name, gender) => {
        const fresh = createSave(name, gender, new Date(), lang, save && save.deadline ? save.deadline : undefined);
        if (save && save.pin) fresh.pin = save.pin;
        setSave(fresh);
        setScreen('home');
        setUnlocked(false);
        showToast(t('create.done'), 'good');
      };

      const openNewCharacter = () => {
        setConfirm({
          title: t('confirm.newCharTitle'),
          body: t('confirm.newCharBody'),
          confirmLabel: t('confirm.ok'),
          danger: true,
          onConfirm: () => setScreen('create'),
        });
      };

      const startTask = (taskId) => {
        if (!save) return;
        const task = save.tasks.find((entry) => entry.id === taskId);
        if (!task || task.done) return;
        const now = new Date();
        const limit = { start: taskWindow(save.day, task).start, end: taskDeadline(save.day, task, save.deadline) };
        let message = t('tasks.startOk');
        if (now.getTime() < limit.start.getTime()) message = t('tasks.startEarly');
        else if (now.getTime() > limit.end.getTime()) message = t('tasks.startLate');
        setSave(Object.assign({}, save, {
          tasks: save.tasks.map((entry) => (
            entry.id === taskId ? Object.assign({}, entry, { startedAt: now.toISOString() }) : entry
          )),
        }));
        showToast(message);
      };

      const completeTask = (taskId) => {
        if (!save) return;
        const task = save.tasks.find((entry) => entry.id === taskId);
        if (!task || task.done) return;
        const now = new Date();
        const limit = { start: taskWindow(save.day, task).start, end: taskDeadline(save.day, task, save.deadline) };
        const late = now.getTime() > limit.end.getTime();
        const early = now.getTime() < limit.start.getTime();
        const next = Object.assign({}, save, {
          tasks: save.tasks.map((entry) => (
            entry.id === taskId
              ? Object.assign({}, entry, { done: true, late, doneAt: now.toISOString() })
              : entry
          )),
        });
        const allDone = next.tasks.every((entry) => entry.done);
        const allOnTime = next.tasks.length > 0 && allDone && next.tasks.every((entry) => !entry.late);
        if (allOnTime && next.completedDates.indexOf(next.day) < 0) {
          const result = awardDay(next, now);
          setSave(result.save);
          setReward(result.reward);
          return;
        }
        setSave(next);
        if (late) {
          showToast(t('tasks.doneLate'), 'warn');
        } else {
          showToast(early ? t('tasks.doneEarly') : t('tasks.doneOnTime'), 'good');
        }
        if (allDone && !allOnTime) {
          showToast(t('tasks.lateNote', { n: next.tasks.filter((entry) => entry.late).length }), 'warn');
        }
      };

      const changeTaskTime = (taskId, field, value) => {
        if (!save || !value) return;
        let nextValue = value;
        if (field === 'end' && timeToMinutes(value) > deadlineMinutes(save.deadline)) {
          nextValue = save.deadline;
          showToast(t('tasks.deadlineClamp', { time: save.deadline }), 'warn');
        }
        setSave(Object.assign({}, save, {
          tasks: save.tasks.map((entry) => (
            entry.id === taskId ? Object.assign({}, entry, { [field]: nextValue }) : entry
          )),
        }));
      };

      const changeTaskTitle = (taskId, value) => {
        if (!save) return;
        setSave(Object.assign({}, save, {
          tasks: save.tasks.map((entry) => (
            entry.id === taskId ? Object.assign({}, entry, { title: value.slice(0, 24) }) : entry
          )),
        }));
      };

      const addTask = () => {
        if (!save) return;
        const now = new Date();
        const startMinutes = Math.min(Math.max(0, deadlineMinutes(save.deadline) - 30), Math.ceil((now.getHours() * 60 + now.getMinutes() + 5) / 5) * 5);
        const task = {
          id: uid('task'),
          title: t('tasks.newTask'),
          start: minutesToTime(startMinutes),
          end: save.deadline,
          done: false,
          late: false,
          startedAt: null,
          doneAt: null,
        };
        setSave(Object.assign({}, save, { tasks: save.tasks.concat([task]) }));
      };

      const removeTask = (taskId) => {
        if (!save) return;
        setSave(Object.assign({}, save, { tasks: save.tasks.filter((entry) => entry.id !== taskId) }));
      };

      const selectTheme = (themeId) => {
        if (!save) return;
        setSave(Object.assign({}, save, { selectedTheme: themeId }));
      };

      const saveOutfit = (draft) => {
        if (!save) return;
        setSave(Object.assign({}, save, { equipped: Object.assign({}, draft) }));
      };

      const equipItem = (item) => {
        if (!save) return;
        const next = Object.assign({}, save, {
          equipped: Object.assign({}, save.equipped, { [item.slot]: item.id }),
        });
        setSave(next);
        setReward(null);
        setScreen('home');
        showToast(t('dress.saved'), 'good');
      };

      const useVoucher = (voucher) => {
        if (!save) return;
        setSave(Object.assign({}, save, {
          vouchers: save.vouchers.map((entry) => (
            entry.id === voucher.id
              ? Object.assign({}, entry, { used: true, usedAt: new Date().toISOString() })
              : entry
          )),
        }));
        showToast(t('awards.vUseOk'), 'good');
      };

      const addCustom = (name, image) => {
        if (!save) return false;
        const medal = { id: uid('medal'), kind: 'custom', name, image, earnedAt: new Date().toISOString() };
        const next = Object.assign({}, save, { medals: save.medals.concat([medal]) });
        if (!safeWrite(STORE_KEY, next)) return false;
        setSave(next);
        return true;
      };

      const deleteCustom = (medalId) => {
        if (!save) return;
        setSave(Object.assign({}, save, {
          medals: save.medals.filter((medal) => medal.id !== medalId),
        }));
        showToast(t('parent.deleted'));
      };

      const askConfirm = (data) => setConfirm(data);

      const handlePinDone = (nextConfig, info) => {
        if (nextConfig) setSave((prev) => (prev ? Object.assign({}, prev, { pin: nextConfig }) : prev));
        const intent = pinFlow && pinFlow.intent;
        setPinFlow(null);
        if (info && info.saved) {
          showToast(
            intent === 'change' ? t('parent.changeOk') : info.reset ? t('parent.resetOk') : t('parent.pinSaved'),
            'good'
          );
        }
        if (info && info.unlocked) {
          setUnlocked(true);
          if (intent === 'parent') setScreen('parent');
        }
      };

      const changeDeadline = (value) => {
        if (!save || !validTime(value)) return;
        const limit = timeToMinutes(value);
        const nextTasks = save.tasks.map((entry) => {
          let start = entry.start;
          if (timeToMinutes(start) >= limit) start = minutesToTime(Math.max(0, limit - 30));
          return Object.assign({}, entry, { end: value, start });
        });
        setSave(Object.assign({}, save, { deadline: value, tasks: nextTasks }));
        showToast(t('parent.deadlineSaved'), 'good');
      };

      const lockParent = () => {
        setUnlocked(false);
        setScreen('home');
        showToast(t('parent.locked'));
      };

      const showCreate = !save || screen === 'create';
      let content = null;
      if (showCreate) {
        content = h(CreateScreen, {
          t,
          canCancel: !!save,
          onCreate: createCharacter,
          onCancel: () => setScreen('home'),
        });
      } else if (screen === 'tasks') {
        content = h(TasksScreen, {
          save,
          t,
          onStart: startTask,
          onComplete: completeTask,
          onTimeChange: changeTaskTime,
          onTitleChange: changeTaskTitle,
          onAddTask: addTask,
          onRemoveTask: removeTask,
          onSelectTheme: selectTheme,
          onGoHome: () => setScreen('home'),
        });
      } else if (screen === 'dress') {
        content = h(DressScreen, {
          save,
          t,
          toast: showToast,
          onSaveOutfit: saveOutfit,
        });
      } else if (screen === 'awards') {
        content = h(AwardsScreen, {
          save,
          t,
          onUseVoucher: useVoucher,
        });
      } else if (screen === 'parent' && unlocked) {
        content = h(ParentScreen, {
          save,
          t,
          toast: showToast,
          askConfirm,
          onAddCustom: addCustom,
          onDeleteCustom: deleteCustom,
          onChangePin: () => setPinFlow({ intent: 'change' }),
          onChangeDeadline: changeDeadline,
          onTaskTitleChange: changeTaskTitle,
          onTaskTimeChange: changeTaskTime,
          onAddTask: addTask,
          onRemoveTask: removeTask,
          onLock: lockParent,
        });
      } else {
        content = h(HomeScreen, {
          save,
          t,
          onNavigate: navigate,
          onNewCharacter: openNewCharacter,
        });
      }

      return h('div', { className: 'st-overlay' },
        h('div', { className: 'st-frame' },
          h('style', null, GAME_CSS),
          h(Header, {
            t,
            screen: showCreate ? '' : screen,
            unlocked,
            showNav: !showCreate,
            onNavigate: navigate,
            onClose: props.onClose,
          }),
          h('div', { className: 'st-body' }, content),
          reward
            ? h(RewardModal, {
                t,
                reward,
                equipped: save ? save.equipped : {},
                gender: save ? save.character.gender : 'girl',
                stage: save ? growthInfo(save.completedDates.length).index : 0,
                onEquip: equipItem,
                onClose: () => {
                  setReward(null);
                  setScreen('home');
                },
              })
            : null,
          confirm
            ? h(ConfirmModal, {
                t,
                data: confirm,
                onClose: () => setConfirm(null),
              })
            : null,
          pinFlow
            ? h(PinModal, {
                t,
                mode: pinFlow.intent === 'change' ? 'change' : 'gate',
                config: save ? save.pin : null,
                onClose: () => setPinFlow(null),
                onDone: handlePinDone,
              })
            : null,
          h(Toast, { toast })
        )
      );
    }

    function Overlay(props) {
      const [open, setOpen] = useState(openStore.get());
      useEffect(() => openStore.subscribe(() => setOpen(openStore.get())), []);
      if (!open) return null;
      return h(Game, { t: props.t, onClose: () => openStore.set(false) });
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        ctx.effect(() => {
          const disposeZh = ctx.locale.register(NS, 'zh', ZH);
          const disposeEn = ctx.locale.register(NS, 'en', EN);
          return () => {
            disposeZh();
            disposeEn();
          };
        });

        ctx.slots.inject('sidebar.footer.action', () => ctx.slots.register(
          {
            name: 'sidebar.footer.action',
            id: 'sprout-time.launcher',
            order: 9,
            locale: NS,
            label: () => '时光小芽',
          },
          Launcher
        ));

        ctx.slots.inject('shell.overlay', () => ctx.slots.register(
          {
            name: 'shell.overlay',
            id: 'sprout-time.game',
            order: 7,
            locale: NS,
            label: () => '时光小芽',
          },
          Overlay
        ));
      },
    };
  },
});
