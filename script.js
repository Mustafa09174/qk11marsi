document.addEventListener('DOMContentLoaded', function () {
  const toggleButton = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (!toggleButton || !navMenu) return;

  toggleButton.addEventListener('click', function () {
    navMenu.classList.toggle('active');
    toggleButton.classList.toggle('active');
  });

  const navLinks = document.querySelectorAll('.nav-link');
  navLinks.forEach(link => {
    link.addEventListener('click', function (e) {
      if (window.innerWidth <= 768 && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        toggleButton.classList.remove('active');
      }
    });
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
      navMenu.classList.remove('active');
      toggleButton.classList.remove('active');
    }
  });
});

// Starfield animations - pa jQuery
function starfieldAnimate() {
    requestID = requestAnimationFrame(starfieldAnimate);
    clearCanvas();
    animatePanel();
}

function parralax() {
    sf.parralaxVal = window.scrollY;
    window.addEventListener('scroll', function() {
        sf.parralaxVal = -1 * window.scrollY;
    });
}

function sfSetup() {
    sf.stars = [];
    sf.layers = [];
    sf.canvas = document.querySelector(".star-field");
    sf.container = document.querySelector(".star-field-container");
    
    if (!sf.canvas || !sf.container) return;
    
    sf.ctx = sf.canvas.getContext("2d");
    sf.cw = sf.container.offsetWidth;
    sf.ch = sf.container.offsetHeight;
    
    sf.canvas.setAttribute("width", sf.cw);
    sf.canvas.setAttribute("height", sf.ch);
    
    var a = sf.cw * sf.ch / 1600;
    sf.numStars = a * sf.starDensity;
    
    for (var r = 3, s = 2, t = 1, n = 0; n <= sf.numStars; ) {
        var e = rand(1, 3);
        var f = 5 * Math.round(r / e);
        
        if (1 == e) {
            e = r;
            f = 1;
        } else if (2 == e) {
            e = s;
            f = 20;
        } else {
            e = t;
            f = 80;
        }
        
        createStar(e, f);
        n += f;
    }
    
    for (var c = t; r + 1 >= c; c++) {
        var i = document.createElement("canvas");
        i.width = sf.cw;
        i.height = sf.ch;
        var l = i.getContext("2d");
        renderStars(c, l);
        sf.layers.push({
            x: 0,
            s: c,
            buffer: i
        });
    }
}

function createStar(a, r) {
    for (var s = 0; r > s; s++) {
        var t = rand(4, sf.cw - 4);
        var n = rand(4, sf.ch - 4);
        sf.stars.push({
            x: t,
            y: n,
            s: a
        });
    }
}

function renderStars(a, r) {
    for (var s = 0; s < sf.numStars; s++) {
        var t = sf.stars[s];
        if (t.s == a) {
            var n;
            if (3 == t.s) n = "rgba(255, 255, 255, 0.4)";
            else if (2 == t.s) n = "rgba(255, 255, 255, 0.3)";
            else if (1 == t.s) n = "rgba(255, 255, 255, 0.2)";
            
            r.beginPath();
            r.arc(t.x, t.y, t.s, 0, 2 * Math.PI, true);
            r.closePath();
            r.fillStyle = n;
            r.fill();
        }
    }
}

function animatePanel() {
    for (var a = 0; a < sf.layers.length; a++) {
        var r = sf.layers[a];
        var s = r.s;
        
        if (1 == sf.parralax) {
            r.y = sf.parralaxVal * (s * sf.parralaxSens);
        }
        
        if ("left" == sf.direction) {
            r.x = r.x <= -sf.cw ? 0 : r.x + -(r.s * sf.dx);
            r.x2 = r.x + sf.cw;
        } else if ("right" == sf.direction) {
            r.x = r.x >= sf.cw ? 0 : r.x + r.s * sf.dx;
            r.x2 = r.x - sf.cw;
        }
        
        sf.ctx.drawImage(r.buffer, r.x, r.y);
        sf.ctx.drawImage(r.buffer, r.x2, r.y);
        
        if (1 == sf.parralax) {
            sf.ctx.drawImage(r.buffer, r.x, r.y + sf.ch);
            sf.ctx.drawImage(r.buffer, r.x2, r.y + sf.ch);
        }
    }
}

function clearCanvas() {
    sf.ctx.clearRect(0, 0, sf.cw, sf.ch);
}

function rand(a, r) {
    return Math.floor(Math.random() * (r - a + 1) + a);
}

var sf = {
    parralax: true,
    parralaxSens: 0.8,
    starDensity: 1,
    canvas: null,
    container: null,
    direction: "right",
    dx: 0.2,
    cw: null,
    ch: null,
    ctx: null,
    parralaxVal: null,
    numStars: null,
    stars: [],
    layers: []
};

// Initialize starfield without jQuery
document.addEventListener('DOMContentLoaded', function() {
    sfSetup();
    if (1 == sf.parralax) parralax();
    requestID = requestAnimationFrame(starfieldAnimate);
});

window.addEventListener('resize', function() {
    waitForFinalEvent(function() {
        sfSetup();
    }, 400);
});

var waitForFinalEvent = (function() {
    var timers = {};
    return function(callback, ms, uniqueId) {
        if (!uniqueId) uniqueId = "resize";
        if (timers[uniqueId]) clearTimeout(timers[uniqueId]);
        timers[uniqueId] = setTimeout(callback, ms);
    };
})();

// Funksioni për animimin e numrave nga 0 deri në target
function rritNumrat() {
    console.log('Funksioni rritNumrat u thirr');
    
    const targetVitet = 20;
    const targetMuajt = 10;
    const targetDitet = 7;
    
    const vitetEl = document.getElementById('vitet');
    const muajtEl = document.getElementById('muajt');
    const ditetEl = document.getElementById('ditet');
    
    if (!vitetEl || !muajtEl || !ditetEl) {
        console.log('Elementet nuk u gjetën!');
        return;
    }
    
    console.log('Elementet u gjetën:', vitetEl, muajtEl, ditetEl);
    
    vitetEl.textContent = '0';
    muajtEl.textContent = '0';
    ditetEl.textContent = '0';
    
    let vitetAktuale = 0;
    let muajtAktuale = 0;
    let ditetAktuale = 0;
    
    const interval = setInterval(() => {
        let ndryshim = false;
        
        if (vitetAktuale < targetVitet) {
            vitetAktuale++;
            vitetEl.textContent = vitetAktuale;
            ndryshim = true;
        }
        
        if (muajtAktuale < targetMuajt) {
            muajtAktuale++;
            muajtEl.textContent = muajtAktuale;
            ndryshim = true;
        }
        
        if (ditetAktuale < targetDitet) {
            ditetAktuale++;
            ditetEl.textContent = ditetAktuale;
            ndryshim = true;
        }
        
        if (!ndryshim) {
            console.log('Animacioni përfundoi!');
            clearInterval(interval);
        }
    }, 200);
}

// Thirr funksionin pasi të ngarkohet gjithçka
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(rritNumrat, 500);
    });
} else {
    setTimeout(rritNumrat, 500);
}
// Staff search functionality
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    const staffCards = document.querySelectorAll('.staff-card');
    
    // Function to filter staff cards
    function filterStaff() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        staffCards.forEach(card => {
            const staffName = card.querySelector('.staff-name').textContent.toLowerCase();
            
            if (searchTerm === '') {
                // If search is empty, show all cards
                card.style.display = 'flex';
            } else if (staffName.includes(searchTerm)) {
                // If name matches search term, show the card
                card.style.display = 'flex';
            } else {
                // If name doesn't match, hide the card
                card.style.display = 'none';
            }
        });
    }
    
    // Search when button is clicked
    searchBtn.addEventListener('click', filterStaff);
    
    // Optional: Search when Enter key is pressed in input field
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            filterStaff();
        }
    });
    
    // Optional: Real-time search as you type (uncomment if you want this feature)
    // searchInput.addEventListener('input', filterStaff);
});

// additional UI animations and helpers
// executed after DOMContentLoaded in earlier listener
(function(){
    // fade in body
    document.body.classList.add('fade-in');
    // handle existing alerts
    document.querySelectorAll('.alert').forEach(function(el){
        createToast(el.textContent);
        el.remove();
    });
})();

// intersection observer for fade-in/slide-up/stagger
(function(){
    var obs = new IntersectionObserver(function(entries){
        entries.forEach(function(e){
            if(e.isIntersecting){
                e.target.classList.add('in-view');
                obs.unobserve(e.target);
            }
        });
    },{threshold:0.2});
    document.querySelectorAll('.fade-in, .slide-up, .stagger').forEach(function(el){ obs.observe(el); });
})();

// toast helper
function createToast(msg){
    var container=document.getElementById('toast-container');
    if(!container) return;
    var t=document.createElement('div');
    t.className='toast';t.textContent=msg;container.appendChild(t);
    setTimeout(function(){ t.remove(); },4000);
}

// back to top and scroll progress
var backBtn=document.getElementById('backToTop');
var prog=document.createElement('div'); prog.id='scrollProgress'; prog.style.position='fixed'; prog.style.top='0'; prog.style.left='0'; prog.style.height='3px'; prog.style.background='var(--accent)'; prog.style.width='0'; prog.style.zIndex='9999'; document.body.appendChild(prog);
window.addEventListener('scroll',function(){
    var s=window.scrollY/(document.body.scrollHeight-window.innerHeight)*100;
    prog.style.width=s+'%';
    if(window.scrollY>300){ backBtn.style.display='block'; } else { backBtn.style.display='none'; }
});
if(backBtn) backBtn.addEventListener('click',function(){ window.scrollTo({top:0,behavior:'smooth'}); });

// dark mode toggle
var dm=document.getElementById('darkModeToggle');
function setDark(on){ if(on){ document.body.classList.add('dark'); dm.textContent='☀'; } else { document.body.classList.remove('dark'); dm.textContent='🌙'; } localStorage.setItem('darkMode',on?'1':'0'); }
if(dm){ dm.addEventListener('click',function(){ setDark(!document.body.classList.contains('dark')); }); }
if(localStorage.getItem('darkMode')==='1') setDark(true);

// smooth anchor scroll
document.querySelectorAll('a[href^="#"]').forEach(function(a){ a.addEventListener('click',function(e){ e.preventDefault(); var t=document.querySelector(this.getAttribute('href')); if(t) t.scrollIntoView({behavior:'smooth'}); }); });

// search bar expand
var searchInputExpand=document.getElementById('searchInput'); if(searchInputExpand){ searchInputExpand.addEventListener('focus',function(){ this.classList.add('expanded'); }); searchInputExpand.addEventListener('blur',function(){ this.classList.remove('expanded'); }); }

// reduced motion
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){ document.body.classList.add('reduce-motion'); }
