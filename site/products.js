(() => {
  const industries = {
    auto: {
      title: '汽车及零部件',
      label: '汽车',
      image: 'industry-auto.webp',
      imageAlt: '汽车及零部件行业应用场景示意',
      intro: '围绕汽车车身和零部件涂装，提供硅烷成膜与阴极电泳前磷化处理产品。'
    },
    home: {
      title: '家电与五金',
      label: '家电五金',
      image: 'industry-home.webp',
      imageAlt: '家电行业应用场景示意',
      intro: '面向家电金属制品和五金工件，覆盖涂装前无磷转化、耐磨磷化及塑性加工磷化。'
    },
    aluminium: {
      title: '铝制品',
      label: '铝制品',
      image: 'industry-aluminium.webp',
      imageAlt: '铝制品行业应用场景示意',
      intro: '针对铝型材、铝单板、轮毂与压铸铝件，按工件形态与后续涂装要求选择钝化工艺。'
    },
    coils: {
      title: '卷钢与卷铝',
      label: '卷钢卷铝',
      image: 'industry-coils.webp',
      imageAlt: '卷材行业应用场景示意',
      intro: '服务于铝卷辊涂前处理及镀锌钢卷防腐，提供无铬钝化、耐指纹和三价铬钝化产品。'
    },
    electrocoat: {
      title: '电泳涂装前处理',
      label: '电泳涂装前处理',
      image: 'industry-ecoat.webp',
      imageAlt: '电泳涂装前处理应用场景示意',
      intro: '面向钢铁、镀锌件与铝材，提供阴极电泳前的三元系磷化、二元系磷化和无磷转化工艺，并配套脱脂、表调与封闭产品。'
    }
  };

  const categories = industries;
  const ln279 = { industry: 'home', name: '无磷转化处理剂', model: 'LN-279', description: '适用于钢铁、锌和铝表面，可采用喷淋或浸泡工艺。处理后可进行粉体涂装或阴极电泳，也适用于家电金属制品涂装前的喷淋陶化处理。' };

  // Source: 公司简介 pp. 12–15 and 通用工业产品介绍 pp. 5, 7, 9, 11.
  const products = [
    { industry: 'auto', name: '硅烷处理剂', model: '硅烷成膜', description: '用于汽车及其零部件涂装前处理。采用锆盐与复合硅烷聚合物等新材料的组合，使其在金属表面形成一层具有三维网状结构的纳米级功能性有机/无机复合膜。硅烷是一项节能、环保、节约成本的优良技术。' },
    ln279,
    { industry: 'aluminium', name: '铝材无铬钝化剂', model: 'CT-753', description: '有机聚合物型铝无铬钝化剂，适用于铝型材。用于铝型材和铝单板涂装前的无铬钝化，配套工艺包含脱脂、铝表调及纯水洗等前置工序。' },
    { industry: 'coils', name: '铝卷无铬钝化剂', model: '辊涂前处理', description: '适用于铝卷辊涂涂装前的表面处理，面向连续卷材生产线。' },
    { industry: 'auto', name: '无镍二元系磷化液', model: '电泳前处理', description: '用于汽车及其零部件磷化处理，特别适合阴极电泳前的处理。与涂料相配合，中性盐雾测试达到 1000 小时以上。' },
    { industry: 'home', name: '锰系磷化液', model: 'PF-561', description: '适用于滑动与耐磨耗处理。通用工业产品资料列有配套的浸渍工艺，涵盖脱脂、表调和磷化。' },
    { industry: 'home', name: '塑性加工磷化液', model: 'PB-508AM', description: '用于拉拔、冷挤压等塑性加工前的表面处理。工艺资料列有磷化后的水洗与润滑步骤。' },
    { industry: 'aluminium', name: '铝轮毂无铬钝化剂', model: 'CT-773', description: '无机锆钛型铝无铬钝化剂，适用于铝轮毂涂装前处理，采用喷淋工艺，配合脱脂、铝表调及水洗步骤。' },
    { industry: 'aluminium', name: '压铸铝裸膜钝化剂', model: 'AM-781', description: '用于压铸铝件裸膜钝化。通用工业产品资料列有浸渍工艺，以及压铸铝裸膜的中性盐雾评价项目。' },
    { industry: 'coils', name: '无铬耐指纹剂', model: '镀锌钢卷', description: '用于镀锌钢卷的耐指纹与防腐处理，面向卷钢表面防护。' },
    { industry: 'coils', name: '三价铬钝化剂', model: '卷钢钝化', description: '适用于镀锌钢卷的表面防腐处理。' }
  ];
  products.push(
    { industry: 'home', name: '脱脂磷化二合一', model: 'PF-259', description: '采用喷淋方式完成脱脂磷化处理，配套工位与水洗参数见下表。' },
    { industry: 'home', name: '脱脂硅烷二合一', model: 'LN-269A', description: '与 FC-163 配套，用于喷淋脱脂硅烷工艺。' },
    { industry: 'home', name: '钢桶涂装前无磷转化', model: 'LN-239A / LN-239B', description: '适用于钢桶制品涂装前喷淋处理，配套脱脂、水洗与封闭工序。' },
    { industry: 'home', name: '涂装磷化液', model: '常规型磷化', description: '用于涂装底层的常规型前处理，配套表面调整剂及锌系、铁系皮膜处理产品详见技术资料。' },
    { industry: 'aluminium', name: '三价铬钝化剂', model: '压铸铝防腐', description: '用于压铸铝件表面防腐处理。' },
    { industry: 'coils', name: '六价铬钝化剂', model: '彩涂线 / 镀锌线', description: '公司产品资料列有用于彩涂线、镀锌线的六价铬钝化工艺。' }
  );

  // 电泳涂装产品介绍，第 3、5–8 页。LN-279 与通用工业目录共用一条记录。
  const electrocoatProducts = [
    { industry: 'electrocoat', name: '三元系磷化皮膜工艺', model: 'PB-255', description: '用于钢、镀锌钢及镀锌合金的阴极电泳前处理。形成均匀细密的磷酸盐微晶层，为后续涂装提供结合力。' },
    { industry: 'electrocoat', name: '二元系磷化皮膜工艺', model: 'PB-256', description: '用于钢、镀锌钢及镀锌合金的阴极电泳前处理。通过磷化成膜改善工件耐蚀性与后续涂装附着力。' },
    ln279,
    { industry: 'electrocoat', name: '无磷转化涂层工艺', model: 'LN-299', description: '用于钢铁、镀锌件和铝表面的阴极电泳前处理，在金属表面形成薄膜氧化锆转化涂层。' },
    { industry: 'electrocoat', name: '配套脱脂剂', model: 'FC-109 / FC-169 / FC-169B / FC-179 / FC-197B', description: '用于去除工件表面油污。FC-109、FC-179 为无磷脱脂粉，FC-169 为无磷液体脱脂剂，FC-169B 为多种金属共线使用的含磷脱脂剂，FC-197B 为无磷脱脂剂。' },
    { industry: 'electrocoat', name: '配套活性剂', model: 'FC-103 系列 / FC-153 / FC-163', description: '与脱脂剂配合使用。资料列有 FC-103 系列中脱剂、FC-153 活性剂及喷淋用 FC-163 活性剂。' },
    { industry: 'electrocoat', name: '表面调整剂', model: 'PL-303B', description: '用于磷化前的表面调整，帮助形成致密的磷化膜。' },
    { industry: 'electrocoat', name: '水性临时封闭剂', model: 'FT-848 / FT-858', description: '用于工序间临时防锈。' }
  ];
  const allProducts = [...products, ...electrocoatProducts.filter(product => product.industry === 'electrocoat')];

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function button(className, text) {
    const control = element('button', className, text);
    control.type = 'button';
    return control;
  }

  function productRow(product, category = product.industry) {
    const item = element('details', 'product-row');
    const summary = element('summary', 'product-summary');
    const toggle = element('span', 'product-toggle', '+');
    toggle.setAttribute('aria-hidden', 'true');
    summary.append(
      element('span', 'product-category', categories[category].label),
      element('span', 'product-name', product.name),
      element('span', 'product-model', product.model),
      toggle
    );
    const detail = element('div', 'product-detail');
    detail.append(element('p', '', product.description));
    const related = window.YICAI_TECH.filter(record => record.models.includes(product.model));
    if (!related.length && product.industry === 'electrocoat') {
      related.push(window.YICAI_TECH.find(record => record.id === 'electrocoat-3'));
    }
    if (product.model === '常规型磷化') {
      related.push(window.YICAI_TECH.find(record => record.id === 'general-10'));
    }
    if (related.length) {
      const group = category === 'electrocoat' ? '电泳涂装' : '通用工业';
      const primary = related.find(record => record.group === group) || related[0];
      window.renderTechnicalContent(detail, primary, product.model);
      const link = element('a', 'technical-link', '查看完整工艺与技术数据');
      link.href = './technical.html#' + primary.id;
      detail.append(link);
    } else {
      const link = element('a', 'technical-link', '查阅配套产品与性能资料');
      link.href = './technical.html';
      detail.append(link);
    }
    item.append(summary, detail);
    return item;
  }

  function init() {
    const filters = document.getElementById('product-filters');
    const list = document.getElementById('product-list');
    const electrocoatIntro = document.getElementById('electrocoat-intro');
    const dialog = document.getElementById('industry-dialog');
    const content = document.getElementById('dialog-content');
    const controls = new Map();

    function showIndustry(key) {
      for (const [filterKey, control] of controls) {
        control.setAttribute('aria-pressed', String(key === filterKey));
      }

      electrocoatIntro.hidden = key !== 'electrocoat';
      const matches = key === 'all' ? allProducts
        : key === 'electrocoat' ? electrocoatProducts
        : products.filter(item => item.industry === key);
      list.replaceChildren(...matches.map(product => productRow(product, key === 'all' ? product.industry : key)));
    }

    for (const [key, name] of [['all', '全部'], ...Object.entries(categories).map(([key, info]) => [key, info.label])]) {
      const control = button('filter-button', name);
      control.setAttribute('aria-controls', list.id);
      control.addEventListener('click', () => showIndustry(key));
      controls.set(key, control);
      filters.append(control);
    }
    showIndustry(location.hash === '#electrocoat' ? 'electrocoat' : 'all');
    window.addEventListener('hashchange', () => {
      if (location.hash === '#electrocoat' && electrocoatIntro.hidden) showIndustry('electrocoat');
    });
    document.querySelector('.hero-cta').addEventListener('click', event => {
      if (event.currentTarget.hash !== '#electrocoat') return;
      showIndustry('electrocoat');
      controls.get('electrocoat').focus({ preventScroll: true });
    });

    function openIndustry(key) {
      const industry = industries[key];
      if (!industry) return;
      const photo = element('img', 'dialog-image');
      photo.src = './assets/' + industry.image;
      photo.alt = industry.imageAlt;
      const body = element('div', 'dialog-body');
      const heading = element('h2', '', industry.title);
      heading.id = 'dialog-title';
      const catalog = element('ul', 'dialog-products');
      const relatedProducts = key === 'electrocoat' ? electrocoatProducts : products.filter(item => item.industry === key);
      for (const product of relatedProducts) {
        const entry = element('li');
        const label = element('summary', '', product.name + ' · ' + product.model);
        const info = element('details');
        info.append(label, element('p', '', product.description));
        const related = window.YICAI_TECH.find(record => record.models.includes(product.model));
        const link = element('a', 'technical-link', '查看详细参数与工艺表');
        link.href = './technical.html' + (related ? '#' + related.id : '');
        info.append(link);
        entry.append(info);
        catalog.append(entry);
      }
      const browse = button('dialog-catalog', '查看适用产品');
      browse.addEventListener('click', () => {
        dialog.close();
        showIndustry(key);
        controls.get(key).focus({ preventScroll: true });
        (filters.closest('section') || filters).scrollIntoView();
      });
      body.append(heading, element('p', 'dialog-intro', industry.intro), catalog, browse);
      content.replaceChildren(photo, body);
      dialog.showModal();
      dialog.scrollTop = 0;
    }

    for (const card of document.querySelectorAll('[data-industry]')) {
      card.addEventListener('click', () => openIndustry(card.dataset.industry));
    }
    dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
        dialog.close();
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
