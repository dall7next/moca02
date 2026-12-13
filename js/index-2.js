/* 공지사항 페이지의 목록이 바뀌면 메인에도 그대로 반영 (읽지 못하면 위에 적힌 목록을 그대로 둠) */
(function(){
  var box=document.getElementById('homeNotice');
  if(!box||!window.fetch||!window.DOMParser) return;
  fetch('notice.html',{cache:'no-cache'}).then(function(r){ if(!r.ok) throw 0; return r.text(); }).then(function(t){
    var rows=new DOMParser().parseFromString(t,'text/html').querySelectorAll('#ntRows li');
    if(!rows.length) return;
    box.textContent='';
    Array.prototype.slice.call(rows,0,5).forEach(function(row){
      var li=document.createElement('li'),a=document.createElement('a'),s=document.createElement('span'),d=document.createElement('em');
      a.href='notice.html#n/'+encodeURIComponent(row.dataset.id);
      s.textContent=row.dataset.title;
      d.textContent=(row.dataset.date||'').slice(5).replace('-','.');
      a.appendChild(s); a.appendChild(d); li.appendChild(a); box.appendChild(li);
    });
  }).catch(function(){});
})();
