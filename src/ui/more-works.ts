import type { T } from '../i18n'

/**
 * "More from the author" line: plain server-rendered links to the sibling
 * sites, so a crawler that never runs JavaScript can follow them. Shared by
 * the landing page and the public guides.
 */
export function moreWorks(t: T): string {
  return `<p class="more">${t('更多作品：<a href="https://workout.defiabell.com/">一练</a>（四练上下肢训练计划） · <a href="https://tingyu.defiabell.com/">听雨</a>（雨滴弹出一支曲子） · <a href="https://campfire.defiabell.com/">一堆火</a>（所有人共用的篝火）')}</p>`
}
