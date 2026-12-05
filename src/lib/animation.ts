let gsapPromise: Promise<{ gsap: typeof import('gsap').gsap; ScrollTrigger: typeof import('gsap/ScrollTrigger').ScrollTrigger }> | null = null

export function loadGsap() {
  if (!gsapPromise) {
    gsapPromise = Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([core, plugin]) => {
      const gsap = core.gsap || core.default
      gsap.registerPlugin(plugin.ScrollTrigger)
      return { gsap, ScrollTrigger: plugin.ScrollTrigger }
    })
  }
  return gsapPromise
}
