
(function(){
  /* ===== CONFIGURAÇÃO ===== */
  var CHECKOUT_URL = "";        /* link do checkout (Hotmart, Kiwify, Eduzz...) */
  var LOGO_IMG     = "";        /* logo oficial da Invicto (PNG transparente) */
  var OWNERS_IMG   = "/img/img-1.jpg";        /* foto dos donos */
  var BA_IMGS      = [["/img/img-2.jpg", "/img/img-3.jpg"], ["/img/img-4.jpg", "/img/img-5.jpg"]];        /* DEMONSTRAÇÃO (imagem gerada por IA): troque pela foto real da Invicto: [[antes, depois]] */
  var PRECO        = 19.90;

  function track(ev){ try{ if(window.fbq) fbq('track',ev); if(window.gtag) gtag('event',ev); }catch(e){} }
  track('ViewContent');

  var buy = document.querySelectorAll('.buy');
  if(CHECKOUT_URL){
    var u; try{ u = new URL(CHECKOUT_URL); new URLSearchParams(location.search).forEach(function(v,k){ u.searchParams.set(k,v); }); }catch(e){ u = null; }
    buy.forEach(function(a){ a.href = u ? u.toString() : CHECKOUT_URL; });
  }
  buy.forEach(function(a){ a.addEventListener('click',function(){ track('InitiateCheckout'); }); });

  document.getElementById('hideTodo').addEventListener('click',function(){ document.body.classList.add('hide-todo'); });

  if(LOGO_IMG){ document.getElementById('logo').innerHTML='<img src="'+LOGO_IMG+'" alt="Invicto Estética Automotiva">'; }
  if(OWNERS_IMG){ document.getElementById('owners').innerHTML='<img src="'+OWNERS_IMG+'" alt="Lucas e Cecília, donos da Invicto Estética Automotiva">'; }

  /* antes e depois (várias instâncias) */
  document.querySelectorAll('.cmp').forEach(function(c){
    var r=c.querySelector('input'), i=+c.getAttribute('data-i'), pair=BA_IMGS[i];
    if(pair){
      var b=c.querySelector('.before'), a=c.querySelector('.after');
      if(pair[0]){ b.style.background='none'; b.innerHTML='<img src="'+pair[0]+'" alt="Antes">'; }
      if(pair[1]){ a.style.background='none'; a.innerHTML='<img src="'+pair[1]+'" alt="Depois">'; }
    }
    r.addEventListener('input',function(){ c.style.setProperty('--x', r.value+'%'); });
  });


  /* barra fixa no mobile */
  var m = document.getElementById('mob'), of = document.getElementById('oferta');
  function s(){
    var r = of.getBoundingClientRect(), inOffer = r.top < innerHeight*0.8 && r.bottom > 0;
    m.classList.toggle('on', window.scrollY>500 && !inOffer);
  }
  addEventListener('scroll',s,{passive:true}); s();
})();
