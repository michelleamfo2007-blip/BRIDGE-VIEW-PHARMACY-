(function(){
  // Inject minimal CSS for fade effect
  const css = `
    .fade-text { opacity: 0.15; transform: translateY(8px); transition: opacity 420ms ease, transform 420ms ease; }
    .fade-text.in-view { opacity: 1; transform: translateY(0); }
  `;
  const style = document.createElement('style'); style.textContent = css; document.head.appendChild(style);

  document.addEventListener('DOMContentLoaded', function(){
    // Select common text elements to apply fade behaviour
    const sel = 'h1,h2,h3,h4,h5,p,li,button,a,label,span,small,div.section-title, .drug-name, .product-name, .specialist-name, .hero-text, .banner-text';
    const nodes = Array.from(document.querySelectorAll(sel)).filter(n => n.closest && !n.closest('footer'));
    nodes.forEach(n => n.classList.add('fade-text'));

    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(ent => {
        if (ent.intersectionRatio > 0.08) ent.target.classList.add('in-view');
        else ent.target.classList.remove('in-view');
      });
    }, { threshold: [0, 0.08, 0.25, 0.6] });

    nodes.forEach(n => obs.observe(n));
  });
})();
