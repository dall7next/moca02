/* 관람안내 카드 캐릭터: 마우스가 없으면 5초마다 카드 하나에서 왼쪽부터 차례대로 나타났다 들어감 */
(function(){
  var cards=[].slice.call(document.querySelectorAll('.vg-cards .vg-card')).filter(function(c){return c.querySelector('.vg-char');});
  if(!cards.length) return;
  var last=-1, hideT;
  function clear(except){cards.forEach(function(c){if(c!==except) c.classList.remove('on');});}
  function hovering(){return cards.some(function(c){return c.matches(':hover');});}
  function tick(){
    clear();
    if(document.hidden||hovering()) return;
    var i=(last+1)%cards.length;
    last=i; var c=cards[i]; c.classList.add('on');
    clearTimeout(hideT); hideT=setTimeout(function(){c.classList.remove('on');},3000);
  }
  setInterval(tick,5000);
  cards.forEach(function(c){c.addEventListener('mouseenter',function(){clear(c);});});
})();
