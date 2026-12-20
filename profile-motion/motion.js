(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const selector = 'table.ContributionCalendar-grid';
  let table, firstDay, stop, scheduled;
  function play(grid) {
    const days = [...grid.querySelectorAll('td[data-level][data-date]')];
    const path = calendarRoute(days);
    if (!path.length) return () => {};
    const layer = document.createElement('div');
    layer.className = 'lg-trail';
    layer.setAttribute('aria-hidden','true');
    const host = grid.parentElement;
    host.classList.add('lg-stage');
    const parts = Array.from({length:8},(_,i)=>{
      const dot = document.createElement('i');
      dot.style.setProperty('--n',i);
      layer.prepend(dot);
      return dot;
    });
    host.append(layer);
    let points, frame, elapsed=0, previous, cursor=-1, visible=false;
    function layout(){
      const box=layer.getBoundingClientRect();
      points=path.map(day=>{
        const r=day.getBoundingClientRect();
        return [r.left-box.left+r.width/2,r.top-box.top+r.height/2];
      });
      layer.style.setProperty('--unit',path[0].getBoundingClientRect().width+'px');
    }
    const restore = () => days.forEach(d=>d.classList.remove('lg-eaten'));
    function tick(time){
      if (!visible) return;
      elapsed += Math.min(70,time-(previous??time));
      previous=time;
      const position=elapsed/132;
      const current=Math.floor(position);
      if(current!==cursor){
        cursor=current;
        const day=path[current];
        if(day && Number(day.dataset.level)>0) day.classList.add('lg-eaten');
        if(current===path.length+9) restore();
      }
      parts.forEach((dot,i)=>{
        const k=current-i;
        const a=points[k], b=points[k+1]??a;
        dot.hidden=!a;
        if(!a) return;
        const t=position-current;
        const x=a[0]+(b[0]-a[0])*t, y=a[1]+(b[1]-a[1])*t;
        dot.style.transform='translate('+x+'px,'+y+'px) translate(-50%,-50%) scale('+(1-i*.068)+')';
      });
      if(current>path.length+19) elapsed=0;
      frame=requestAnimationFrame(tick);
    }
    const resize=new ResizeObserver(layout);
    resize.observe(grid);
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.isIntersecting;
      cancelAnimationFrame(frame);
      if(visible){layout();previous=undefined;frame=requestAnimationFrame(tick);}
    });
    observer.observe(grid);
    return ()=>{
      visible=false;
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      restore();
      layer.remove();
      host.classList.remove('lg-stage');
    };
  }
  function refresh(){
    scheduled=false;
    const enabled=/^\/likithg2\/?$/.test(location.pathname) && !reduced.matches && !new URLSearchParams(location.search).has('tab');
    root.classList.toggle('lg-motion',enabled);
    const next=enabled?document.querySelector(selector):null;
    const first=next?.querySelector('td[data-date]');
    if(next===table && first===firstDay) return;
    firstDay=first;
    stop?.();
    table=next;
    stop=table?play(table):null;
  }
  function schedule(){
    if(!scheduled){ scheduled=true; requestAnimationFrame(refresh); }
  }
  new MutationObserver(schedule).observe(document.body,{subtree:true,childList:true});
  reduced.addEventListener('change',schedule);
  document.addEventListener('turbo:load',schedule);
  document.addEventListener('turbo:before-cache',()=>{stop?.();table=null;stop=null;});
  refresh();
})();
