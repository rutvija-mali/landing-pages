
/*  PSE LANDING PAGE — script.js */
 

(function () {
  const stickyNav = document.getElementById('navbarSticky');
  if (!stickyNav) return;

  window.addEventListener('scroll', function () {
    if (window.scrollY > 80) {
      stickyNav.classList.add('navbar-sticky--visible');
    } else {
      stickyNav.classList.remove('navbar-sticky--visible');
    }
  }, { passive: true });
})();
 

 
/* HERO COLUMNS — col 2 periodically slows */
(function () {
  const col2 = document.getElementById('colTrack2');
  if (!col2) return;

  /* Alternate between normal and slow every 4 seconds */
  function slowDown() {
    col2.style.animationDuration = '28s';   /* half speed */
    setTimeout(speedUp, 4000);
  }

  function speedUp() {
    col2.style.animationDuration = '14s';   /* normal speed */
    setTimeout(slowDown, 4000);
  }

  /* Start first slow-down after 2 seconds */
  setTimeout(slowDown, 2000);
})();

/*  3. ENQUIRE FORM — basic validation  */
(function () {
  const form = document.getElementById('enquireForm');
  if (!form) return;
 
  form.addEventListener('submit', function (e) {
    e.preventDefault();
 
    var name  = form.querySelector('#parentName').value.trim();
    var phone = form.querySelector('#phone').value.trim();
 
    if (!name) {
      alert("Please enter parent's name.");
      form.querySelector('#parentName').focus();
      return;
    }
    if (!phone) {
      alert('Please enter phone number.');
      form.querySelector('#phone').focus();
      return;
    }
 
    /* REPLACE: hook up your actual form submission here */
    console.log('Form submitted:', { name: name, phone: phone });
    alert('Thank you! We will be in touch shortly.');
    form.reset();
  });
})();

/* CHOOSE SCHOOL — mobile slider */
(function () {
  const slider = document.getElementById('chooseSlider');
  const track  = document.getElementById('chooseTrack');
  const dots   = document.querySelectorAll('#chooseDots .choose__dot');
  if (!track || !dots.length) return;

  let current     = 0;
  let touchStartX = 0;

  function goTo(index) {
    const cards = track.querySelectorAll('.choose__card');
    current = (index + cards.length) % cards.length;
    track.style.transform = `translateX(-${current * 100}%)`;

    dots.forEach(function (d, i) {
      d.classList.toggle('choose__dot--active', i === current);
      d.setAttribute('aria-selected', i === current ? 'true' : 'false');
    });
  }

  /* Dot clicks */
  dots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      goTo(parseInt(dot.dataset.index, 10));
    });
  });

  /* Swipe */
  track.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 40) {
      goTo(dx < 0 ? current + 1 : current - 1);
    }
  }, { passive: true });

})();

/*  EXHIBITION SLIDER */
document.addEventListener('DOMContentLoaded', function () {

  const track    = document.getElementById('exhibitionTrack');
  const prevBtn  = document.getElementById('exhibitionPrev');
  const nextBtn  = document.getElementById('exhibitionNext');
  if (!track || !prevBtn || !nextBtn) return;

  let current = 0;
  let touchStartX = 0;

  function getVisible() {
    if (window.innerWidth <= 768)  return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function getTotal() {
    return track.querySelectorAll('.exhibition__card').length;
  }

  function goTo(index) {
    const total   = getTotal();
    const visible = getVisible();
    const max     = total - visible;
    current = Math.max(0, Math.min(index, max));

    const cardWidth = track.querySelector('.exhibition__card').offsetWidth;
    const gap = 24; /* matches --space-6 */
    track.style.transform = `translateX(-${current * (cardWidth + gap)}px)`;
  }

  prevBtn.addEventListener('click', function () { goTo(current - 1); });
  nextBtn.addEventListener('click', function () { goTo(current + 1); });

  /* Swipe */
  track.addEventListener('touchstart', function (e) {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 40) {
      goTo(dx < 0 ? current + 1 : current - 1);
    }
  }, { passive: true });

  /* Recalculate on resize */
  window.addEventListener('resize', function () { goTo(current); });

});