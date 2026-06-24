
/* =========================================================
   ORDEN FIJO DE BLOQUE DEPORTIVO
   Jugador destacado -> Posiciones -> Acumulativa -> Ranking -> Hazte Socio -> Auspiciadores
========================================================= */
(function(){
  if(window.__RM_SPORTS_FIXED_ORDER_V3__) return;
  window.__RM_SPORTS_FIXED_ORDER_V3__ = true;

  function visible(node){
    if(!node) return;
    node.hidden = false;
    node.style.setProperty('display','block','important');
    node.style.setProperty('visibility','visible','important');
    node.style.setProperty('opacity','1','important');
    node.style.setProperty('height','auto','important');
    node.style.setProperty('max-height','none','important');
  }

  function getPositions(){
    return document.getElementById('rmFecha8Standings') ||
      document.getElementById('standings') ||
      document.getElementById('posiciones');
  }

  function getMain(){
    return document.querySelector('main') || document.body;
  }

  function getSequenceContainer(anchor){
    let box = document.getElementById('rmSportsSequence');
    if(!box){
      box = document.createElement('div');
      box.id = 'rmSportsSequence';
      box.className = 'rm-sports-sequence';
    }

    const main = getMain();
    if(!box.parentElement){
      if(anchor && anchor.parentElement === main){
        anchor.insertAdjacentElement('afterend', box);
      }else{
        main.appendChild(box);
      }
    }
    return box;
  }

  function applyFixedOrder(){
    const positions = getPositions();
    if(!positions) return false;

    const highlights = document.getElementById('playerHighlightsSection');
    const cumulative = document.getElementById('ranking');
    const bestSeries = document.getElementById('seriesRankingSection');
    const member = document.getElementById('memberSection');
    const sponsors = document.getElementById('sponsorsBottomSection');

    const fixture = document.getElementById('fixture');
    const box = getSequenceContainer(fixture || positions);

    // Cuando está creada la tabla oficial Fecha 8, se oculta la tabla antigua.
    const legacyPositions = document.getElementById('posiciones');
    if(positions.id === 'rmFecha8Standings' && legacyPositions && legacyPositions !== positions){
      legacyPositions.hidden = true;
      legacyPositions.style.setProperty('display','none','important');
    }

    // Orden exacto y protegido dentro de un solo contenedor.
    [
      highlights,
      positions,
      cumulative,
      bestSeries,
      member,
      sponsors
    ].forEach(function(section){
      if(!section) return;
      visible(section);
      if(section.parentElement !== box || box.lastElementChild !== section){
        box.appendChild(section);
      }
    });

    // Accesos laterales hacia la primera tabla y las secciones reales.
    document.querySelectorAll('a[href="#standings"],a[href="#posiciones"]').forEach(function(link){
      link.href = '#rmFecha8Standings';
    });
    document.querySelectorAll('a[href="#ranking"]').forEach(function(link){
      link.href = '#ranking';
    });

    return true;
  }

  // Los scripts anteriores cargan/modifican módulos hasta algunos segundos después.
  // Este control se ejecuta por un tiempo limitado y no queda redibujando la página.
  let attempts = 0;
  let timer = null;
  function stabilizeOrder(){
    applyFixedOrder();
    attempts += 1;
    if(attempts >= 30 && timer){
      clearInterval(timer);
      timer = null;
    }
  }

  function start(){
    stabilizeOrder();
    if(!timer){
      timer = setInterval(stabilizeOrder, 500);
    }
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', start, {once:true});
  }else{
    start();
  }

  window.addEventListener('load', start, {once:true});
  window.rmApplySportsFixedOrder = applyFixedOrder;
})();
