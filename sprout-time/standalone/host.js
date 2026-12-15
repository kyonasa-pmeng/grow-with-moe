/* Minimal host for the Sprout Time client module.
   It provides the two extension points the game uses (slots + locale) and
   renders the registered launcher and overlay with real React. */
(function () {
  var pendingFactory = null;

  window.__ModuleLoader__ = {
    load: function (definition) {
      if (definition && typeof definition.factory === 'function') {
        pendingFactory = definition.factory;
      }
    },
  };

  function boot(message) {
    var root = document.getElementById('root');
    if (!root) return;
    root.innerHTML = '';
    var box = document.createElement('div');
    box.className = 'st-host-boot';
    box.textContent = message;
    root.appendChild(box);
  }

  window.SproutTimeHost = {
    start: function () {
      if (!pendingFactory) {
        boot('游戏脚本没有加载成功，请刷新页面重试。');
        return;
      }
      if (!window.React || !window.ReactDOM) {
        boot('React 没有加载成功，请刷新页面重试。');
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
        boot('游戏初始化失败，请刷新页面重试。');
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

      var Launcher = components['sidebar.footer.action::sprout-time.launcher'];
      var Overlay = components['shell.overlay::sprout-time.game'];
      if (!Launcher || !Overlay) {
        boot('游戏组件注册失败，请刷新页面重试。');
        return;
      }

      var dictionary = dictionaries.zh || dictionaries.en || {};
      function t(key) {
        if (key === 'app.launcher') return '开始游戏';
        return dictionary[key] || key;
      }

      function feature(index, title, body) {
        return React.createElement(
          'div',
          { className: 'st-host-feature' },
          React.createElement('b', null, React.createElement('i', null, index), title),
          React.createElement('span', null, body)
        );
      }

      function openParent() {
        var launcher = document.querySelector('.st-host-cta .st-launch');
        if (!launcher) return;
        launcher.click();
        var attempts = 0;
        function findAndClick() {
          var navs = document.querySelectorAll('.st-nav-btn');
          for (var i = 0; i < navs.length; i += 1) {
            if ((navs[i].textContent || '').indexOf('家长专区') >= 0) {
              navs[i].click();
              return;
            }
          }
          attempts += 1;
          if (attempts < 40) window.setTimeout(findAndClick, 100);
        }
        window.setTimeout(findAndClick, 100);
      }

      function App() {
        return React.createElement(
          'div',
          { className: 'st-host' },
          React.createElement(
            'header',
            { className: 'st-host-top' },
            React.createElement('img', { src: 'icon.svg', alt: '', width: 38, height: 38 }),
            React.createElement(
              'div',
              { className: 'st-host-brand' },
              React.createElement('strong', null, '时光小芽'),
              React.createElement('span', null, 'SPROUT TIME')
            ),
            React.createElement('span', { className: 'st-host-badge' }, '本地运行 · 无需登录')
          ),
          React.createElement(
            'main',
            { className: 'st-host-main' },
            React.createElement(
              'section',
              { className: 'st-host-card' },
              React.createElement(
                'div',
                { className: 'st-host-copy' },
                React.createElement('span', { className: 'st-host-kicker' }, 'TIME SPROUT · 时间管理养成'),
                React.createElement('h1', { className: 'st-host-title' }, '时光', React.createElement('em', null, '小芽')),
                React.createElement('p', { className: 'st-host-tagline' }, '把每天的小事，养成一个会发光的角色。'),
                React.createElement(
                  'p',
                  { className: 'st-host-desc' },
                  '规划每天的 To-do，在计划结束前完成，就能为小芽赢取装扮。10 个部位、5 个主题、50 件装扮；集齐一套拿奖牌和 ¥5 零花钱券，连续 30 天还有金色 ¥10 兑换券。'
                ),
                React.createElement(
                  'div',
                  { className: 'st-host-chips' },
                  React.createElement('span', null, React.createElement('b', null, '10'), ' 个装扮部位'),
                  React.createElement('span', null, React.createElement('b', null, '5'), ' 个主题 · 50 件'),
                  React.createElement('span', null, React.createElement('b', null, '30'), ' 天金色兑换券'),
                  React.createElement('span', null, '家长密码守护')
                ),
                React.createElement(
                  'div',
                  { className: 'st-host-cta' },
                  React.createElement(Launcher, { wide: true, t: t }),
                  React.createElement('button', {
                    type: 'button',
                    className: 'st-host-parent',
                    title: '需要家长密码',
                    onClick: openParent,
                  }, React.createElement('span', null, '家长专区')),
                  React.createElement('span', { className: 'st-host-hint' }, '首次进入会创建角色 · 进度只存在本机')
                )
              ),
              React.createElement(
                'aside',
                { className: 'st-host-art' },
                React.createElement('img', { className: 'st-host-mascot', src: 'icon.svg', alt: '' })
              )
            ),
            React.createElement(
              'div',
              { className: 'st-host-features' },
              feature('01', '安排今天的日常', '给每件事设定开始与结束时间，在计划结束前完成；超过结束时间会记为超时。'),
              feature('02', '完成任务，收集装扮', '每天全部准时完成，获得 1 件新装扮；可选择优先套装，50% 来自它。'),
              feature('03', '奖牌与兑换券', '集齐同一主题 10 件 → 奖牌 + ¥5 零花钱券；连续 30 天 → 金色 ¥10 券。')
            )
          ),
          React.createElement(
            'footer',
            { className: 'st-host-foot' },
            React.createElement('span', null, '时光小芽 · 一个陪孩子练习时间管理的小游戏'),
            React.createElement('span', null, 'React 18 · 进度保存在本机浏览器 · 无服务器数据')
          ),
          React.createElement(Overlay, { t: t })
        );
      }

      try {
        ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
      } catch (error) {
        console.error(error);
        boot('页面渲染失败，请刷新页面重试。');
      }
    },
  };
})();
