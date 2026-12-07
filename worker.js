// Cloudflare Workers CORS 代理範例
// 部署後於網頁「資料連線設定」填入：https://你的名稱.workers.dev/?url={url}
export default {
  async fetch(request) {
    const u = new URL(request.url);
    const target = u.searchParams.get('url');
    if (!target) {
      return new Response('Missing url parameter', { status: 400 });
    }
    const allowed = [
      'https://www.twse.com.tw/',
      'https://openapi.twse.com.tw/',
      'https://www.tpex.org.tw/',
      'https://api.finmindtrade.com/',
      'https://query1.finance.yahoo.com/',
      'https://query2.finance.yahoo.com/'
    ];
    if (!allowed.some(prefix => target.startsWith(prefix))) {
      return new Response('Target host not allowed', { status: 403 });
    }
    const res = await fetch(target, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; WinnerTurningProxy/1.0)',
        'Accept': 'application/json,text/plain,*/*'
      }
    });
    const headers = new Headers(res.headers);
    headers.set('Access-Control-Allow-Origin', '*');
    headers.set('Cache-Control', 'no-store');
    return new Response(res.body, { status: res.status, headers });
  }
};
