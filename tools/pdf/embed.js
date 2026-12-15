/* PDF 工具箱：嵌入公司系統用
 *
 *   openPdfTools()     打開（第一次才會載入）
 *   closePdfTools()    收起來，裡面的檔案還在，再打開會接著用
 *   destroyPdfTools()  整個清掉。登出、換帳號時一定要呼叫，避免下一個人看到上一個人的檔案
 *
 * 畫面直接掛在 body 底下，不要移進系統會重畫的區塊，否則處理到一半的檔案會不見。
 */
(() => {
  const BUILD = '2026-12-15-04'; // 更新工具箱時改這個，使用者才會拿到新版
  const BASE = new URL('./', document.currentScript.src).href;
  let layer = null;
  let backTo = null;
  let oldOverflow = '';

  function build() {
    layer = document.createElement('div');
    layer.id = 'pdf-tools-layer';
    layer.setAttribute('role', 'dialog');
    layer.setAttribute('aria-label', 'PDF 工具箱');
    layer.style.cssText = 'position:fixed;inset:0;z-index:99990;background:#e3e3e2;display:none';
    const frame = document.createElement('iframe');
    frame.title = 'PDF 工具箱';
    frame.src = BASE + 'index.html?v=' + BUILD;
    frame.style.cssText = 'width:100%;height:100%;border:0;display:block';
    layer.append(frame);
    document.body.append(layer);
  }

  window.openPdfTools = () => {
    if (!layer) build();
    if (layer.style.display !== 'none') return;
    backTo = document.activeElement;
    oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    layer.style.display = 'block';
    layer.querySelector('iframe').focus();
  };

  window.closePdfTools = () => {
    if (!layer || layer.style.display === 'none') return;
    layer.style.display = 'none';
    document.body.style.overflow = oldOverflow;
    if (backTo && backTo.isConnected) backTo.focus();
  };

  window.destroyPdfTools = () => {
    if (!layer) return;
    window.closePdfTools();
    layer.remove();
    layer = null;
  };

  // 有沒有還沒下載的檔案（登出前想先提醒時可以用）
  window.pdfToolsHasUnsaved = () => {
    try { return !!layer && !!layer.querySelector('iframe').contentWindow.pdfToolsUnsaved?.(); } catch { return false; }
  };
})();
