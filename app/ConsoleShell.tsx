'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef } from 'react';

const routes: Record<string, string> = {'/':'Home','/profile':'Profile','/projects':'Projects','/work':'Experience','/resume':'Résumé','/offline':'Sleep mode'};

export default function ConsoleShell({children}: {children: React.ReactNode}) {
  const pathname = usePathname();
  const router = useRouter();
  const screen = useRef<HTMLDivElement>(null);
  function control(action: 'left' | 'right' | 'up' | 'down' | 'open' | 'back') {
    if (action === 'back') { router.push('/'); return; }
    const tiles = Array.from(screen.current?.querySelectorAll<HTMLAnchorElement>('[data-menu-tile]') ?? []);
    if (!tiles.length) {
      if (action === 'up' || action === 'down') screen.current?.scrollBy({top: action === 'up' ? -140 : 140, behavior:'auto'});
      return;
    }
    const index = Math.max(0, tiles.findIndex(el => el === document.activeElement || el.dataset.selected === 'true'));
    if (action === 'open') { router.push(tiles[index].getAttribute('href')!); return; }
    const next = (index + (action === 'left' || action === 'up' ? -1 : 1) + tiles.length) % tiles.length;
    tiles[next].focus({preventScroll:true});
    tiles[next].scrollIntoView({block:'nearest', inline:'nearest'});
  }
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.defaultPrevented) return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(target.tagName))) return;
      if (event.key === 'Escape' && pathname !== '/') { event.preventDefault(); router.push('/'); return; }
      if (pathname !== '/' || !screen.current) return;
      if (target instanceof HTMLElement && target.closest('a,button') && !target.closest('[data-menu-tile]')) return;
      const keys = {ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down'} as const;
      if (event.key in keys) { event.preventDefault(); control(keys[event.key as keyof typeof keys]); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  return (
    <div className="console-stage">
      <div className="backdrop" aria-hidden="true" />
      <div className="reveal" aria-hidden="true" />
      <div className="switch">
        <div className="body">
          <div className="volume" aria-hidden="true"/>
          <div className="screen">
            <main className="route-content" ref={screen} key={pathname}>{children}</main>
          </div>
        </div>
        <div className="joy-con left">
          <div className="button-group">
            {(['up','right','down','left'] as const).map(direction => <button key={direction} type="button" className={'button arrow '+direction} aria-label={'Navigate '+direction} onClick={()=>control(direction)}/>)}
          </div>
          <div className="stick" aria-hidden="true"/><div className="select" aria-hidden="true"/><div className="capture" aria-hidden="true"/><div className="shoulder l" aria-hidden="true"/>
        </div>
        <div className="joy-con right">
          <div className="button-group">
            <span className="button letter decorative" data-letter="X" aria-hidden="true"/>
            <button type="button" className="button letter" data-letter="A" aria-label="Open selected menu item" onClick={()=>control('open')} disabled={pathname !== '/'}/>
            <button type="button" className="button letter" data-letter="B" aria-label="Return to home" onClick={()=>control('back')}/>
            <span className="button letter decorative" data-letter="Y" aria-hidden="true"/>
          </div>
          <div className="stick" aria-hidden="true"/><div className="start" aria-hidden="true"/>
          <Link href="/" className="home" aria-label="Home"/>
          <div className="shoulder r" aria-hidden="true"/>
        </div>
      </div>
      <nav className="console-nav" aria-label="Main navigation">
        {Object.entries(routes).filter(([href])=>href!=='/offline').map(([href,label])=><Link key={href} href={href} aria-current={pathname===href?'page':undefined}>{label}</Link>)}
      </nav>
    </div>
  );
}
