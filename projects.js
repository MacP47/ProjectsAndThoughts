// Add a new object at the top of this array to publish a project.
const projects = [
  {
    id: 'crawl-space-vent',
    title: 'Crawl Space Vent',
    date: '2026',
    category: 'Design',
    description: 'A CAD design for a crawl space vent cover.',
    image: 'images/crawl-space-vent.png',
    imageAlt: 'CAD rendering of a dark rectangular vent cover with rounded openings and narrow slots.',
    detailImages: [
      {
        image: 'images/crawl-space-vent-oshcut.png',
        imageAlt: 'Oshcut order summary for ten aluminum vent covers and ten backing plates.'
      }
    ],
    body: 'The cover uses three rows of rounded openings for airflow, with narrower slots along the top and bottom. The mounting holes sit within those outer slots.',
    link: ''
  }
];
function el(tag, text, cls){const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node;}
function thumbnail(p,i){if(p.image){const img=el('img','','thumb');img.src=p.image;img.alt=p.imageAlt||p.title;return img;}const div=el('div',String(i+1).padStart(2,'0'),'thumb placeholder');div.setAttribute('aria-hidden','true');return div;}
const list=document.querySelector('#project-list');
if(list){document.querySelector('#count').textContent='YEAR';[...projects].sort((a,b)=>b.date.localeCompare(a.date)).forEach((p,i)=>{const article=el('article','','project');const a=el('a','','archive-row');a.href='project.html?id='+encodeURIComponent(p.id);const info=el('div','','archive-info');info.append(el('h3',p.title),el('p',p.description),el('div',p.category,'meta'));const end=el('div','','archive-end');end.append(el('span',p.date,'meta'),el('span','↗','arrow'));a.append(thumbnail(p,i),info,end);article.append(a);list.append(article);});}
const detail=document.querySelector('#project-detail');
if (detail) {
  const p = projects.find(p => p.id === new URLSearchParams(location.search).get('id'));
  if (!p) {
    detail.append(el('h1', 'Project not found'));
  } else {
    document.title = p.title + ' — Jon';
    detail.append(
      el('div', p.date + ' / ' + p.category, 'meta'),
      el('h1', p.title),
      el('p', p.description),
      thumbnail(p, projects.indexOf(p)),
      el('p', p.body)
    );
    for (const image of p.detailImages ?? []) {
      detail.append(thumbnail(image));
    }
    if (p.link) {
      try {
        const url = new URL(p.link);
        if (['https:', 'http:'].includes(url.protocol)) {
          const a = el('a', 'View project ↗');
          a.href = url.href;
          detail.append(a);
        }
      } catch {}
    }
  }
}
