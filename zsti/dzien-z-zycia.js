(function () {
  'use strict';

  var SHARED_SLIDE = {
    day: 'Poniedziałek — wszyscy',
    title: 'Spotkanie zespołu',
    isShared: true,
    bodyHtml:
      '<p>Szkoła dostała <strong>budżet obywatelski</strong> na salę komputerową — rano <strong>zajęcia dla seniorów</strong>, po lekcjach <strong>turniej</strong>. Sala po remoncie, start za tydzień. Zanim cokolwiek kupimy, spotykamy się i ustalamy <strong>zakres prac</strong>:</p>' +
      '<ul class="dz-tasks">' +
      '<li><strong>Technik elektryk</strong> — bezpieczny prąd, ile stanowisk można podłączyć (przy obecnej instalacji: najwyżej 20 z 24 planowanych)</li>' +
      '<li><strong>Technik informatyk</strong> — komputery, sieć Wi‑Fi, drukarka, serwer</li>' +
      '<li><strong>Technik programista</strong> — system zapisów seniorów i turnieju</li>' +
      '<li><strong>Technik cyberbezpieczeństwa</strong> — ochrona danych, audyt przed startem</li>' +
      '</ul>' +
      '<p>Budżet jest <strong>raz</strong> — plan od elektryka i informatyka chroni przed złymi zakupami. Teraz każdy wie, <strong>co robi w tym tygodniu</strong> i z kim się skontaktować.</p>'
  };

  var PROFESSIONS = {
    elektryk: {
      id: 'elektryk',
      label: 'Technik elektryk',
      tagline: 'Bezpieczny prąd — ile stanowisk, jakie pomiary.',
      symbol: '—',
      kwal: 'ELE.02, ELE.05',
      link: '../html/06_technikum_elektryk.html',
      weekSlides: [
        {
          day: 'Wtorek',
          title: 'Plan zasilania',
          body: 'Po spotkaniu dopinam szczegóły: mierzę obciążenie instalacji i potwierdzam — bezpiecznie naraz 20 stanowisk. Zapisuję, co trzeba doinstalować, zanim zamówimy resztę sprzętu.',
          kwal: 'ELE.02'
        },
        {
          day: 'Środa',
          title: 'Zła dostawa',
          body: 'Przyjeżdża sprzęt, ale projektor ma inne zasilanie niż zakładaliśmy. Na szybko przerabiam schemat gniazd — bez tego sala stoi, a budżet już poszedł.',
          kwal: 'ELE.02'
        },
        {
          day: 'Czwartek',
          title: 'Montaż i pomiary',
          body: 'Podłączam obwody pod stanowiska i serwerownię. Zanim ktokolwiek włączy PC, robię pomiary — bez napięcia nie ma turnieju ani zajęć dla seniorów.',
          kwal: 'ELE.02 · ELE.05'
        },
        {
          day: 'Piątek',
          title: 'Końcówka tygodnia',
          body: 'Kolega z administracji chce dorzucić mikrofalówkę przy sali — sprawdzam obciążenie: osobny obwód albo nie. Porządkuję protokoły. Elektryk = prąd i instalacje — nie wybiera routera ani nie pisze formularza zapisów.',
          kwal: 'ELE.05'
        },
        {
          day: 'Po technikum',
          title: 'Gdzie możesz pracować?',
          body: 'TAURON, firmy instalatorskie, przemysł, OZE — albo studia (elektrotechnika, automatyka).',
          isCta: true
        },
        {
          day: 'Sobota, wieczór',
          title: 'Wybija korki',
          body: 'Turniej w toku — ciemno, komputery offline. Szukam przyczyny w obwodzie, przywracam zasilanie. Dopiero potem informatyk wstanie sieć. Bez prądu całe IT stoi.',
          kwal: 'ELE.05',
          isEmergency: true
        }
      ]
    },
    informatyk: {
      id: 'informatyk',
      label: 'Technik informatyk',
      tagline: 'Sprzęt, sieć, stanowiska — to, co musi działać pod spodem.',
      symbol: '—',
      kwal: 'INF.02, INF.03',
      link: '../html/06_technikum_informatyk.html',
      weekSlides: [
        {
          day: 'Wtorek',
          title: 'Lista zakupów',
          body: 'Po spotkaniu uzgadniam z elektrykiem: 20 PC — prostsze dla seniorów (duża czcionka), wydajniejsze na turniej. Do tego router, access pointy, drukarka, serwer. Moc musi pasować do tego, co instalacja bezpiecznie udźwieli.',
          kwal: 'INF.02'
        },
        {
          day: 'Środa',
          title: 'Kable za krótkie',
          body: 'Router jest, ale kable nie sięgają do rogu sali. Przekładamy trasę, zamawiamy dłuższe — bez tego połowa stanowisk zostanie offline.',
          kwal: 'INF.02'
        },
        {
          day: 'Czwartek',
          title: 'Wi‑Fi i stanowisko',
          body: 'W rogu sali słaby sygnał — konfiguruję access point. Na stanowisku nr 1 instaluję Windows z dużymi ikonami i naprawiam drukarkę. Zajęcia seniorów za dwa dni — musi działać od pierwszego dnia.',
          kwal: 'INF.02'
        },
        {
          day: 'Piątek',
          title: 'Serwer i backup',
          body: 'Strona zapisów już działa — sprawdzam obciążenie serwera i robię kopię danych uczestników. Informatyk utrzymuje infrastrukturę — nie projektuje formularza od zera.',
          kwal: 'INF.02 · INF.03'
        },
        {
          day: 'Po technikum',
          title: 'Gdzie możesz pracować?',
          body: 'Dział IT, serwis, administracja systemów — albo studia (informatyka).',
          isCta: true
        },
        {
          day: 'Piątek po południu',
          title: 'Cała sieć leży',
          body: 'Nagle nic nie łączy się z internetem — nie wygląda na błąd w kodzie. Sprawdzam router, switch, logi. Programista nie naprawi kabla w ścianie.',
          kwal: 'INF.02',
          isEmergency: true
        }
      ]
    },
    programista: {
      id: 'programista',
      label: 'Technik programista',
      tagline: 'Od szkicu ekranu do działającej apki.',
      symbol: '—',
      kwal: 'INF.03, INF.04',
      link: '../html/06_technikum_programista.html',
      weekSlides: [
        {
          day: 'Wtorek',
          title: 'Szkic formularza',
          body: 'Po spotkaniu z nauczycielem ustalam wymagania: zapis na zajęcia — termin, imię, telefon, duża czcionka. Rysuję wireframe: co senior widzi na ekranie, zanim napiszę pierwszą linijkę kodu.',
          kwal: 'INF.04'
        },
        {
          day: 'Środa',
          title: 'Strona zapisów',
          body: 'Programuję formularz w przeglądarce i łączę z bazą terminów. Informatyk później postawi to na serwerze — ja buduję logikę i wygląd.',
          kwal: 'INF.03 · INF.04'
        },
        {
          day: 'Czwartek',
          title: 'Prośba o apkę',
          body: 'Seniorzy: „A na telefon?”. To niespodziewane rozszerzenie — robię prosty harmonogram i przypomnienie. Nie router, nie audyt — nowe oprogramowanie.',
          kwal: 'INF.03 · INF.04'
        },
        {
          day: 'Piątek',
          title: 'Przycisk milczy',
          body: 'Turniej za tydzień. Uczniowie nie mogą dokończyć zapisu drużyny — „Wyślij” nie reaguje. Szukam błędu w kodzie i bazie, nie w Wi‑Fi. Programista tworzy oprogramowanie — nie instaluje Windowsa.',
          kwal: 'INF.04'
        },
        {
          day: 'Po technikum',
          title: 'Gdzie możesz pracować?',
          body: 'Junior programista, tester, firmy IT, start-upy — albo studia (informatyka, inżynieria oprogramowania).',
          isCta: true
        },
        {
          day: 'Po audycie',
          title: 'Poprawka po raporcie',
          body: 'Cyber znalazł, że widać cudze dane w zapisach. Wdrażam poprawkę w kodzie — on opisuje ryzyko, ja zamykam lukę. Razem, bo to dwa różne zadania.',
          kwal: 'INF.04 · INF.12',
          isEmergency: true
        }
      ]
    },
    cyber: {
      id: 'cyber',
      label: 'Technik cyberbezpieczeństwa',
      tagline: 'Chroń dane seniorów — zanim ktoś je ukradnie.',
      symbol: '351304',
      kwal: 'INF.11, INF.12',
      link: '../html/06_technikum_cyberbezpieczenstwo.html',
      weekSlides: [
        {
          day: 'Wtorek',
          title: 'Checklista audytu',
          body: 'Po spotkaniu przygotowuję listę kontrolną: sieć, serwer, formularz zapisów, hasła. Programista sprawdza, czy działa — ja, czy nie ma dziur, zanim wpuszczamy seniorów.',
          kwal: 'INF.11'
        },
        {
          day: 'Środa',
          title: 'Test formularza',
          body: 'Próbuję „włamać się” do systemu zapisów jak intruz — czy widać cudze dane? Zapisuję, co trzeba poprawić przed startem zajęć.',
          kwal: 'INF.12'
        },
        {
          day: 'Czwartek',
          title: 'Telefon od seniora',
          body: 'Nagle: senior dzwoni — mail „Zwrot opłaty za kurs — podaj PESEL i konto”. To może być phishing. Analizuję, zabezpieczam konto, tłumaczę spokojnie, co robić. Samo „nie klikaj” to za mało.',
          kwal: 'INF.11'
        },
        {
          day: 'Piątek',
          title: 'Raport i podsumowanie',
          body: 'Składam wniosek dla dyrekcji: co poprawić przed otwarciem. Cyber zapobiega i analizuje — nie montuje gniazdek ani nie pisze formularza od zera.',
          kwal: 'INF.11 · INF.12'
        },
        {
          day: 'Po technikum',
          title: 'Gdzie możesz pracować?',
          body: 'SOC, audyty, bezpieczeństwo aplikacji — albo studia (cyberbezpieczeństwo).',
          isCta: true
        },
        {
          day: 'Po poprawce',
          title: 'Ponowny test',
          body: 'Programista zamknął lukę w kodzie. Sprawdzam jeszcze raz — czy naprawdę nie widać cudzych danych. Bez tego seniorów nie wpuszczamy.',
          kwal: 'INF.12',
          isEmergency: true
        }
      ]
    }
  };

  var ORDER = ['elektryk', 'informatyk', 'programista', 'cyber'];

  var state = {
    profession: 'elektryk',
    slideIndex: 0
  };

  var el = {};

  function getProf() {
    return PROFESSIONS[state.profession];
  }

  function getSlides() {
    return [SHARED_SLIDE].concat(getProf().weekSlides);
  }

  function renderTabs() {
    el.tabs.innerHTML = '';
    ORDER.forEach(function (id) {
      var p = PROFESSIONS[id];
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dz-tab' + (id === state.profession ? ' active' : '');
      btn.textContent = p.label.replace('Technik ', '');
      btn.setAttribute('aria-selected', id === state.profession ? 'true' : 'false');
      btn.addEventListener('click', function () {
        selectProfession(id);
      });
      el.tabs.appendChild(btn);
    });
  }

  function renderSlide() {
    var prof = getProf();
    var slides = getSlides();
    var slide = slides[state.slideIndex];
    var total = slides.length;
    var emergencyIndex = total - 1;
    var ctaIndex = total - 2;

    if (slide.isShared) {
      el.profTitle.textContent = 'Cztery kierunki, jeden projekt';
      el.profTagline.textContent = 'Wspólne spotkanie';
      el.profMeta.textContent = 'Sala z budżetu obywatelskiego — seniorzy i turniej';
      el.sharedNote.hidden = false;
    } else {
      el.profTitle.textContent = prof.label;
      el.profTagline.textContent = prof.tagline;
      el.profMeta.textContent = prof.symbol + ' · ' + prof.kwal;
      el.sharedNote.hidden = true;
    }

    el.slideDay.textContent = slide.day;
    el.slideDay.className = 'dz-slide-day';
    if (slide.isShared) el.slideDay.className += ' is-shared';
    if (slide.isEmergency) el.slideDay.className += ' is-emergency';

    el.emergencyNote.hidden = !slide.isEmergency;

    el.slideTitle.textContent = slide.title;

    if (slide.bodyHtml) {
      el.slideBody.innerHTML = slide.bodyHtml;
    } else {
      el.slideBody.textContent = slide.body;
    }

    if (slide.kwal && !slide.isCta && !slide.isShared) {
      el.slideKwal.textContent = slide.kwal;
      el.slideKwal.hidden = false;
    } else {
      el.slideKwal.hidden = true;
    }

    if (slide.isCta) {
      el.slideCta.href = prof.link;
      el.slideCta.textContent = 'Pełny opis: ' + prof.label;
      el.slideCta.hidden = false;
    } else {
      el.slideCta.hidden = true;
    }

    el.counter.textContent = (state.slideIndex + 1) + ' / ' + total;
    el.btnPrev.disabled = state.slideIndex === 0;
    el.btnNext.disabled = state.slideIndex === total - 1;

    if (state.slideIndex === 0) {
      el.btnNext.textContent = 'Tydzień tego zawodu →';
    } else if (state.slideIndex === ctaIndex - 1) {
      el.btnNext.textContent = 'Zobacz perspektywy →';
    } else if (state.slideIndex === ctaIndex) {
      el.btnNext.textContent = 'Co jeszcze mogło pójść nie tak? →';
    } else {
      el.btnNext.textContent = 'Dalej →';
    }

    el.dots.innerHTML = '';
    slides.forEach(function (s, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      var dotClass = 'dz-dot' + (i === state.slideIndex ? ' active' : '');
      if (i === 0) dotClass += ' is-shared';
      if (s.isEmergency) dotClass += ' is-emergency';
      dot.className = dotClass;
      dot.setAttribute('aria-label', s.isShared ? 'Spotkanie zespołu' : (s.isEmergency ? 'Slajd awaryjny' : 'Slajd ' + (i + 1)));
      dot.addEventListener('click', function () {
        state.slideIndex = i;
        renderSlide();
      });
      el.dots.appendChild(dot);
    });

    var label = slide.isShared ? 'Spotkanie zespołu' : prof.label;
    el.carousel.setAttribute('aria-label', label + ', slajd ' + (state.slideIndex + 1) + ' z ' + total);

    el.jumpEmergency.hidden = state.slideIndex === emergencyIndex;
  }

  function selectProfession(id) {
    state.profession = id;
    renderTabs();
    renderSlide();
  }

  function jumpToEmergency() {
    state.slideIndex = getSlides().length - 1;
    renderSlide();
  }

  function init() {
    el = {
      tabs: $('dz-tabs'),
      carousel: $('dz-carousel'),
      profTitle: $('dz-prof-title'),
      profTagline: $('dz-prof-tagline'),
      profMeta: $('dz-prof-meta'),
      sharedNote: $('dz-shared-note'),
      slideDay: $('dz-slide-day'),
      slideTitle: $('dz-slide-title'),
      slideBody: $('dz-slide-body'),
      slideKwal: $('dz-slide-kwal'),
      slideCta: $('dz-slide-cta'),
      emergencyNote: $('dz-emergency-note'),
      counter: $('dz-counter'),
      dots: $('dz-dots'),
      btnPrev: $('dz-btn-prev'),
      btnNext: $('dz-btn-next'),
      jumpEmergency: $('dz-jump-emergency')
    };

    el.btnPrev.addEventListener('click', function () {
      if (state.slideIndex > 0) {
        state.slideIndex--;
        renderSlide();
      }
    });

    el.btnNext.addEventListener('click', function () {
      if (state.slideIndex < getSlides().length - 1) {
        state.slideIndex++;
        renderSlide();
      }
    });

    el.jumpEmergency.addEventListener('click', jumpToEmergency);

    var touchStartX = 0;
    el.carousel.addEventListener('touchstart', function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    el.carousel.addEventListener('touchend', function (e) {
      var diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) < 50) return;
      if (diff < 0 && !el.btnNext.disabled) el.btnNext.click();
      if (diff > 0 && !el.btnPrev.disabled) el.btnPrev.click();
    }, { passive: true });

    renderTabs();
    renderSlide();
  }

  function $(id) { return document.getElementById(id); }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
