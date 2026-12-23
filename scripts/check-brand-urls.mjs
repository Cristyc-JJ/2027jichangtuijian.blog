const urls = [
  { slug: 'edgenova', name: '边缘节点 (线路1)', url: 'https://vip02.edgenovaaff.cc/#/register?code=WWiIvxL9', expectedCode: 'WWiIvxL9' },
  { slug: 'edgenova-2', name: '边缘节点 (线路2)', url: 'https://vip03.edgenovaaff.cc/#/register?code=WWiIvxL9', expectedCode: 'WWiIvxL9' },
  { slug: 'edgenova-3', name: '边缘节点 (线路3)', url: 'https://vip01.edgenovaaff.cc/#/register?code=WWiIvxL9', expectedCode: 'WWiIvxL9' },
  { slug: 'jilianyun', name: '极连云', url: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5', expectedCode: 'Uc4Y2yl5' },
  { slug: 'lightyear', name: '光年梯', url: 'https://gnt001.gntvipaff.cc/#/?code==5bgItxnH', expectedCode: '5bgItxnH' },
  { slug: 'speedworld', name: '速界', url: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY', expectedCode: 'HOJbbjuY' },
  { slug: 'kuaili', name: '快狸', url: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU', expectedCode: '531W9eSU' },
  { slug: 'kosing', name: '可信云', url: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx', expectedCode: 'R2ekQaIx' },
  { slug: 'yunjiexian', name: '云界线', url: 'https\\:/youxia01.yunjiexianaff.com/#/?code=XSJTV7XT', expectedCode: 'XSJTV7XT', malformed: true },
  { slug: 'dalaoyun', name: '大佬云', url: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf', expectedCode: 'LqIwc3Nf' },
  { slug: 'huanqiuti', name: '环球梯', url: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF', expectedCode: '1T3PsUTF' },
  { slug: 'shandianshu', name: '闪电鼠', url: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9', expectedCode: 'EfJpujr9' },
  { slug: 'liulianyun', name: '榴莲云', url: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v', expectedCode: 'cFwn3C3v' },
  { slug: 'shenxing', name: '神行加速', url: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO', expectedCode: '5L345JjO' },
];

async function checkAll() {
  const results = [];
  for (const item of urls) {
    if (item.malformed) {
      results.push({
        ...item,
        status: 'MALFORMED_PAUSED',
        finalUrl: 'N/A (CTA已暂停，等待正确地址)',
        codePreserved: false,
        note: '原始资料存在反斜杠与单斜杠异常格式，按指令不得猜测修复，已暂停CTA',
      });
      continue;
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    try {
      const res = await fetch(item.url, {
        method: 'GET',
        redirect: 'follow',
        signal: ctrl.signal,
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
      });
      clearTimeout(timer);
      const html = await res.text();
      const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/i);
      const pageTitle = titleMatch ? titleMatch[1].trim().slice(0, 60) : '(SPA/空标题)';
      results.push({
        ...item,
        status: res.status,
        finalUrl: res.url,
        redirected: res.redirected,
        codePreserved: item.url.includes(`code=${item.expectedCode}`),
        pageTitle,
        note: res.ok ? '正常响应（Hash 路由 code 参数由前端保留）' : `HTTP ${res.status}`,
      });
    } catch (err) {
      clearTimeout(timer);
      results.push({
        ...item,
        status: 'ERROR',
        finalUrl: item.url,
        codePreserved: item.url.includes(`code=${item.expectedCode}`),
        note: err?.name === 'AbortError' ? '请求超时(12s)' : String(err?.message || err),
      });
    }
  }
  console.log(JSON.stringify(results, null, 2));
}

checkAll();
