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
