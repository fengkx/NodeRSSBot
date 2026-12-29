export function decodeUrl(url: string): string {
    let decoded = url;
    for (;;) {
        let next: string;
        try {
            next = decodeURIComponent(decoded);
        } catch {
            // Malformed percent-encoding (e.g. a literal '%' in the query):
            // keep the last successfully decoded form instead of throwing.
            return decoded;
        }
        if (next === decoded) {
            return decoded;
        }
        decoded = next;
    }
}

//https://github.com/miniflux/v2/pull/541
export function encodeUrl(url: string): string {
    const [first, ...rest] = url.split('?');
    const u = new URL(first);
    if (rest.length > 0) {
        const queryStr = rest.join('?');
        const query = new URLSearchParams(queryStr);
        query.sort();
        const search =
            '?' +
            [...query.entries()]
                .map(([k, v]) => {
                    k = encodeURIComponent(k);
                    v = encodeURIComponent(v);
                    if (v.length === 0) {
                        return k;
                    }
                    return `${k}=${v}`;
                })
                .join('&');
        u.search = search;
    }
    if (u.pathname === '/') {
        u.pathname = '';
    }
    u.hash = ''; // strip URL fragments
    return u.toString();
}
