window.renderTechnicalContent = function (target, record, includeOriginal = true) {
  function node(tag, text, className) {
    const item = document.createElement(tag);
    if (text) item.textContent = text;
    if (className) item.className = className;
    return item;
  }
  if (record.intro) target.append(node('p', record.intro));
  if (record.flow) {
    target.append(node('h3', '工艺流程'));
    const flow = node('ol', '', 'process-flow');
    record.flow.forEach(step => flow.append(node('li', step)));
    target.append(flow);
  }
  for (const data of record.tables) {
    const scroll = node('div', '', 'table-scroll');
    scroll.tabIndex = 0;
    scroll.setAttribute('role', 'region');
    scroll.setAttribute('aria-label', data.title + '，可横向滚动');
    const table = node('table', '', 'technical-table');
    if (data.headers.length > 2) table.classList.add('wide-table');
    table.append(node('caption', data.title));
    const head = node('thead');
    const header = node('tr');
    data.headers.forEach(label => {
      const cell = node('th', label);
      cell.scope = 'col';
      header.append(cell);
    });
    head.append(header);
    const body = node('tbody');
    for (const row of data.rows) {
      const tr = node('tr');
      row.forEach((value, index) => {
        const cell = node(index === 0 ? 'th' : 'td', value);
        if (index === 0) cell.scope = 'row';
        tr.append(cell);
      });
      body.append(tr);
    }
    table.append(head, body);
    scroll.append(table);
    target.append(scroll);
  }
  if (record.note) target.append(node('p', record.note, 'source-note'));
  const source = node('p', record.source + ' · 第 ' + record.page + ' 页', 'source-note');
  target.append(source);
  if (includeOriginal) {
    const details = node('details', '', 'source-page');
    details.append(node('summary', '查看本页完整原始图表'));
    const link = node('a', '', 'original-page-link');
    link.href = './assets/technical/' + record.id + '.webp';
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', record.title + '，打开高清原页');
    const image = node('img');
    image.src = link.href;
    image.alt = record.source + '第 ' + record.page + ' 页，' + record.title + '完整内容';
    image.loading = 'lazy';
    image.width = 2496;
    image.height = 1404;
    link.append(image);
    details.append(node('p', '点击图表可在新窗口中放大查看。'), link);
    target.append(details);
  }
};
