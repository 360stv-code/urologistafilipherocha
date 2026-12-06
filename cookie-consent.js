(function(){
  var KEY="fr_cookie_consent";
  var CLARITY_ID="yrk03lvy3m";
  function loadClarity(){
    if(window.__clarityLoaded)return; window.__clarityLoaded=true;
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window,document,"clarity","script",CLARITY_ID);
  }
  function hide(){var b=document.getElementById("cookie-banner");if(b)b.style.display="none";}
  function decide(v){try{localStorage.setItem(KEY,v);}catch(e){}hide();if(v==="accept")loadClarity();}
  var saved=null;try{saved=localStorage.getItem(KEY);}catch(e){}
  if(saved==="accept"){loadClarity();return;}
  if(saved==="reject"){return;}
  document.addEventListener("DOMContentLoaded",function(){
    var d=document.createElement("div");
    d.id="cookie-banner";
    d.innerHTML='<div class="cookie-inner"><p>Usamos cookies para melhorar sua experiência e entender como o site é usado. Você pode aceitar ou recusar o monitoramento. Saiba mais na nossa política de privacidade.</p><div class="cookie-btns"><button type="button" id="cookie-reject" class="cookie-btn cookie-reject">Recusar</button><button type="button" id="cookie-accept" class="cookie-btn cookie-accept">Aceitar</button></div></div>';
    document.body.appendChild(d);
    document.getElementById("cookie-accept").onclick=function(){decide("accept");};
    document.getElementById("cookie-reject").onclick=function(){decide("reject");};
  });
})();
