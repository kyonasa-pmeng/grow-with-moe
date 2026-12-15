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
