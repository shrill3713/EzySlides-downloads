import {siteBase} from './site-config.js';
export function siteRelativePath(path) {
  return siteBase && (path === siteBase || path.startsWith(siteBase + '/')) ? path.slice(siteBase.length) || '/' : path;
}
export function sitePath(path = '/') {
  return siteBase + (path.startsWith('/') ? path : '/' + path);
}
