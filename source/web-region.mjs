const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function decode(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, code) => {
    if (code[0] !== '#') return entities[code] ?? entity;
    const value = /^#x/i.test(code) ? parseInt(code.slice(2), 16) : Number(code.slice(1));
    return value <= 0x10ffff ? String.fromCodePoint(value) : entity;
  });
}

// Read the cards rendered by Bilibili on the public channel landing page.
export function channelCards(html) {
  const cards = html.split('class="bili-video-card video-card"').slice(1);
  return cards.flatMap(card => {
    const bvid = /href="(?:https:)?\/\/www\.bilibili\.com\/video\/(BV[0-9A-Za-z]{10})(?=[/?#"])/.exec(card)?.[1];
    const image = /<img\s+src="([^"]+)"\s+alt="([^"]+)"/.exec(card);
    if (!bvid || !image) return [];
    const owner = /class="bili-video-card__text"><span title="([^"]*)"/.exec(card)?.[1] || '';
    const duration = /<span\s*>(\d{1,3}(?::\d\d){1,2})<\/span>/.exec(card)?.[1];
    return [{
      bvid,
      title: decode(image[2]),
      cover: decode(image[1]).split('@')[0],
      owner: decode(owner),
      duration: duration ? duration.split(':').reduce((total, part) => total * 60 + Number(part), 0) : 0,
    }];
  });
}

export function seasonCards(html) {
  // The long-form pages serialize module data as JSON before the bootstrap script.
  const state = /window\.__INITIAL_STATE__\s*=\s*(\{[\s\S]*?\});(?=\(function)/.exec(html);
  if (!state) throw new Error('未找到 B 站剧集频道数据');
  const { modules } = JSON.parse(state[1]);
  const items = [modules.banner, ...modules.ext].flatMap(module => module.items);
  const seen = new Set();
  return items.flatMap(item => {
    if (!item.title || !item.cover) return [];
    const season = /^(?:https:)?\/\/www\.bilibili\.com\/bangumi\/play\/((?:ep|ss)\d+)(?=[/?#]|$)/.exec(item.link)?.[1];
    const bvid = /^(?:https:)?\/\/www\.bilibili\.com\/video\/(BV[0-9A-Za-z]{10})(?=[/?#]|$)/.exec(item.link)?.[1];
    if (!season && !bvid) return [];
    const id = item.season_id ? `ss${item.season_id}` : season || bvid;
    if (!id || seen.has(id)) return [];
    seen.add(id);
    return [{
      ...(season ? { season } : { bvid }),
      title: item.title,
      cover: item.cover.split('@')[0],
      owner: item.sub_title || '',
      duration: 0,
    }];
  });
}
