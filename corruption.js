(() => {
  const root=document.getElementById('cor-cases');
  if(!root) return;
  const search=document.getElementById('case-search'),country=document.getElementById('country-filter'),status=document.getElementById('status-filter'),count=document.getElementById('case-count'),empty=document.getElementById('no-cases'),reset=document.getElementById('clear-filters');
  const cards=[...root.querySelectorAll('.cor-case')].map(el=>({el,hay:el.textContent.toLowerCase()}));
  function apply(){
    const tokens=search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let n=0;
    for(const {el,hay} of cards){
      const show=(!country.value||el.dataset.country===country.value)&&(!status.value||el.dataset.status===status.value)&&tokens.every(t=>hay.includes(t));
      el.hidden=!show;
      if(show) n++;
    }
    count.textContent=n+' of '+cards.length+' case studies';
    empty.hidden=n!==0;
  }
  function clear(){search.value='';country.value='';status.value='';apply();}
  search.addEventListener('input',apply);
  country.addEventListener('change',apply);
  status.addEventListener('change',apply);
  reset.addEventListener('click',clear);
  function revealHash(){const card=cards.find(({el})=> '#'+el.id===location.hash);if(card?.el.hidden){clear();card.el.scrollIntoView({block:'start'});}}
  window.addEventListener('hashchange',revealHash);
  apply();
  revealHash();
})();
