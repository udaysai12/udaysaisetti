export function splitText(root, words = false) {
  if (!root) return [];
  if (root.dataset.splitReady === '1') {
    return [...root.querySelectorAll(words ? '.w' : '.c')];
  }
  const out = [];
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((w) => {
          if (!w) return;
          if (/^\s+$/.test(w)) {
            frag.append(' ');
            return;
          }
          const ws = document.createElement('span');
          ws.className = 'w';
          if (words) {
            ws.textContent = w;
            out.push(ws);
          } else {
            [...w].forEach((ch) => {
              const c = document.createElement('span');
              c.className = 'c';
              c.textContent = ch;
              ws.append(c);
              out.push(c);
            });
          }
          frag.append(ws);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && !n.classList.contains('k') && !n.classList.contains('w') && !n.classList.contains('c')) {
        walk(n);
      }
    });
  };
  walk(root);
  root.dataset.splitReady = '1';
  return out;
}

export function splitLetters(el) {
  if (!el) return [];
  const lines = [...el.querySelectorAll('.ln')];
  return lines.flatMap((ln) => {
    const existing = [...ln.querySelectorAll('.hc')];
    if (existing.length) return existing;
    const text = ln.textContent;
    ln.textContent = '';
    return [...text].map((ch) => {
      const span = document.createElement('span');
      span.className = 'hc';
      span.textContent = ch;
      ln.append(span);
      return span;
    });
  });
}
