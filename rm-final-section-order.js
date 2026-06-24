
/* =========================================================
   ORDEN FINAL DE SECCIONES DEPORTIVAS
   Jugador destacado -> Posiciones -> Acumulativa -> Ranking -> Hazte Socio -> Auspiciadores
========================================================= */
(function(){
  if(window.__RM_FINAL_SECTION_ORDER_V2__) return;
  window.__RM_FINAL_SECTION_ORDER_V2__ = true;

  function findPositions(){
    return document.getElementById('rmFecha8Standings') ||
      document.getElementById('standings') ||
      document.getElementById('posiciones');
  }

  function makeVisible(section){
    if(!section) return;
    section.hidden = false;
    section.style.setProperty('display','block','important');
    section.style.setProperty('visibility','visible','important');
    section.style.setProperty('opacity','1','important');
    section.style.setProperty('height','auto','important');
    section.style.setProperty('max-height','none','important');
  }

  function placeAfter(anchor, section){
    if(!anchor || !section || anchor === section) return anchor;
    anchor.insertAdjacentElement('afterend', section);
    return section;
  }

  function applyOrder(){
    const positions = findPositions();
    const cumulative = document.getElementById('ranking');
    const bestSeries = document.getElementById('seriesRankingSection');
    const member = document.getElementById('memberSection');
    const sponsors = document.getElementById('sponsorsBottomSection');
    const playerHighlights = document.getElementById('playerHighlightsSection');

    if(!positions || !positions.parentElement) return;

    [playerHighlights, positions, cumulative, bestSeries, member, sponsors].forEach(makeVisible);

    // El jugador destacado queda inmediatamente SOBRE la primera tabla.
    if(playerHighlights && playerHighlights.parentElement === positions.parentElement){
      positions.parentElement.insertBefore(playerHighlights, positions);
    }

    // Orden consecutivo de las secciones restantes.
    let current = positions;
    current = placeAfter(current, cumulative);
    current = placeAfter(current, bestSeries);
    current = placeAfter(current, member);
    placeAfter(current, sponsors);

    document.querySelectorAll('a[href="#standings"]').forEach(link => {
      link.href = '#rmFecha8Standings';
    });
    document.querySelectorAll('a[href="#ranking"]').forEach(link => {
      link.href = '#ranking';
    });
  }

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', function(){
      setTimeout(applyOrder, 350);
      setTimeout(applyOrder, 1400);
    }, {once:true});
  } else {
    applyOrder();
    setTimeout(applyOrder, 700);
  }

  window.addEventListener('load', function(){
    setTimeout(applyOrder, 250);
  }, {once:true});

  window.rmApplyFinalSectionOrder = applyOrder;
})();
