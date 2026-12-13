const input = document.querySelector('#input');
const preview = document.querySelector('#preview');
const fullPreview = document.querySelector('#full-preview');
const empty = document.querySelector('#empty');
const fullscreen = document.querySelector('#fullscreen');
const example = `<div style="font-family: -apple-system, sans-serif; padding: 24px; color: #29385e; line-height: 1.8;">
  <h2>你好，世界 👋</h2>
  <p>这是一段 HTML 内容。标签会变成你能直接看到的文字、图片或视频。</p>
  <p style="color: #7287dc;">现在，把它换成你想查看的内容吧。</p>
</div>`;
function unwrap(text) {
  const match = text.trim().match(/^```(?:html)?[ \t]*\r?\n([\s\S]*?)\r?\n```\s*$/i);
  return match ? match[1] : text;
}
function preparePreview(text) {
  const doc = new DOMParser().parseFromString(unwrap(text), 'text/html');
  const viewport = doc.createElement('meta');
  viewport.name = 'viewport';
  viewport.content = 'width=device-width, initial-scale=1';
  doc.head.prepend(viewport);
  const style = doc.createElement('style');
  style.textContent = `video, img { max-width: 100% !important; max-height: calc(100vh - 16px) !important; object-fit: contain; }`;
  doc.head.append(style);
  return '<!doctype html>\n' + doc.documentElement.outerHTML;
}
function render() {
  const value = input.value;
  const hasContent = Boolean(value.trim());
  empty.hidden = hasContent;
  // The empty state uses flex, so set its display explicitly when populated.
  empty.style.display = hasContent ? 'none' : '';
  const html = preparePreview(value);
  preview.srcdoc = html;
  if (!fullscreen.hidden) fullPreview.srcdoc = html;
}
input.addEventListener('input', render);
document.querySelector('#clear').addEventListener('click', () => { input.value = ''; render(); input.focus(); });
document.querySelector('#example').addEventListener('click', () => { input.value = example; render(); });
document.querySelector('#expand').addEventListener('click', () => { fullscreen.hidden = false; fullPreview.srcdoc = preparePreview(input.value); document.querySelector('#close').focus(); });
document.querySelector('#close').addEventListener('click', () => { fullscreen.hidden = true; fullPreview.srcdoc = ''; document.querySelector('#expand').focus(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !fullscreen.hidden) document.querySelector('#close').click(); });
render();
