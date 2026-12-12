/* Minimal host adapter for the WordFall client module.
   It provides the two extension points that the game uses (slots + locale)
   and renders the real game components with real React and ReactDOM. */
(function () {
  var pendingFactory = null;

  window.__ModuleLoader__ = {
    load: function (definition) {
      if (definition && typeof definition.factory === 'function') {
        pendingFactory = definition.factory;
      }
    },
  };

  function fail(message) {
    var root = document.getElementById('root');
    if (!root) return;
    root.innerHTML = '';
    var box = document.createElement('div');
    box.className = 'wf-boot';
    box.textContent = message;
    root.appendChild(box);
  }

  window.WordFallHost = {
    start: function () {
      if (!pendingFactory) {
        fail('游戏脚本没有加载成功，请刷新页面重试。');
        return;
      }
      if (!window.React || !window.ReactDOM) {
        fail('React 没有加载成功，请刷新页面重试。');
        return;
      }

      var React = window.React;
      var ReactDOM = window.ReactDOM;

      var moduleExports;
      try {
        moduleExports = pendingFactory(function (name) {
          if (name === 'react') return React;
          throw new Error('Unsupported module: ' + name);
        });
      } catch (error) {
        console.error(error);
        fail('游戏初始化失败，请刷新页面重试。');
        return;
      }

      var dictionaries = {};
      var components = {};

      moduleExports.apply({
        effect: function (callback) {
          callback();
        },
        locale: {
          register: function (namespace, locale, dictionary) {
            dictionaries[locale] = dictionary;
            return function () {};
          },
        },
        slots: {
          inject: function (key, callback) {
            callback();
          },
          register: function (options, component) {
            components[options.name + '::' + options.id] = component;
            return function () {};
          },
        },
      });

      var Launcher = components['sidebar.footer.action::wordfall.launcher'];
      var Overlay = components['shell.overlay::wordfall.game'];
      if (!Launcher || !Overlay) {
        fail('游戏组件注册失败，请刷新页面重试。');
        return;
      }

      var dictionary = dictionaries.zh || dictionaries.en || {};
      function t(key) {
        if (key === 'app.launcher') return '进入游戏';
        return dictionary[key] || key;
      }

      function App() {
        return React.createElement(
          'div',
          { className: 'wf-host' },
          React.createElement(
            'header',
            { className: 'wf-host-top' },
            React.createElement('img', {
              className: 'wf-host-mark',
              src: 'icon.svg',
              alt: '',
              width: 34,
              height: 34,
            }),
            React.createElement(
              'div',
              { className: 'wf-host-name' },
              '单词雨',
              React.createElement('span', null, 'WordFall')
            ),
            React.createElement(
              'div',
              { className: 'wf-host-top-badge' },
              React.createElement('i', { className: 'wf-host-dot', 'aria-hidden': true }),
              '本地运行 · 无需登录'
            )
          ),
          React.createElement(
            'main',
            { className: 'wf-host-main' },
            React.createElement(
              'section',
              { className: 'wf-host-card' },
              React.createElement('span', { className: 'wf-host-kicker' }, 'WORD FALL · 打字练习'),
              React.createElement('h1', { className: 'wf-host-title' }, '单词', React.createElement('em', null, '雨')),
              React.createElement('p', { className: 'wf-host-tagline' }, '句子在坠落，单词是唯一的伞。'),
              React.createElement(
                'p',
                { className: 'wf-host-desc' },
                '从 A1 热身到 KET / PET / FCE 高频词。选「中文翻译」读完整中文句子并翻译高亮词；选「英文填空」补全英文句子。答对击落卡片，漏掉三张结束。'
              ),
              React.createElement(
                'div',
                { className: 'wf-host-chips' },
                React.createElement('span', { className: 'wf-host-chip' }, React.createElement('b', null, 'A1–B2'), ' KET / PET / FCE'),
                React.createElement('span', { className: 'wf-host-chip' }, React.createElement('b', null, '168'), ' 个高频词'),
                React.createElement('span', { className: 'wf-host-chip' }, '动态难度'),
                React.createElement('span', { className: 'wf-host-chip' }, '中 / 英 / 双语')
              ),
              React.createElement(
                'div',
                { className: 'wf-host-launch' },
                React.createElement(Launcher, { wide: true, t: t }),
                React.createElement(
                  'span',
                  { className: 'wf-host-shortcut' },
                  '输入即匹配 · Enter 也可提交 · Esc 暂停'
                )
              ),
              React.createElement(
                'div',
                { className: 'wf-host-steps' },
                React.createElement(
                  'div',
                  { className: 'wf-host-step' },
                  React.createElement('b', null, '01'),
                  React.createElement('strong', null, '读句子'),
                  React.createElement('span', null, '中文翻译模式显示完整句子，并高亮 KET/PET/FCE 目标词。')
                ),
                React.createElement(
                  'div',
                  { className: 'wf-host-step' },
                  React.createElement('b', null, '02'),
                  React.createElement('strong', null, '打单词'),
                  React.createElement('span', null, '输入英文单词，匹配到卡片立即消除；输错会抖动并提示。')
                ),
                React.createElement(
                  'div',
                  { className: 'wf-host-step' },
                  React.createElement('b', null, '03'),
                  React.createElement('strong', null, '连击得分'),
                  React.createElement('span', null, '越快击落分越高，连续答对还有加成。')
                )
              )
            )
          ),
          React.createElement(
            'footer',
            { className: 'wf-host-foot' },
            React.createElement('span', null, 'WordFall · 一个练单词的小游戏'),
            React.createElement('span', null, '成绩保存在本机浏览器 · 无服务器数据')
          ),
          React.createElement(Overlay, { t: t })
        );
      }

      try {
        ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
      } catch (error) {
        console.error(error);
        fail('页面渲染失败，请刷新页面重试。');
      }
    },
  };
})();
