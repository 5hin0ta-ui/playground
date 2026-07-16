/**
 * theme-toggle.js
 * ダーク/ライトモード切替
 * - localStorage で永続化
 * - prefers-color-scheme でシステム設定を初期値に
 * - カスタムイベント 'themechange' を dispatch し、Three.js 側と連携
 */
;(function () {
  var STORAGE_KEY = 'theme';
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;

  var iconLight = btn.querySelector('.js-icon-light');
  var iconDark  = btn.querySelector('.js-icon-dark');
  var label     = btn.querySelector('.js-theme-label');

  /** 現在のテーマを返す */
  function current() {
    return root.getAttribute('data-theme') || 'dark';
  }

  /** UIを同期 */
  function syncUI(theme) {
    var isDark = theme === 'dark';
    if (iconLight) iconLight.style.display = isDark ? 'none' : 'block';
    if (iconDark)  iconDark.style.display  = isDark ? 'block' : 'none';
    if (label) label.textContent = isDark ? 'Light' : 'Dark';
    btn.setAttribute('aria-label', isDark ? 'ライトモードに切り替え' : 'ダークモードに切り替え');
  }

  /** テーマを適用 */
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    syncUI(theme);
    window.dispatchEvent(new CustomEvent('themechange', { detail: { theme: theme } }));
  }

  /** 初期テーマ決定（localStorage → システム設定 → dark） */
  function init() {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      apply(saved);
      return;
    }
    var preferLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    apply(preferLight ? 'light' : 'dark');
  }

  btn.addEventListener('click', function () {
    var next = current() === 'dark' ? 'light' : 'dark';
    localStorage.setItem(STORAGE_KEY, next);
    apply(next);
  });

  init();
})();
