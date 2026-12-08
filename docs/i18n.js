import {sitePath,siteRelativePath} from './site-path.js';
import {translations} from './translations.js';
export const locales=['en','zh-Hans','ko','ru','ja'];
export const missingTranslations=new Set();
const unchanged=new Set(['ezyslides.19dy2 at aleeas.com','Safari','Zoom Workplace','EzySlides','Mac','Windows','Finder','GitHub','English','简体中文','한국어','Русский','日本語','·','.','WELCOME','A little room for big ideas.','IDEAS IN MOTION','THANK YOU','See you next time.','Welcome','Motion','Closing','Welcome.jpg','Motion.mp4','Closing.jpg']);
export function resolveLocale(languages=[]){
  for(const language of languages){const tag=String(language).toLowerCase();if(tag==='zh'||tag.startsWith('zh-'))return 'zh-Hans';if(tag==='ko'||tag.startsWith('ko-'))return 'ko';if(tag==='ru'||tag.startsWith('ru-'))return 'ru';if(tag==='ja'||tag.startsWith('ja-'))return 'ja';if(tag==='en'||tag.startsWith('en-'))return 'en';}
  return 'en';
}
export function localePath(locale,path='/'){
  const clean=siteRelativePath(path).replace(/^\/(zh-Hans|ko|ru|ja)(?=\/|$)/,'')||'/';
  return sitePath(locale==='en'?clean:`/${locale}${clean.startsWith('/')?clean:'/'+clean}`);
}
export function translate(value,locale='en'){
  const text=String(value);if(locale==='en'||!locales.includes(locale))return text;
  if(translations[text]?.[locale])return translations[text][locale];
  const trimmed=text.trim();if(trimmed!==text)return text.slice(0,text.indexOf(trimmed))+translate(trimmed,locale)+text.slice(text.indexOf(trimmed)+trimmed.length);
  if(!text||unchanged.has(text)||/^(?:EzySlides-\d+\.\d+\.\d+-.+\.(?:dmg|zip)|SHA256SUMS-(?:macOS|Windows)\.txt|%LOCALAPPDATA%\\EzySlides|shasum -a 256 <file>|Get-FileHash <file> -Algorithm SHA256)$/.test(text)||/^[\d\s:./—+•-]+$/.test(text)||/^0\d\s.*\.(jpg|png|mp4)/i.test(text))return text;
  if(text==='New playlist')return translate('New Playlist',locale);
  let m;
  if((m=/^(.+) · EzySlides$/.exec(text)))return `${translate(m[1],locale)} · EzySlides`;
  if((m=/^Mac demonstration · (\d+) seconds$/.exec(text)))return locale==='zh-Hans'?`Mac 演示 · ${m[1]} 秒`:locale==='ru'?`Демонстрация на Mac · ${m[1]} с`:locale==='ja'?`Macの操作デモ · ${m[1]}秒`:`Mac 시연 · ${m[1]}초`;
  if((m=/^(Play or pause|Restart) (.+)$/.exec(text)))return `${translate(m[1],locale)} ${translate(m[2],locale)}`;
  const suffix=' Follow the written steps below for an accessible description.';
  if(text.endsWith(suffix))return translate(text.slice(0,-suffix.length),locale)+' '+translate(suffix.trim(),locale);
  if(text.startsWith('On air · '))return translate('On air',locale)+' · '+text.slice(9);
  if((m=/^(✓\s*)(.*)$/.exec(text)))return m[1]+translate(m[2],locale);
  if((m=/^(.*?)(\s+›)$/.exec(text)))return translate(m[1],locale)+m[2];
  // Already translated canvas strings and the filenames/artwork of demo media stay intact.
  if(/[\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af\u0400-\u04ff]/u.test(text))return text;
  missingTranslations.add(text);return text;
}
