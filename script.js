
// script.js — start music on first tap with smooth fade-in, then open curtains, petals, and countdown
(function(){
  function openCurtains(){
    document.querySelectorAll('.curtain').forEach(el => el.classList.add('open'));
  }

  function startPetals(){
    const wrap = document.querySelector('.petals');
    if (!wrap) return;
    for (let i=0;i<20;i++){
      const p = document.createElement('div');
      p.className = 'petal';
      p.style.left = (Math.random()*100)+'vw';
      p.style.animationDuration = (6+Math.random()*6)+'s';
      p.style.transform = 'rotate('+(Math.random()*360)+'deg)';
      wrap.appendChild(p);
    }
  }

  function startCountdown(){
    const d = document.querySelector('.cd-days');
    const h = document.querySelector('.cd-hours');
    const m = document.querySelector('.cd-mins');
    const s = document.querySelector('.cd-secs');
    if(!d||!h||!m||!s) return;
    const target = new Date('2025-11-08T13:00:00'); // local time
    function tick(){
      const now = new Date();
      let diff = Math.max(0, target - now);
      const days = Math.floor(diff/86400000); diff -= days*86400000;
      const hrs  = Math.floor(diff/3600000);  diff -= hrs*3600000;
      const mins = Math.floor(diff/60000);    diff -= mins*60000;
      const secs = Math.floor(diff/1000);
      d.textContent = String(days).padStart(2,'0');
      h.textContent = String(hrs).padStart(2,'0');
      m.textContent = String(mins).padStart(2,'0');
      s.textContent = String(secs).padStart(2,'0');
    }
    tick();
    setInterval(tick, 1000);
  }

  // YT API ready hook
  let ytPlayer = null;
  window.onYouTubeIframeAPIReady = function(){
    ytPlayer = new YT.Player('bg-yt', {
      events: {
        'onReady': function(e){
          // nothing yet; we start on first tap
        }
      }
    });
  };

  function fadeInYouTube(){
    if (!ytPlayer) { // API not ready yet — retry soon
      setTimeout(fadeInYouTube, 150);
      return;
    }
    ytPlayer.setVolume(0);
    ytPlayer.playVideo();
    // Ensure looping (some browsers require this redundancy)
    try { ytPlayer.setLoop(true); } catch(_) {}
    let v = 0;
    const fade = setInterval(function(){
      v += 5;
      if (v >= 100) { v = 100; clearInterval(fade); }
      ytPlayer.setVolume(v);
    }, 150);
  }

  function firstTap(){
    const overlay = document.getElementById('enter-overlay');
    if (overlay){
      overlay.style.transition = 'opacity .5s ease';
      overlay.style.opacity = '0';
      setTimeout(() => overlay.remove(), 600);
    }
    openCurtains();
    startPetals();
    startCountdown();
    fadeInYouTube();
    // Remove listeners after first interaction
    document.removeEventListener('click', firstTap);
    document.removeEventListener('touchstart', firstTap);
    document.removeEventListener('keydown', firstTap);
  }

  // Wait for DOM, then arm listeners
  document.addEventListener('DOMContentLoaded', function(){
    document.addEventListener('click', firstTap, { once:false });
    document.addEventListener('touchstart', firstTap, { once:false });
    document.addEventListener('keydown', firstTap, { once:false });
  });
})();
