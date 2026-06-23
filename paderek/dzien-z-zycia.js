(function () {
  'use strict';

  var SHARED_SLIDE = {
    day: 'Poniedziałek — wszyscy',
    title: 'Spotkanie zespołu',
    isShared: true,
    bodyHtml:
      '<p>Szkoła organizuje <strong>wycieczkę klasową</strong> — 3 dni, 45 uczniów. Zanim zaczniemy, spotykamy się i ustalamy <strong>plan całości</strong>. Potem dzielimy zadania:</p>' +
      '<ul class="dz-tasks">' +
      '<li><strong>Technik organizacji turystyki</strong> — program, rezerwacje, kontakt z rodzicami</li>' +
      '<li><strong>Technik logistyk</strong> — magazyn wyprawki, transport, dokumenty przewozowe</li>' +
      '<li><strong>Technik ekonomista</strong> — budżet, składki, umowy i faktury</li>' +
      '<li><strong>Technik informatyk</strong> — strona zapisów online</li>' +
      '</ul>' +
      '<p>Bez planu łatwo coś pominąć albo przekroczyć budżet. Teraz każdy wie, <strong>co robi w tym tygodniu</strong> — i z kim się skontaktować.</p>'
  };

  var PROFESSIONS = {
    logistyk: {
      id: 'logistyk',
      label: 'Technik logistyk',
      tagline: 'Gdzie są rzeczy i jak jadą.',
      symbol: '333107',
      kwal: 'SPL.01, SPL.04',
      link: 'index.html#technik-logistyk',
      weekSlides: [
        {
          day: 'Wtorek',
          title: 'Magazyn przed wyjazdem',
          body: 'Po spotkaniu sprawdzam stany: plecaki, apteczki, identyfikatory. Brakuje 10 plecaków — zamawiam uzupełnienie i notuję w systemie magazynowym.',
          kwal: 'SPL.01'
        },
        {
          day: 'Środa',
          title: 'Organizacja autokaru',
          body: '45 uczniów — jeden autokar czy dwa? Ustalam trasę, czas przejazdu i przygotowuję list przewozowy. Kontaktuję się z przewoźnikiem.',
          kwal: 'SPL.04'
        },
        {
          day: 'Czwartek',
          title: 'Wydanie wyprawki',
          body: 'Uczniowie odbierają plecaki i apteczki. Pilnuję kolejki i aktualizuję stany — kto co wziął, żeby przed wyjazdem wszystko się zgadzało.',
          kwal: 'SPL.01'
        },
        {
          day: 'Piątek',
          title: 'Dokumenty transportowe',
          body: 'Porządkuję umowę z przewoźnikiem i dokumenty na poniedziałek. Logistyk pilnuje rzeczy i transportu — program wycieczki układa turystyk.',
          kwal: 'SPL.04'
        },
        {
          day: 'Po technikum',
          title: 'Gdzie możesz pracować?',
          body: 'Magazyny, centra logistyczne, spedycja, firmy transportowe — albo studia (logistyka).',
          isCta: true
        }
      ]
    },
    turystyk: {
      id: 'turystyk',
      label: 'Technik organizacji turystyki',
      tagline: 'Planujesz podróże i obsługujesz ludzi.',
      symbol: '422104',
      kwal: 'HGT.07, HGT.08',
      link: 'index.html#technik-turystyka',
      weekSlides: [
        {
          day: 'Wtorek',
          title: 'Program 3 dni',
          body: 'Po spotkaniu układam program wycieczki: co zwiedzamy, gdzie śpimy, jakie atrakcje. Przygotowuję dwie wersje — tańszą i rozszerzoną — do decyzji dyrekcji.',
          kwal: 'HGT.07'
        },
        {
          day: 'Środa',
          title: 'Rezerwacja noclegu',
          body: 'Dzwonię do hotelu, pytam o ceny dla 45 osób. Potwierdzam wstępną rezerwację i przekazuję koszty ekonomiście — on sprawdzi, czy budżet się spina.',
          kwal: 'HGT.07'
        },
        {
          day: 'Czwartek',
          title: 'Rozmowa z rodzicem',
          body: 'Rodzic pyta o zapisy i alergie dziecka. Wyjaśniam procedurę, termin składki i co zabrać — spokojna rozmowa z klientem, nie faktura.',
          kwal: 'HGT.08'
        },
        {
          day: 'Piątek',
          title: 'Materiały dla grupy',
          body: 'Przygotowuję plan wyjazdu, mapę trasy i listę kontaktów. Przekazuję informatykowi listę pól do formularza zapisów online.',
          kwal: 'HGT.07'
        },
        {
          day: 'Po technikum',
          title: 'Gdzie możesz pracować?',
          body: 'Biura podróży, hotele, eventy, turystyka — albo studia (turystyka, rekreacja).',
          isCta: true
        }
      ]
    },
    ekonomista: {
      id: 'ekonomista',
      label: 'Technik ekonomista',
      tagline: 'Pieniądze, dokumenty i przepisy.',
      symbol: '331403',
      kwal: 'EKA.04, EKA.05',
      link: 'index.html#technik-ekonomista',
      weekSlides: [
        {
          day: 'Wtorek',
          title: 'Kalkulacja kosztów',
          body: 'Po spotkaniu liczę: ile wycieczka będzie kosztować na jednego ucznia. Dyrektor pyta, czy szkoła wyrobi się ze składkami rodziców.',
          kwal: 'EKA.04'
        },
        {
          day: 'Środa',
          title: 'Plan składek',
          body: 'Dzielę koszty na raty i przygotowuję harmonogram wpłat dla rodziców. Wysyłam zestawienie do sekretariatu — kto, ile i do kiedy.',
          kwal: 'EKA.04'
        },
        {
          day: 'Czwartek',
          title: 'Umowa z przewoźnikiem',
          body: 'Logistyk podał wycenę autokaru — przygotowuję projekt umowy i fakturę pro forma. Stosuję przepisy i wzory dokumentacji szkoły.',
          kwal: 'EKA.04'
        },
        {
          day: 'Piątek',
          title: 'Kto już wpłacił?',
          body: 'Porównuję listę wpłat ze składkami: kto zapłacił, kto zalega. Ekonomista prowadzi finanse i dokumenty — nie programuje stron ani nie układa trasy.',
          kwal: 'EKA.05'
        },
        {
          day: 'Po technikum',
          title: 'Gdzie możesz pracować?',
          body: 'Biura rachunkowe, dział kadr, administracja firm — albo studia (ekonomia, finanse).',
          isCta: true
        }
      ]
    },
    informatyk: {
      id: 'informatyk',
      label: 'Technik informatyk',
      tagline: 'Sieć, sprzęt, strony i systemy.',
      symbol: '351203',
      kwal: 'INF.02, INF.03',
      link: 'index.html#technik-informatyk',
      weekSlides: [
        {
          day: 'Wtorek',
          title: 'Projekt formularza',
          body: 'Po spotkaniu ustalam z turystykiem pola formularza: alergie, zgody rodziców, dane kontaktowe. Najpierw projekt wymagań — potem kod.',
          kwal: 'INF.03'
        },
        {
          day: 'Środa',
          title: 'Strona zapisów',
          body: 'Buduję stronę z bazą uczestników: kto jedzie, kto się wypisał. Turystyk będzie z niej korzystać — ja ją tworzę i utrzymuję.',
          kwal: 'INF.03'
        },
        {
          day: 'Czwartek',
          title: 'Test i poprawki',
          body: 'Sprawdzam formularz na telefonie i komputerze — czy wszystkie pola działają. Poprawiam błąd walidacji zgłoszony przez nauczyciela.',
          kwal: 'INF.03'
        },
        {
          day: 'Piątek',
          title: 'Publikacja zapisów',
          body: 'Uruchamiam zapisy na stronie szkoły i ustawiam licznik miejsc. Informatyk dba o systemy IT — nie prowadzi magazynu ani budżetu.',
          kwal: 'INF.02 · INF.03'
        },
        {
          day: 'Po technikum',
          title: 'Gdzie możesz pracować?',
          body: 'Dział IT, serwis komputerowy, administracja systemów — albo studia (informatyka).',
          isCta: true
        }
      ]
    }
  };

  var ORDER = ['logistyk', 'turystyk', 'ekonomista', 'informatyk'];

  var state = {
    profession: 'logistyk',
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

    if (slide.isShared) {
      el.profTitle.textContent = 'Cztery zawody, jeden projekt';
      el.profTagline.textContent = 'Wspólne spotkanie';
      el.profMeta.textContent = 'Wycieczka klasowa — 3 dni, 45 uczniów';
      el.sharedNote.hidden = false;
    } else {
      el.profTitle.textContent = prof.label;
      el.profTagline.textContent = prof.tagline;
      el.profMeta.textContent = prof.symbol + ' · ' + prof.kwal;
      el.sharedNote.hidden = true;
    }

    el.slideDay.textContent = slide.day;
    el.slideDay.className = 'dz-slide-day' + (slide.isShared ? ' is-shared' : '');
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

    if (state.slideIndex === total - 1) {
      el.btnNext.disabled = true;
      el.btnNext.textContent = 'Dalej →';
    } else if (state.slideIndex === 0) {
      el.btnNext.disabled = false;
      el.btnNext.textContent = 'Tydzień tego zawodu →';
    } else if (state.slideIndex === total - 2) {
      el.btnNext.disabled = false;
      el.btnNext.textContent = 'Zobacz perspektywy →';
    } else {
      el.btnNext.disabled = false;
      el.btnNext.textContent = 'Dalej →';
    }

    el.dots.innerHTML = '';
    slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dz-dot' + (i === state.slideIndex ? ' active' : '') + (i === 0 ? ' is-shared' : '');
      dot.setAttribute('aria-label', 'Slajd ' + (i + 1));
      dot.addEventListener('click', function () {
        state.slideIndex = i;
        renderSlide();
      });
      el.dots.appendChild(dot);
    });

    var label = slide.isShared ? 'Spotkanie zespołu' : prof.label;
    el.carousel.setAttribute('aria-label', label + ', slajd ' + (state.slideIndex + 1) + ' z ' + total);
  }

  function selectProfession(id) {
    state.profession = id;
    renderTabs();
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
      counter: $('dz-counter'),
      dots: $('dz-dots'),
      btnPrev: $('dz-btn-prev'),
      btnNext: $('dz-btn-next')
    };

    el.btnPrev.addEventListener('click', function () {
      if (state.slideIndex > 0) {
        state.slideIndex--;
        renderSlide();
      }
    });

    el.btnNext.addEventListener('click', function () {
      var slides = getSlides();
      if (state.slideIndex < slides.length - 1) {
        state.slideIndex++;
        renderSlide();
      }
    });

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
