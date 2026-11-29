const records = window.YICAI_TECH;
const articles = document.querySelector('#resource-articles');
const index = document.querySelector('#resource-index');
const search = document.querySelector('#resource-search');
const filters = document.querySelectorAll('[data-group]');
let group = '全部';

function render() {
  const query = search.value.trim().toLocaleLowerCase();
  const matches = records.filter(record =>
    (group === '全部' || record.group === group) &&
    JSON.stringify(record).toLocaleLowerCase().includes(query)
  );
  articles.replaceChildren();
  index.replaceChildren();
  document.querySelector('#resource-count').textContent = '共 ' + matches.length + ' 篇资料';
  for (const record of matches) {
    const article = document.createElement('article');
    article.className = 'resource-article';
    article.id = record.id;
    const heading = document.createElement('h2');
    heading.textContent = record.title;
    article.append(heading);
    window.renderTechnicalContent(article, record);
    articles.append(article);
    const anchor = document.createElement('a');
    anchor.href = '#' + record.id;
    anchor.textContent = record.title;
    index.append(anchor);
  }
  if (!matches.length) {
    const message = document.createElement('p');
    message.className = 'empty-results';
    message.textContent = '没有找到匹配资料，请尝试产品型号或其他工艺关键词。';
    articles.append(message);
  }
}

search.addEventListener('input', render);
for (const button of filters) {
  button.addEventListener('click', () => {
    group = button.dataset.group;
    filters.forEach(control => control.setAttribute('aria-pressed', String(control === button)));
    render();
  });
}
render();
if (location.hash) {
  const target = document.getElementById(location.hash.slice(1));
  if (target) requestAnimationFrame(() => target.scrollIntoView());
}
