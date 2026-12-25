// Use a module-relative base so GitHub Pages project paths work unchanged.
export function normalize(text) {
  return text.normalize("NFKC").replace(/\s/gu, "").replace(/[ァ-ヶ]/gu,
    c => String.fromCodePoint(c.codePointAt(0) - 96))
}

// Python sorts by Unicode scalar value, not UTF-16 code unit.
function compare(a,b) {
  const other = b[Symbol.iterator]()
  for (const x of a) {
    const y = other.next().value
    if (y === undefined) return 1
    if (x !== y) return x.codePointAt(0) - y.codePointAt(0)
  }
  return other.next().done ? 0 : -1
}

export async function loadFile(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(url + " HTTP " + response.status)
  const bytes = new Uint8Array(await response.arrayBuffer())
  // A server with Content-Encoding: gzip may have decoded the bytes already.
  if (bytes[0] === 31 && bytes[1] === 139) {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))
    return new Response(stream).json()
  }
  return JSON.parse(new TextDecoder().decode(bytes))
}

export async function openDictionary(base = new URL("./data/",import.meta.url), load = loadFile) {
  const m = await load(new URL("manifest.json",base))
  if (m.schema !== 1) throw new Error("Unsupported dictionary format")
  const cache = new Map()
  function page(name) {
    if (!cache.has(name)) {
      if (cache.size >= 32) cache.delete(cache.keys().next().value)
      const request = load(new URL(m.version + "/" + name + ".gz",base))
      cache.set(name,request)
      request.catch(() => { if (cache.get(name) === request) cache.delete(name) })
    }
    return cache.get(name)
  }
  function locate(q) {
    let lo = 0, hi = m.starts.length
    while (lo < hi) {
      const mid = (lo+hi) >>> 1
      if (compare(m.starts[mid],q) <= 0) lo = mid+1
      else hi = mid
    }
    return Math.max(0,lo-1)
  }
  async function suggest(text,limit=10) {
    const q = normalize(text), results = []
    if (!q || limit <= 0) return results
    for (let p=locate(q);p<m.starts.length;p++) {
      for (const [key,hits] of await page("i"+p)) {
        if (compare(key,q)<0) continue
        if (!key.startsWith(q)) return results
        results.push({key,count:hits.length})
        if (results.length>=limit) return results
      }
    }
    return results
  }
  async function search(text,{limit=12,offset=0,sources}={}) {
    const q = normalize(text)
    if (!q) return {total:0,results:[]}
    const row = (await page("i"+locate(q))).find(([k]) => k===q)
    let hits = row?.[1] ?? []
    if (sources) {
      let start = 0
      const ranges = Object.entries(m.counts).map(([src,count]) => [src,start,start+=count])
      hits = hits.filter(([,id]) => ranges.some(([s,a,b]) => sources.includes(s) && id>=a && id<b))
    }
    const results = await Promise.all(hits.slice(offset,offset+limit).map(async ([,id,...senses]) => {
      const rows = await page("r"+Math.floor(id/m.block))
      return {entry:rows[id%m.block],senses}
    }))
    return {total:hits.length,results}
  }
  return {search,suggest,manifest:m}
}
