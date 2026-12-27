(() => {
  const data = window.portfolioData;
  const find = selector => document.querySelector(selector);
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  const paths = window.previewFiles || {};
  const pathFor = path => paths[path] || path;
  document.title = data.name + ' | Finance Portfolio';
  document.querySelectorAll('[data-text]').forEach(node => node.textContent = data[node.dataset.text]);
  find('.monogram').textContent = data.name.split(/\s+/).filter(Boolean).map(part => part[0]).filter((_,i,a) => i===0 || i===a.length-1).join('');
  document.querySelectorAll('[data-resume]').forEach(link => link.href = pathFor('documents/mason-conrad-resume.pdf'));
  const phone = (data.phone || '').trim();
  const digits = phone.replace(/\D/g, '');
  document.querySelectorAll('[data-phone]').forEach(link => {
    if (!digits) {
      link.hidden = true;
      return;
    }
    const number = !phone.startsWith('+') && digits.length === 10 ? '1' + digits : digits;
    if (link.hasAttribute('data-strip-number')) {
      const usNumber = /^1(\d{3})(\d{3})(\d{4})$/.exec(number);
      link.textContent = usNumber ? '+1.' + usNumber.slice(1).join('.') : phone;
    }
    link.href = 'tel:' + (phone.startsWith('+') || number.length === 11 ? '+' : '') + number;
    link.setAttribute('aria-label', 'Call ' + data.name + ' at ' + phone);
  });
  document.querySelectorAll('[data-email]').forEach(link => {
    link.hidden = !data.email;
    if (data.email) link.href = 'mailto:' + data.email;
  });
  find('.nav-contact [aria-hidden]').hidden = !digits || !data.email;
  if (/^https?:\/\//i.test(data.linkedin)) find('[data-linkedin]').href = data.linkedin;
  const max = Math.max(1, ...data.barValues);
  data.barNames.forEach((name, index) => {
    const value = data.barValues[index];
    const row = element('div', null, 'bar');
    const label = element('div', name, 'bar-label');
    label.append(element('strong', '$' + Number(value).toFixed(2)));
    const track = element('div', null, 'bar-track');
    const bar = element('i');
    bar.style.width = (value / max * 100) + '%';
    track.append(bar);
    row.append(label, track);
    find('#bars').append(row);
  });
  const modal = find('#case');
  function openCase(p) {
    const detail = find('#detail');
    const title = element('h2', p.title);
    title.id = 'dialog-title';
    function paragraph(key, className) {
      const text = element('p',p[key],className);
      text.dataset.projectField = key;
      return text;
    }
    title.dataset.projectField = 'title';
    detail.dataset.projectId = p.id;
    detail.replaceChildren(element('div', p.category, 'tag'), title, paragraph('credit','credit'), paragraph('question'));
    for (const [key,label] of [['method','Approach'],['workflow','AI workflow and human review'],['finding','Findings'],['start','Where to look']]) {
      if (p[key]) detail.append(element('h3', label), paragraph(key));
    }
    const files = element('div', null, 'case-files');
    p.files.forEach((file,i) => {
      const link = element('a', file.label + (file.download ? ' ↓' : ' ↗'), i ? 'report' : 'button');
      link.href = pathFor(file.path);
      if (file.download) link.download = file.downloadName || file.path.split('/').pop();
      files.append(link);
    });
    detail.append(files);
    modal.showModal();
  }
  find('.close').onclick = () => modal.close();
  modal.onclick = event => { if (event.target === modal && !event.target.closest('article')) {
    const r = modal.getBoundingClientRect();
    if(event.clientX<r.left || event.clientX>r.right || event.clientY<r.top || event.clientY>r.bottom) modal.close();
  }};
  find('#featured').onclick = () => openCase(data.projects.find(p => p.id === data.featureProject));
  function render(category) {
    const cards = find('#cards');
    cards.replaceChildren();
    const visible = data.projects.filter(p => category === 'All projects' || p.category === category);
    find('#count').textContent = visible.length + (visible.length === 1 ? ' project' : ' projects');
    visible.forEach(p => {
      const card = element('button', null, 'card');
      card.setAttribute('aria-label', 'Read case study: ' + p.title);
      const body = element('span');
      body.append(element('span', p.category + ' · ' + p.formats, 'tag'), element('span', p.title, 'title'), element('span', p.summary, 'summary'));
      const metric = element('span', null, 'metric-box');
      metric.append(element('span', p.metric, 'metric'), element('span', p.label, 'metric-label'));
      card.append(body, metric, element('span','↗','arrow'));
      card.dataset.projectId = p.id;
      for (const key of ['title','summary','metric','label']) {
        card.querySelector('.' + (key === 'label' ? 'metric-label' : key)).dataset.projectField = key;
      }
      card.onclick = () => openCase(p);
      cards.append(card);
    });
    for (const button of find('#filters').children) button.setAttribute('aria-pressed', String(button.textContent === category));
  }
  for (const category of ['All projects', ...new Set(data.projects.map(p => p.category))]) {
    const button = element('button', category);
    button.onclick = () => render(category);
    find('#filters').append(button);
  }
  render('All projects');
})();
