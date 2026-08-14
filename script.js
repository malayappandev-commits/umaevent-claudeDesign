(function(){
  var header = document.getElementById('siteHeader');
  if(header){
    var onHome = document.body.classList.contains('is-home');
    function updateHeader(){
      if(!onHome || window.scrollY > 60){ header.classList.add('solid'); } else { header.classList.remove('solid'); }
    }
    window.addEventListener('scroll', updateHeader);
    updateHeader();
  }

  // Mobile menu toggle
  var navToggle = document.getElementById('navToggle');
  var mobileMenu = document.getElementById('mobileMenu');
  if(navToggle && mobileMenu){
    function closeMenu(){
      navToggle.classList.remove('open');
      mobileMenu.classList.remove('open');
      document.body.style.overflow = '';
    }
    function openMenu(){
      navToggle.classList.add('open');
      mobileMenu.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    navToggle.addEventListener('click', function(){
      if(mobileMenu.classList.contains('open')){ closeMenu(); } else { openMenu(); }
    });
    mobileMenu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', closeMenu);
    });
  }

  var targets = document.querySelectorAll('.reveal');
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
  targets.forEach(function(el){ io.observe(el); });

  // Gallery filter (gallery.html only)
  var filterBtns = document.querySelectorAll('.filter-btn');
  if(filterBtns.length){
    var photos = document.querySelectorAll('.grid-photo');
    filterBtns.forEach(function(btn){
      btn.addEventListener('click', function(){
        filterBtns.forEach(function(b){ b.classList.remove('active'); });
        btn.classList.add('active');
        var cat = btn.getAttribute('data-filter');
        photos.forEach(function(p){
          if(cat === 'all' || p.getAttribute('data-cat') === cat){
            p.style.display = '';
          } else {
            p.style.display = 'none';
          }
        });
      });
    });
  }

  // Contact form -> WhatsApp (contact.html only)
  var form = document.getElementById('enquiryForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var data = new FormData(form);
      var text = [
        'Namaste, I would like to enquire about décor.',
        'Name: ' + data.get('name'),
        'Phone: ' + data.get('phone'),
        'Event: ' + data.get('eventType'),
        'Date: ' + data.get('eventDate'),
        'Details: ' + data.get('message')
      ].join('\n');
      window.open('https://wa.me/918185072939?text=' + encodeURIComponent(text), '_blank');
    });
  }

  // Ambient background video (one per page) + low-volume sound toggle
  var bgVideo = document.getElementById('bgVideo');
  var soundBtn = document.getElementById('soundToggle');
  if(bgVideo){
    bgVideo.volume = 0.12;
    requestAnimationFrame(function(){ bgVideo.classList.add('active'); });

    var soundOn = localStorage.getItem('umaSoundOn') === '1';
    function applySound(on){
      bgVideo.muted = !on;
      if(soundBtn){
        soundBtn.classList.toggle('icon-on', on);
        soundBtn.classList.toggle('icon-off', !on);
        soundBtn.setAttribute('aria-label', on ? 'Mute background music' : 'Play low background music');
      }
    }
    applySound(false);
    if(soundOn){
      bgVideo.muted = false;
      var p = bgVideo.play();
      if(p && p.catch){ p.catch(function(){ applySound(false); }); }
      applySound(true);
    }

    if(soundBtn){
      soundBtn.addEventListener('click', function(){
        var next = bgVideo.muted;
        applySound(next);
        localStorage.setItem('umaSoundOn', next ? '1' : '0');
      });
    }
  }
})();
