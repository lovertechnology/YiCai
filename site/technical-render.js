window.renderTechnicalContent = function (target, record, model) {
  function node(tag, text, className) {
    const item = document.createElement(tag);
    if (text) item.textContent = text;
    if (className) item.className = className;
    return item;
  }
  if (record.intro && !model) target.append(node('p', record.intro));
  if (record.flow) {
    target.append(node('h3', '工艺流程'));
    const flow = node('ol', '', 'process-flow');
    record.flow.forEach(step => flow.append(node('li', step)));
    target.append(flow);
  }
  const tables = record.tables.filter(data => !model || !data.models || data.models.includes(model));
  for (const data of tables) {
    if (data.title.startsWith('1000') && record.preparation) {
      target.append(node('p', record.preparation, 'preparation-note'));
    }
    const scroll = node('div', '', 'table-scroll');
    scroll.tabIndex = 0;
    scroll.setAttribute('role', 'region');
    scroll.setAttribute('aria-label', data.title + '，可横向滚动');
    const table = node('table', '', 'technical-table');
    if (data.headers.length > 2) table.classList.add('wide-table');
    if (data.process) table.classList.add('process-table');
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
    for (const [rowIndex, row] of data.rows.entries()) {
      const tr = node('tr');
      row.forEach((value, index) => {
        const cell = node(index === 0 ? 'th' : 'td');
        if (index === 0) cell.scope = 'row';
        cell.dataset.label = data.headers[index];
        if (data.process && index === 0) {
          cell.append(node('span', String(rowIndex + 1).padStart(2, '0'), 'process-step'));
        }
        const content = node('div', '', 'cell-content');
        const lines = Array.isArray(value) ? value : [value];
        for (const line of lines) content.append(node('span', line, 'cell-line'));
        cell.append(content);
        if (lines.some(line => line.includes('待确认'))) cell.classList.add('needs-confirmation');
        tr.append(cell);
      });
      body.append(tr);
    }
    table.append(head, body);
    scroll.append(table);
    target.append(scroll);
  }
  if (record.note) {
    const note = node('aside', '', 'data-note');
    note.append(node('strong', '数据说明'), node('p', record.note));
    target.append(note);
  }
  const source = node('p', '资料依据《' + record.source + '》第 ' + record.page + ' 页', 'source-note');
  target.append(source);
};
