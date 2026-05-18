const exprEl = document.getElementById('expr');
const resultEl = document.getElementById('result');

let cur = '0';
let prev = '';
let op = '';
let fresh = false;

function fmt(n) {
  let s = parseFloat(n.toPrecision(10)).toString();
  if (s.includes('e')) return s;
  let [i, d] = s.split('.');
  i = i.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return d ? i + '.' + d : i;
}

function render() {
  const val = parseFloat(cur);
  resultEl.textContent = isNaN(val) ? 'Error' : fmt(val);
  exprEl.textContent = prev && op ? prev + ' ' + op : '';
}

function calc(a, b, o) {
  a = parseFloat(a);
  b = parseFloat(b);

  switch (o) {
    case '+': return a + b;
    case '−': return a - b;
    case '×': return a * b;
    case '÷': return b === 0 ? NaN : a / b;
  }
}

document.getElementById('grid').addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  if (btn.dataset.num !== undefined) {
    const d = btn.dataset.num;

    if (fresh || cur === '0') {
      cur = d;
      fresh = false;
    } else {
      cur += d;
    }
  }

  else if (btn.dataset.op) {
    if (op && !fresh) {
      const r = calc(prev, cur, op);
      prev = String(r);
      cur = prev;
    } else {
      prev = cur;
    }
    op = btn.dataset.op;
    fresh = true;
  }

  else if (btn.dataset.action) {
    const a = btn.dataset.action;

    if (a === 'ac') {
      cur = '0'; prev = ''; op = ''; fresh = false;
    }

    else if (a === 'sign') {
      cur = String(-parseFloat(cur));
    }

    else if (a === 'pct') {
      cur = String(parseFloat(cur) / 100);
    }

    else if (a === 'dot') {
      if (fresh) { cur = '0'; fresh = false; }
      if (!cur.includes('.')) cur += '.';
    }

    else if (a === 'eq') {
      if (op && prev !== '') {
        const r = calc(prev, cur, op);
        cur = isNaN(r) ? 'Error' : String(r);
        prev = '';
        op = '';
        fresh = true;
      }
    }
  }

  render();
});

render();