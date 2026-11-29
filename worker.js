import openNextWorker from "./.open-next/worker.js"

const LOCALE_PATH = /^\/(?:en|zh)(?:\/|$)/
const API_PATH = /^\/api(?:\/|$)/
const STATIC_PATH = /^\/_next\//
const FILE_PATH = /(?:^|\/)[^/]+\.[^/]+$/

export default {
  async fetch(request, env, ctx) {
    const response = await openNextWorker.fetch(request, env, ctx)
    const pathname = new URL(request.url).pathname
    const hasLocalePrefix = LOCALE_PATH.test(pathname)
    const isStaticAsset = STATIC_PATH.test(pathname) || FILE_PATH.test(pathname)

    // API 和依赖语言协商的无前缀页面不进入共享缓存。
    if (API_PATH.test(pathname) || (!hasLocalePrefix && !isStaticAsset)) {
      const headers = new Headers(response.headers)
      headers.set("Cache-Control", "private, no-store")
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      })
    }

    return response
  },
}
