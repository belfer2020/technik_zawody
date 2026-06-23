(function () {
  'use strict';

  var ROLES = {
    logistyk: 'Technik logistyk',
    turystyk: 'Technik organizacji turystyki',
    ekonomista: 'Technik ekonomista',
    informatyk: 'Technik informatyk',
    plan: null
  };

  var MORE_ABOUT = {
    logistyk: 'Przyjmuje, przechowuje i wydaje towary z magazynu; organizuje transport (SPL.01, SPL.04). Po technikum: magazyny, centra logistyczne, spedycja, studia (logistyka).',
    turystyk: 'Projektuje imprezy turystyczne, rezerwuje usługi, obsługuje klientów (HGT.07, HGT.08). Po technikum: biura podróży, eventy, studia (turystyka).',
    ekonomista: 'Budżet, dokumentacja, kadry, finanse i rozliczenia (EKA.04, EKA.05). Po technikum: księgowość, HR, administracja, studia.',
    informatyk: 'Sieć, sprzęt, serwery (INF.02); strony i systemy zapisów (INF.03). Po technikum: dział IT, serwis, studia (informatyka).'
  };

  var REFLECTION = '<p><strong>Zastanów się:</strong> Które zadania brzmiały <strong>najciekawiej</strong>? To nie jest test — nie ma jednej dobrej odpowiedzi. Na <strong>Dniach Otwartych</strong> możesz porozmawiać z doradcą i zobaczyć pracownie szkolne.</p>';

  var STEPS_WYCIECZKA = {
    1: {
      phase: 0,
      situation: 'Za miesiąc <strong>wycieczka klasowa</strong> — 3 dni, 45 uczniów. Trzeba nocleg, transport, zapisy rodziców, składki. Od czego sensownie zacząć?',
      options: [
        { id: 'a', label: 'Od razu wynajmujemy autokar — największy', correct: false, role: 'logistyk' },
        { id: 'b', label: 'Od planu: oferta, transport, zapasy, finanse, system zapisów', correct: true, role: 'plan' },
        { id: 'c', label: 'Od strony internetowej z zapisami', correct: false, role: 'informatyk' }
      ],
      feedback: {
        a: '<p>Autokar jest potrzebny, ale najpierw trzeba wiedzieć <strong>program, budżet i zapisy</strong>. Zacznijmy od planu całości.</p>',
        b: '<p>Dobrze. Wycieczka potrzebuje <strong>oferty</strong> (technik organizacji turystyki), <strong>transportu i magazynu</strong> (logistyk), <strong>budżetu</strong> (ekonomista) i <strong>systemu zapisów</strong> (informatyk). Bez planu łatwo coś pominąć albo przekroczyć budżet.</p>',
        c: '<p>Strona zapisów jest ważna, ale najpierw trzeba wiedzieć <strong>co organizujemy i za ile</strong>. Zacznijmy od planu.</p>'
      }
    },
    2: {
      phase: 1,
      situation: 'Trzeba ułożyć <strong>program 3 dni</strong> — co zwiedzamy, gdzie śpimy, jakie atrakcje. Rezerwacja noclegu u hotelu. Kogo wołamy?',
      options: [
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: true, role: 'turystyk' },
        { id: 'logistyk', label: 'Technik logistyk', correct: false, role: 'logistyk' },
        { id: 'ekonomista', label: 'Technik ekonomista', correct: false, role: 'ekonomista' }
      ],
      feedback: {
        turystyk: '<p><strong>Technik organizacji turystyki</strong> <strong>projektuje imprezę</strong> — program, trasa, rezerwacje u hotelu (HGT.07). Logistyk zajmie się autokarem i magazynem — to inna rola.</p>',
        logistyk: '<p>Logistyk organizuje <strong>transport i magazyn</strong> — nie układa programu zwiedzania dla turystów.</p>',
        ekonomista: '<p>Ekonomista policzy <strong>koszty</strong>, gdy będzie oferta — najpierw trzeba wiedzieć, <em>co</em> organizujemy.</p>'
      },
      moreRole: 'turystyk'
    },
    3: {
      phase: 3,
      situation: 'Dyrektor: <em>„Ile kosztuje wycieczka na ucznia? Czy szkoła się wyrobi ze składkami?”</em> Kogo prosimy?',
      options: [
        { id: 'ekonomista', label: 'Technik ekonomista', correct: true, role: 'ekonomista' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' },
        { id: 'logistyk', label: 'Technik logistyk', correct: false, role: 'logistyk' }
      ],
      feedback: {
        ekonomista: '<p><strong>Technik ekonomista</strong> sporządza <strong>biznesplan i kalkulację</strong> — czy budżet się spina, jakie składki zbierać (EKA.04). Technik organizacji turystyki zna ceny hotelu, ale <strong>finanse całej szkoły</strong> to ekonomista.</p>',
        turystyk: '<p>Technik organizacji turystyki kalkuluje <strong>ofertę dla klienta</strong> — ale czy szkoła <strong>może sobie pozwolić</strong> na wyjazd, ocenia ekonomista.</p>',
        logistyk: '<p>Logistyk liczy koszty <strong>transportu</strong> — ale cały <strong>budżet wycieczki</strong> prowadzi ekonomista.</p>'
      },
      moreRole: 'ekonomista'
    },
    4: {
      phase: 2,
      situation: 'Każdy uczeń dostaje <strong>plecak szkolny, apteczkę, identyfikator</strong>. Trzeba sprawdzić stany w magazynie i przygotować wydanie przed wyjazdem. Kogo wołamy?',
      options: [
        { id: 'logistyk', label: 'Technik logistyk', correct: true, role: 'logistyk' },
        { id: 'ekonomista', label: 'Technik ekonomista', correct: false, role: 'ekonomista' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' }
      ],
      feedback: {
        logistyk: '<p><strong>Technik logistyk</strong> <strong>przyjmuje, przechowuje i wydaje</strong> towary z magazynu, pilnuje zapasów (SPL.01). To fizyczna praca z rzeczami — nie księgowość.</p>',
        ekonomista: '<p>Ekonomista ewidencjonuje majątek w <strong>dokumentacji finansowej</strong> — ale <strong>fizyczny magazyn</strong> to logistyk.</p>',
        turystyk: '<p>Technik organizacji turystyki planuje <strong>program wyjazdu</strong> — nie pilnuje stanów w magazynie szkoły.</p>'
      },
      moreRole: 'logistyk'
    },
    5: {
      phase: 2,
      situation: '45 uczniów — <strong>jeden autokar czy dwa</strong>? Trasa, czas przejazdu, <strong>list przewozowy</strong>, umowa z przewoźnikiem. Kogo wołamy?',
      options: [
        { id: 'logistyk', label: 'Technik logistyk', correct: true, role: 'logistyk' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' }
      ],
      feedback: {
        logistyk: '<p><strong>Technik logistyk</strong> <strong>planuje i organizuje transport</strong> — wybór pojazdu, trasa, dokumenty przewozowe (SPL.04). Technik organizacji turystyki rezerwuje hotel — nie prowadzi dokumentacji transportowej.</p>',
        turystyk: '<p>Technik organizacji turystyki może <strong>zamówić</strong> autokar w pakiecie — ale <strong>organizacja transportu</strong> (trasa, listy) to logistyk.</p>',
        informatyk: '<p>Informatyk buduje <strong>system zapisów</strong> — nie wybiera autokaru ani nie sporządza list przewozowych.</p>'
      },
      feedbackShort: {
        logistyk: '<p><strong>Technik logistyk</strong> planuje transport i dokumenty przewozowe (SPL.04).</p><p><em>Technik organizacji turystyki rezerwuje hotel — logistyk organizuje autokar i dokumenty przewozowe.</em></p>',
        turystyk: '<p>Technik organizacji turystyki rezerwuje usługi w pakiecie — ale <strong>organizacja transportu</strong> to logistyk.</p>',
        informatyk: '<p>To zadanie <strong>logistyka</strong>, nie informatyka.</p>'
      },
      moreRole: 'logistyk'
    },
    6: {
      phase: 4,
      situation: 'Rodzice chcą <strong>zapisywać dzieci przez internet</strong>. Od czego zacząć budowę systemu?',
      options: [
        { id: 'a', label: 'Od razu kod, bez planu', correct: false, role: 'informatyk' },
        { id: 'b', label: 'Od projektu — jakie dane zbierać, jak działa formularz — potem strona i baza', correct: true, role: 'informatyk' },
        { id: 'c', label: 'Od kupna gotowego szablonu bez testów', correct: false, role: 'informatyk' }
      ],
      feedback: {
        a: '<p>Bez planu łatwo o błędy — brak ważnych pól alergii czy zgód rodziców. Najpierw <strong>projekt</strong>, potem kod.</p>',
        b: '<p><strong>Technik informatyk</strong> najpierw <strong>projektuje</strong> system (INF.03): jakie pola w formularzu, jak przechowywać dane — potem buduje stronę. Technik organizacji turystyki powie, <em>jakie</em> dane są potrzebne.</p>',
        c: '<p>Gotowy szablon bez testów to ryzyko błędów. Najpierw <strong>projekt</strong> wymagań — potem realizacja.</p>'
      },
      moreRole: 'informatyk'
    },
    7: {
      phase: 4,
      situation: 'Mamy projekt formularza. Trzeba <strong>stronę zapisów</strong> z bazą uczestników — kto jedzie, alergie, zgody rodziców. Kto to robi?',
      situationShort: 'Rodzice mają się <strong>zapisywać przez internet</strong> — formularz, baza uczestników. Kto <strong>tworzy</strong> ten system?',
      options: [
        { id: 'informatyk', label: 'Technik informatyk', correct: true, role: 'informatyk' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' },
        { id: 'ekonomista', label: 'Technik ekonomista', correct: false, role: 'ekonomista' }
      ],
      feedback: {
        informatyk: '<p><strong>Technik informatyk</strong> <strong>tworzy stronę i bazę danych</strong> (INF.03). Technik organizacji turystyki <strong>korzysta</strong> z systemu — nie programuje formularzy.</p>',
        turystyk: '<p>Technik organizacji turystyki obsługuje klienta i wprowadza rezerwacje — <strong>budowa systemu</strong> to informatyk.</p>',
        ekonomista: '<p>Ekonomista prowadzi <strong>dokumentację finansową</strong> — nie programuje stron internetowych.</p>'
      },
      feedbackShort: {
        informatyk: '<p><strong>Technik informatyk</strong> tworzy stronę zapisów i bazę danych (INF.03).</p><p><em>Technik organizacji turystyki korzysta z systemu — informatyk go buduje i utrzymuje.</em></p>',
        turystyk: '<p>Technik organizacji turystyki <strong>korzysta</strong> z systemu rezerwacyjnego — <strong>buduje</strong> go informatyk.</p>',
        ekonomista: '<p>To zadanie <strong>informatyka</strong>, nie ekonomisty.</p>'
      },
      moreRole: 'informatyk'
    },
    8: {
      phase: 4,
      situation: 'W biurze podróży szkoły <strong>nie działa Wi‑Fi</strong>, <strong>drukarka</strong> nie drukuje umów z hotelem. Kogo wołamy?',
      options: [
        { id: 'informatyk', label: 'Technik informatyk', correct: true, role: 'informatyk' },
        { id: 'logistyk', label: 'Technik logistyk', correct: false, role: 'logistyk' },
        { id: 'ekonomista', label: 'Technik ekonomista', correct: false, role: 'ekonomista' }
      ],
      feedback: {
        informatyk: '<p><strong>Technik informatyk</strong> naprawia <strong>sieć, drukarki i stanowiska</strong> (INF.02). To infrastruktura IT — nie magazyn ani faktury.</p>',
        logistyk: '<p>Logistyk pilnuje <strong>magazynu i transportu</strong> — nie naprawia routerów ani drukarek.</p>',
        ekonomista: '<p>Ekonomista prowadzi <strong>dokumenty finansowe</strong> — nie naprawia sprzętu IT.</p>'
      },
      moreRole: 'informatyk'
    },
    9: {
      phase: 3,
      situation: 'Wycieczka się odbyła. Są <strong>faktury od hotelu i przewoźnika</strong>, trzeba <strong>rozliczyć składki</strong> rodziców i zamknąć budżet wyjazdu. Kogo wołamy?',
      options: [
        { id: 'ekonomista', label: 'Technik ekonomista', correct: true, role: 'ekonomista' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' },
        { id: 'logistyk', label: 'Technik logistyk', correct: false, role: 'logistyk' }
      ],
      feedback: {
        ekonomista: '<p><strong>Technik ekonomista</strong> prowadzi <strong>rozliczenia finansowe</strong> z kontrahentami, ewidencję podatkową (EKA.05). Technik organizacji turystyki rozlicza imprezę z operatorem — ekonomista <strong>księguje</strong> to w finansach szkoły.</p>',
        turystyk: '<p>Technik organizacji turystyki <strong>rozlicza imprezę turystycznie</strong> (HGT.08) — ale <strong>faktury i budżet szkoły</strong> prowadzi ekonomista.</p>',
        logistyk: '<p>Logistyk dokumentuje <strong>transport</strong> — ale <strong>rozliczenie finansowe</strong> całej wycieczki to ekonomista.</p>'
      },
      moreRole: 'ekonomista'
    },
    10: {
      phase: 1,
      situation: 'Rodzic dzwoni: <em>„Dziecko zachorowało — chcę zwrot składki i wypisanie z listy”</em>. Kto <strong>pierwszy</strong> przejmuje sprawę?',
      options: [
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: true, role: 'turystyk' },
        { id: 'ekonomista', label: 'Technik ekonomista', correct: false, role: 'ekonomista' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' }
      ],
      feedback: {
        turystyk: '<p><strong>Technik organizacji turystyki</strong> <strong>obsługuje klienta</strong> — rezygnacja, zmiana rezerwacji (HGT.08). Ekonomista zrobi zwrot <strong>po</strong> decyzji i dokumentach.</p>',
        ekonomista: '<p>Zwrot finansowy to ekonomista — ale <strong>kontakt z rodzicem i procedura</strong> zaczyna technik organizacji turystyki.</p>',
        informatyk: '<p>Informatyk <strong>usuwa wpis</strong> w systemie po decyzji — ale <strong>obsługa rodzica</strong> to technik organizacji turystyki.</p>'
      },
      moreRole: 'turystyk'
    },
    11: {
      phase: 4,
      situation: 'Na stronie zapisów przez błąd widać był <strong>cudzy numer telefonu i adres</strong>. Co robimy?',
      options: [
        { id: 'a', label: 'Tylko informatyk', correct: false, role: 'informatyk' },
        { id: 'b', label: 'Informatyk + ekonomista — razem', correct: true, role: 'informatyk' },
        { id: 'c', label: 'Tylko technik organizacji turystyki', correct: false, role: 'turystyk' }
      ],
      feedback: {
        a: '<p>Informatyk naprawi błąd, ale <strong>procedury i przepisy</strong> dotyczące danych osobowych zna też ekonomista — lepiej <strong>oboje</strong>.</p>',
        b: '<p><strong>Informatyk</strong> <strong>naprawia błąd</strong> w systemie i zabezpiecza dane (INF.03). <strong>Ekonomista</strong> zna <strong>procedury i przepisy</strong> dokumentacji (EKA.04). Razem — bo to technika i prawo.</p>',
        c: '<p>Technik organizacji turystyki obsługuje klienta — ale <strong>naprawa systemu i procedury</strong> to informatyk + ekonomista.</p>'
      },
      moreRole: 'informatyk'
    },
    12: {
      phase: 2,
      situation: 'Rano wyjazdu: <strong>brakuje 10 plecaków</strong> w magazynie, autokar się spóźnia. Kogo wołamy <strong>w pierwszej kolejności</strong> przy braku sprzętu?',
      options: [
        { id: 'logistyk', label: 'Technik logistyk', correct: true, role: 'logistyk' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' },
        { id: 'ekonomista', label: 'Technik ekonomista', correct: false, role: 'ekonomista' }
      ],
      feedback: {
        logistyk: '<p><strong>Technik logistyk</strong> <strong>pilnuje zapasów i wydania</strong> z magazynu (SPL.01). Technik organizacji turystyki poinformuje uczniów — ale <strong>fizyczny brak plecaków</strong> rozwiązuje logistyk.</p>',
        turystyk: '<p>Technik organizacji turystyki dostosuje <strong>program i poinformuje uczniów</strong> — ale <strong>brak sprzętu w magazynie</strong> to najpierw logistyk.</p>',
        ekonomista: '<p>Ekonomista nie zajmuje się <strong>fizycznym magazynem</strong> — to logistyk.</p>'
      },
      moreRole: 'logistyk'
    }
  };

  var STEPS_FESTIWAL = {
    1: {
      phase: 0,
      situation: 'Szkoła dostała <strong>grant 30 000 zł</strong> na <strong>festiwal turystyczny regionu</strong> — 3 stoiska, goście z Niemiec, sprzedaż gadżetów. Za 6 tygodni start. Od czego zacząć?',
      options: [
        { id: 'a', label: 'Od razu zamawiamy gadżety — najwięcej, żeby się sprzedało', correct: false, role: 'logistyk' },
        { id: 'b', label: 'Od planu: budżet, program, magazyn, promocja, system zapisów', correct: true, role: 'plan' },
        { id: 'c', label: 'Od zaproszeń dla gości zagranicznych', correct: false, role: 'turystyk' }
      ],
      feedback: {
        a: '<p>Gadżety są potrzebne, ale najpierw trzeba wiedzieć <strong>budżet i program</strong>. Grant jest raz — zacznijmy od planu.</p>',
        b: '<p>Dobrze. Festiwal potrzebuje <strong>budżetu</strong> (ekonomista), <strong>programu i gości</strong> (technik organizacji turystyki), <strong>magazynu</strong> (logistyk) oraz <strong>strony zapisów</strong> (informatyk). Plan zapobiega przekroczeniu grantu.</p>',
        c: '<p>Zaproszenia są ważne, ale najpierw trzeba <strong>budżet i harmonogram</strong>. Zacznijmy od planu całości.</p>'
      }
    },
    2: {
      phase: 1,
      situation: '30 000 zł na: stoiska, catering, transport gości, promocję, gadżety, honoraria. Dyrektor: <em>„Czy wystarczy na wszystko?”</em> Kogo prosimy?',
      options: [
        { id: 'ekonomista', label: 'Technik ekonomista', correct: true, role: 'ekonomista' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' },
        { id: 'logistyk', label: 'Technik logistyk', correct: false, role: 'logistyk' }
      ],
      feedback: {
        ekonomista: '<p><strong>Technik ekonomista</strong> sporządza <strong>biznesplan</strong> i dzieli budżet na pozycje — czy grant się spina (EKA.04).</p>',
        turystyk: '<p>Technik organizacji turystyki zna koszty <strong>imprezy</strong> — ale <strong>finanse całego projektu</strong> prowadzi ekonomista.</p>',
        logistyk: '<p>Logistyk liczy koszty <strong>transportu i magazynu</strong> — ale <strong>cały budżet grantu</strong> to ekonomista.</p>'
      },
      feedbackShort: {
        ekonomista: '<p><strong>Technik ekonomista</strong> dzieli grant na pozycje i sprawdza, czy budżet się spina (EKA.04).</p><p><em>Technik organizacji turystyki zaplanuje program — ekonomista sprawdzi, czy grant wystarczy na wszystkie pozycje.</em></p>',
        turystyk: '<p>Technik organizacji turystyki zna koszty usług — ale <strong>podział grantu</strong> to ekonomista.</p>',
        logistyk: '<p>Logistyk wycenia transport — ale <strong>cały budżet</strong> prowadzi ekonomista.</p>'
      },
      moreRole: 'ekonomista'
    },
    3: {
      phase: 3,
      situation: 'Trzeba ułożyć <strong>program 2 dni</strong> — stoiska regionalne, pokazy, harmonogram, zaproszenia dla szkół partnerskich. Kogo wołamy?',
      options: [
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: true, role: 'turystyk' },
        { id: 'logistyk', label: 'Technik logistyk', correct: false, role: 'logistyk' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' }
      ],
      feedback: {
        turystyk: '<p><strong>Technik organizacji turystyki</strong> <strong>projektuje imprezę</strong> — program, harmonogram, kontrahenci (HGT.07). To organizacja wydarzenia — nie magazyn.</p>',
        logistyk: '<p>Logistyk organizuje <strong>magazyn i transport</strong> — nie układa programu festiwalu.</p>',
        informatyk: '<p>Informatyk zrobi <strong>stronę</strong> — ale program imprezy to technik organizacji turystyki.</p>'
      },
      moreRole: 'turystyk'
    },
    4: {
      phase: 3,
      situation: 'Przyjeżdża <strong>grupa z niemieckiej szkoły</strong> — trzeba programu w języku obcym, informacji o regionie, materiałów promocyjnych. Kogo wołamy?',
      situationShort: 'Trzeba <strong>programu imprezy</strong>, stoisk i obsługi <strong>gości z zagranicy</strong>. Kogo wołamy?',
      options: [
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: true, role: 'turystyk' },
        { id: 'ekonomista', label: 'Technik ekonomista', correct: false, role: 'ekonomista' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' }
      ],
      feedback: {
        turystyk: '<p><strong>Technik organizacji turystyki</strong> prowadzi <strong>informację turystyczną</strong> i promocję, obsługuje gości zagranicznych (HGT.07, HGT.08).</p>',
        ekonomista: '<p>Ekonomista prowadzi <strong>umowy i faktury</strong> — nie tworzy programów dla turystów.</p>',
        informatyk: '<p>Informatyk zrobi stronę — ale <strong>treść dla turystów</strong> to technik organizacji turystyki.</p>'
      },
      moreRole: 'turystyk'
    },
    5: {
      phase: 1,
      situation: 'Trzeba <strong>umowy z dostawcą cateringu</strong>, faktury pro forma, dokumentacja sprzedaży gadżetów. Kogo wołamy?',
      options: [
        { id: 'ekonomista', label: 'Technik ekonomista', correct: true, role: 'ekonomista' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' },
        { id: 'logistyk', label: 'Technik logistyk', correct: false, role: 'logistyk' }
      ],
      feedback: {
        ekonomista: '<p><strong>Technik ekonomista</strong> prowadzi <strong>dokumentację</strong> umów i sprzedaży, stosuje przepisy prawa (EKA.04). Technik organizacji turystyki zamawia catering — ekonomista <strong>prowadzi papiery</strong>.</p>',
        turystyk: '<p>Technik organizacji turystyki <strong>zamawia</strong> catering — ale <strong>umowy i faktury</strong> to ekonomista.</p>',
        logistyk: '<p>Logistyk dokumentuje <strong>magazyn</strong> — nie prowadzi umów z dostawcami.</p>'
      },
      moreRole: 'ekonomista'
    },
    6: {
      phase: 2,
      situation: 'Zamówiono <strong>500 gadżetów</strong> (koszulki, magnesy, przewodniki). Gdzie je przechować, jak <strong>ewidencjonować</strong> przyjęcie do magazynu szkoły?',
      options: [
        { id: 'logistyk', label: 'Technik logistyk', correct: true, role: 'logistyk' },
        { id: 'ekonomista', label: 'Technik ekonomista', correct: false, role: 'ekonomista' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' }
      ],
      feedback: {
        logistyk: '<p><strong>Technik logistyk</strong> <strong>przyjmuje towar do magazynu</strong>, pilnuje stanów i dokumentacji magazynowej (SPL.01). Ekonomista ewidencjonuje wartość w księgach — logistyk <strong>fizyczny magazyn</strong>.</p>',
        ekonomista: '<p>Ekonomista ewidencjonuje <strong>wartość w księgach</strong> — ale <strong>przyjęcie towaru do magazynu</strong> to logistyk.</p>',
        turystyk: '<p>Technik organizacji turystyki organizuje <strong>stoiska</strong> — nie prowadzi dokumentacji magazynowej.</p>'
      },
      feedbackShort: {
        logistyk: '<p><strong>Technik logistyk</strong> przyjmuje gadżety do magazynu i organizuje dostawy na stoiska (SPL.01).</p><p><em>Logistyk pilnuje magazynu — technik organizacji turystyki obsługuje gości na stoiskach.</em></p>',
        ekonomista: '<p>Ekonomista ewidencjonuje wartość — <strong>fizyczny magazyn</strong> to logistyk.</p>',
        turystyk: '<p>Technik organizacji turystyki prowadzi sprzedaż — <strong>magazyn</strong> to logistyk.</p>'
      },
      moreRole: 'logistyk'
    },
    7: {
      phase: 2,
      situation: '3 stoiska, różne godziny — trzeba <strong>planu wydawania</strong> gadżetów z magazynu na stoiska, uzupełniania w ciągu dnia. Kogo wołamy?',
      options: [
        { id: 'logistyk', label: 'Technik logistyk', correct: true, role: 'logistyk' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' }
      ],
      feedback: {
        logistyk: '<p><strong>Technik logistyk</strong> <strong>organizuje przepływ towarów</strong> — kiedy, ile, na które stoisko (SPL.01). Technik organizacji turystyki prowadzi sprzedaż — logistyk <strong>dostarcza zapasy</strong>.</p>',
        turystyk: '<p>Technik organizacji turystyki <strong>sprzedaje i obsługuje</strong> klientów — logistyk <strong>dostarcza towar</strong> na stoiska.</p>',
        informatyk: '<p>Informatyk administruje <strong>stroną</strong> — nie rotacją zapasów w magazynie.</p>'
      },
      moreRole: 'logistyk'
    },
    8: {
      phase: 2,
      situation: 'Niemiecka grupa jedzie <strong>autokarem z dworca</strong> — trasa, czas, miejsce wysiadki, dokumenty. Kogo wołamy?',
      options: [
        { id: 'logistyk', label: 'Technik logistyk', correct: true, role: 'logistyk' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' },
        { id: 'ekonomista', label: 'Technik ekonomista', correct: false, role: 'ekonomista' }
      ],
      feedback: {
        logistyk: '<p><strong>Technik logistyk</strong> <strong>planuje i dokumentuje transport</strong> (SPL.04). Technik organizacji turystyki wita gości na miejscu — <strong>organizacja przejazdu</strong> to logistyk.</p>',
        turystyk: '<p>Technik organizacji turystyki <strong>wita gości</strong> na festiwalu — <strong>trasa autokaru</strong> to logistyk.</p>',
        ekonomista: '<p>Ekonomista rozlicza <strong>fakturę od przewoźnika</strong> — ale organizacja przejazdu to logistyk.</p>'
      },
      moreRole: 'logistyk'
    },
    9: {
      phase: 4,
      situation: 'Potrzebna <strong>strona internetowa</strong> — program, mapa stoisk, <strong>zapisy wolontariuszy</strong>, formularz kontaktowy. Kto buduje?',
      situationShort: 'Potrzebna <strong>strona festiwalu</strong> z programem i <strong>zapisami wolontariuszy</strong>. Kto ją tworzy?',
      options: [
        { id: 'informatyk', label: 'Technik informatyk', correct: true, role: 'informatyk' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' },
        { id: 'ekonomista', label: 'Technik ekonomista', correct: false, role: 'ekonomista' }
      ],
      feedback: {
        informatyk: '<p><strong>Technik informatyk</strong> <strong>tworzy stronę i formularze</strong> z bazą danych (INF.03). Technik organizacji turystyki dostarcza treści — <strong>techniczna realizacja</strong> to informatyk.</p>',
        turystyk: '<p>Technik organizacji turystyki pisze <strong>teksty promocyjne</strong> — budowa strony to informatyk.</p>',
        ekonomista: '<p>Ekonomista nie <strong>programuje stron</strong> — to informatyk.</p>'
      },
      moreRole: 'informatyk'
    },
    10: {
      phase: 4,
      situation: 'W dniu festiwalu: <strong>projektor nie działa</strong>, <strong>Wi‑Fi na stoisku</strong> pada, tablet do płatności się zawiesza. Kogo wołamy?',
      options: [
        { id: 'informatyk', label: 'Technik informatyk', correct: true, role: 'informatyk' },
        { id: 'logistyk', label: 'Technik logistyk', correct: false, role: 'logistyk' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' }
      ],
      feedback: {
        informatyk: '<p><strong>Technik informatyk</strong> naprawia <strong>sprzęt i sieć</strong> na miejscu (INF.02). To awaria IT — nie brak gadżetów.</p>',
        logistyk: '<p>Logistyk dostarcza <strong>gadżety</strong> — nie naprawia projektorów ani Wi‑Fi.</p>',
        turystyk: '<p>Technik organizacji turystyki <strong>obsługuje gości</strong> — awaria sprzętu IT to informatyk.</p>'
      },
      moreRole: 'informatyk'
    },
    11: {
      phase: 4,
      situation: 'Trzeba <strong>opublikować harmonogram</strong> na stronie i zaktualizować licznik wolnych miejsc na zapisy. Kto <strong>technicznie</strong> aktualizuje witrynę?',
      options: [
        { id: 'informatyk', label: 'Technik informatyk', correct: true, role: 'informatyk' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' },
        { id: 'ekonomista', label: 'Technik ekonomista', correct: false, role: 'ekonomista' }
      ],
      feedback: {
        informatyk: '<p><strong>Informatyk</strong> <strong>administruje stroną</strong> i systemem zapisów (INF.03). Technik organizacji turystyki pisze teksty — <strong>publikacja i system</strong> to informatyk.</p>',
        turystyk: '<p>Technik organizacji turystyki robi <strong>marketing usług turystycznych</strong> — ale aktualizacja działającej strony to informatyk.</p>',
        ekonomista: '<p>Ekonomista nie <strong>administruje witryną</strong> — to informatyk.</p>'
      }
    },
    12: {
      phase: 3,
      situation: 'Gość z Niemiec pyta o <strong>zmianę programu</strong>, chce broszurę po angielsku, skarży się na kolejkę. Kogo wołamy?',
      options: [
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: true, role: 'turystyk' },
        { id: 'ekonomista', label: 'Technik ekonomista', correct: false, role: 'ekonomista' },
        { id: 'logistyk', label: 'Technik logistyk', correct: false, role: 'logistyk' }
      ],
      feedback: {
        turystyk: '<p><strong>Technik organizacji turystyki</strong> <strong>obsługuje klienta</strong> na miejscu — informacja, reklamacje, tłumaczenie (HGT.08).</p>',
        ekonomista: '<p>Ekonomista nie <strong>obsługuje turystów</strong> na stoisku — to technik organizacji turystyki.</p>',
        logistyk: '<p>Logistyk skraca <strong>kolejkę przy magazynie</strong> — ale obsługa gościa to technik organizacji turystyki.</p>'
      },
      moreRole: 'turystyk'
    },
    13: {
      phase: 1,
      situation: 'Festiwal się skończył. Są <strong>faktury</strong>, <strong>utarg ze sprzedaży gadżetów</strong>, rozliczenie z wolontariuszami. Kogo wołamy?',
      options: [
        { id: 'ekonomista', label: 'Technik ekonomista', correct: true, role: 'ekonomista' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' },
        { id: 'logistyk', label: 'Technik logistyk', correct: false, role: 'logistyk' }
      ],
      feedback: {
        ekonomista: '<p><strong>Technik ekonomista</strong> <strong>rozlicza finansowo</strong> projekt — faktury, podatki, zamknięcie budżetu grantu (EKA.05).</p>',
        turystyk: '<p>Technik organizacji turystyki rozlicza <strong>imprezę z operatorami</strong> — ale <strong>księgowanie w szkole</strong> to ekonomista.</p>',
        logistyk: '<p>Logistyk zamyka <strong>dokumentację magazynową</strong> — ale <strong>finanse grantu</strong> to ekonomista.</p>'
      },
      moreRole: 'ekonomista'
    },
    14: {
      phase: 3,
      situation: 'Na stronie przez pomyłkę <strong>koszulka kosztuje 5 zł zamiast 25 zł</strong>. Już 20 osób zamówiło. Co robimy?',
      options: [
        { id: 'a', label: 'Tylko informatyk', correct: false, role: 'informatyk' },
        { id: 'b', label: 'Technik organizacji turystyki + informatyk — razem', correct: true, role: 'turystyk' },
        { id: 'c', label: 'Tylko ekonomista', correct: false, role: 'ekonomista' }
      ],
      feedback: {
        a: '<p>Informatyk poprawi cenę — ale <strong>kontakt z klientami</strong> i procedura to też technik organizacji turystyki. Lepiej <strong>oboje</strong>.</p>',
        b: '<p><strong>Technik organizacji turystyki</strong> <strong>kontaktuje klientów</strong> i decyduje o procedurze (HGT.08). <strong>Informatyk</strong> <strong>poprawia cenę</strong> w systemie (INF.03). Razem — obsługa i technika.</p>',
        c: '<p>Ekonomista rozliczy <strong>skutk finansowy</strong> — ale najpierw technik organizacji turystyki + informatyk naprawiają sytuację z klientami.</p>'
      },
      moreRole: 'turystyk'
    },
    15: {
      phase: 2,
      situation: 'Na stoisku 2 <strong>skończyły się koszulki rozmiar M</strong> — w magazynie zostały tylko L. Kogo wołamy?',
      options: [
        { id: 'logistyk', label: 'Technik logistyk', correct: true, role: 'logistyk' },
        { id: 'turystyk', label: 'Technik organizacji turystyki', correct: false, role: 'turystyk' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' }
      ],
      feedback: {
        logistyk: '<p><strong>Technik logistyk</strong> <strong>sprawdza magazyn</strong> i organizuje doprowadzenie zapasów na stoisko (SPL.01). Technik organizacji turystyki poinformuje klientów — ale <strong>fizyczny brak towaru</strong> to logistyk.</p>',
        turystyk: '<p>Technik organizacji turystyki <strong>poinformuje klientów</strong> o braku rozmiaru — ale <strong>magazyn</strong> to logistyk.</p>',
        informatyk: '<p>Informatyk zaktualizuje <strong>stan na stronie</strong> po decyzji — ale <strong>fizyczny magazyn</strong> to logistyk.</p>'
      },
      moreRole: 'logistyk'
    }
  };

  var VARIANTS = {
    wycieczka: {
      id: 'wycieczka',
      label: 'Wycieczka klasowa',
      subtitle: 'Organizujemy wycieczkę klasową — 3 dni, 45 uczniów. Sprawdź, kto w czym pomoże.',
      phases: ['Plan', 'Oferta', 'Magazyn', 'Finanse', 'System', 'Koniec'],
      shortPath: [1, 2, 5, 7, 3],
      fullPath: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      continueFullAt: 3,
      continueFullLabel: 'Zobacz pełny scenariusz (~7 min więcej)',
      modeShortHint: 'Zobacz, czym zajmują się 4 zawody i jak współpracują',
      modeFullHint: 'Więcej sytuacji: magazyn, budżet, obsługa rodzica, wyciek danych…',
      modeFullTime: '~12 min',
      summaryIntro: '<p>Jedna wycieczka potrzebowała <strong>czterech różnych specjalistów</strong>. W technikum uczysz się <strong>jednego</strong> zawodu — ale w pracy i tak będziesz współpracować z innymi.</p>',
      steps: STEPS_WYCIECZKA
    },
    festiwal: {
      id: 'festiwal',
      label: 'Festiwal turystyczny',
      subtitle: 'Szkoła dostała grant na festiwal turystyczny — stoiska, goście z zagranicy, gadżety. Sprawdź, kto w czym pomoże.',
      phases: ['Plan', 'Budżet', 'Zapasy', 'Impreza', 'IT', 'Koniec'],
      shortPath: [1, 2, 4, 6, 9],
      fullPath: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
      continueFullAt: 2,
      continueFullLabel: 'Zobacz pełny scenariusz (~8–10 min więcej)',
      modeShortHint: 'Zobacz, czym zajmują się 4 zawody — technik logistyk, technik organizacji turystyki, technik ekonomista, technik informatyk',
      modeFullHint: 'Więcej sytuacji: grant, magazyn gadżetów, goście zagraniczni, błąd ceny…',
      modeFullTime: '~15 min',
      summaryIntro: '<p>Jeden festiwal potrzebował <strong>czterech różnych specjalistów</strong>. <strong>Ekonomista</strong> i <strong>logistyk</strong> planowali <strong>budżet i zapasy</strong> jeszcze przed startem. W technikum uczysz się <strong>jednego</strong> zawodu — w pracy i tak będziesz współpracować z innymi.</p>',
      steps: STEPS_FESTIWAL
    }
  };

  var state = {
    screen: 'variant',
    variant: null,
    mode: null,
    path: [],
    pathIndex: 0,
    roleCounts: { logistyk: 0, turystyk: 0, ekonomista: 0, informatyk: 0 },
    answered: false,
    fromShortSummary: false
  };

  var el = {};

  function getVariant() {
    return VARIANTS[state.variant];
  }

  function getCurrentStepId() {
    return state.path[state.pathIndex];
  }

  function getStep() {
    return getVariant().steps[getCurrentStepId()];
  }

  function renderProgress() {
    var cfg = getVariant();
    var step = getStep();
    if (!step || !cfg) return;
    var html = '';
    for (var i = 0; i < cfg.phases.length; i++) {
      var cls = '';
      if (i < step.phase) cls = 'done';
      else if (i === step.phase) cls = 'current';
      html += '<span class="' + cls + '">' + cfg.phases[i] + '</span>';
    }
    el.progress.innerHTML = html;
  }

  function showScreen(name) {
    state.screen = name;
    ['variant', 'mode', 'step', 'summary'].forEach(function (s) {
      var key = 'screen' + s.charAt(0).toUpperCase() + s.slice(1);
      if (el[key]) el[key].hidden = s !== name;
    });
  }

  function updateModeScreen() {
    var cfg = getVariant();
    if (!cfg) return;
    el.variantLabel.textContent = cfg.label;
    el.modeShortHint.textContent = cfg.modeShortHint;
    el.modeFullHint.textContent = cfg.modeFullHint;
    el.modeFullTime.textContent = cfg.modeFullTime;
    el.subtitle.textContent = cfg.subtitle;
  }

  function selectVariant(variantId) {
    state.variant = variantId;
    updateModeScreen();
    showScreen('mode');
  }

  function renderStep() {
    var stepId = getCurrentStepId();
    var step = getVariant().steps[stepId];
    if (!step) {
      showSummary();
      return;
    }

    showScreen('step');
    renderProgress();

    var situation = step.situation;
    if (state.mode === 'short' && step.situationShort) {
      situation = step.situationShort;
    }
    el.situation.innerHTML = situation;
    el.options.innerHTML = '';
    el.feedback.hidden = true;
    el.feedback.innerHTML = '';
    el.nextWrap.innerHTML = '';
    el.moreRole.hidden = true;
    state.answered = false;

    step.options.forEach(function (opt) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'sc-btn sc-btn-option';
      btn.textContent = opt.label;
      btn.dataset.id = opt.id;
      btn.addEventListener('click', function () { onOption(opt); });
      el.options.appendChild(btn);
    });
  }

  function onOption(opt) {
    if (state.answered) return;
    state.answered = true;

    var step = getStep();
    var fbMap = step.feedback;
    if (state.mode === 'short' && step.feedbackShort) {
      fbMap = step.feedbackShort;
    }
    var html = fbMap[opt.id] || step.feedback[opt.id];
    var ok = opt.correct;

    if (ok && opt.role && opt.role !== 'plan') {
      state.roleCounts[opt.role]++;
    }

    el.feedback.hidden = false;
    el.feedback.className = 'sc-feedback ' + (ok ? 'ok' : 'warn');
    el.feedback.innerHTML = html;

    if (step.moreRole && MORE_ABOUT[step.moreRole]) {
      el.moreRole.hidden = false;
      el.moreRole.querySelector('div').textContent = MORE_ABOUT[step.moreRole];
    }

    el.options.querySelectorAll('button').forEach(function (b) {
      b.disabled = true;
    });

    var nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'sc-btn sc-btn-primary';
    nextBtn.textContent = ok ? 'Dalej →' : 'Spróbuj inną opcję →';
    nextBtn.addEventListener('click', function () {
      if (ok) {
        state.pathIndex++;
        if (state.pathIndex >= state.path.length) showSummary();
        else renderStep();
      } else {
        state.answered = false;
        el.feedback.hidden = true;
        el.moreRole.hidden = true;
        el.options.querySelectorAll('button').forEach(function (b) { b.disabled = false; });
        el.nextWrap.innerHTML = '';
      }
    });
    el.nextWrap.appendChild(nextBtn);
  }

  function topRole() {
    var best = null;
    var max = 0;
    Object.keys(state.roleCounts).forEach(function (r) {
      if (state.roleCounts[r] > max) {
        max = state.roleCounts[r];
        best = r;
      }
    });
    return max > 0 ? best : null;
  }

  function showSummary() {
    var cfg = getVariant();
    showScreen('summary');

    el.progress.innerHTML = cfg.phases.map(function (p, i) {
      return '<span class="' + (i === cfg.phases.length - 1 ? 'current' : 'done') + '">' + p + '</span>';
    }).join('');

    el.summaryIntro.innerHTML = cfg.summaryIntro;
    el.summaryReflection.innerHTML = REFLECTION;

    var hint = topRole();
    el.summaryHint.innerHTML = hint
      ? '<p><strong>Wskazówka:</strong> Najczęściej trafnie wskazywałeś/aś rolę: <strong>' + ROLES[hint] + '</strong>. To nie ocena — zobacz opisy wszystkich kierunków poniżej.</p>'
      : '';

    var continueFull = state.mode === 'short' && !state.fromShortSummary;
    el.continueFull.hidden = !continueFull;
    el.continueFull.textContent = cfg.continueFullLabel;

    var other = state.variant === 'wycieczka' ? 'festiwal' : 'wycieczka';
    el.btnSwitchVariant.textContent = 'Spróbuj: ' + VARIANTS[other].label;
  }

  function startMode(mode) {
    var cfg = getVariant();
    state.mode = mode;
    state.path = mode === 'short' ? cfg.shortPath.slice() : cfg.fullPath.slice();
    state.pathIndex = 0;
    state.roleCounts = { logistyk: 0, turystyk: 0, ekonomista: 0, informatyk: 0 };
    state.fromShortSummary = false;
    renderStep();
  }

  function continueFullFromShort() {
    var cfg = getVariant();
    state.mode = 'full';
    state.path = cfg.fullPath.slice();
    state.pathIndex = cfg.continueFullAt;
    state.fromShortSummary = true;
    renderStep();
  }

  function switchVariant() {
    var other = state.variant === 'wycieczka' ? 'festiwal' : 'wycieczka';
    state.mode = null;
    state.path = [];
    state.pathIndex = 0;
    state.roleCounts = { logistyk: 0, turystyk: 0, ekonomista: 0, informatyk: 0 };
    state.fromShortSummary = false;
    selectVariant(other);
  }

  function resetAll() {
    state.variant = null;
    state.mode = null;
    state.path = [];
    state.pathIndex = 0;
    state.roleCounts = { logistyk: 0, turystyk: 0, ekonomista: 0, informatyk: 0 };
    state.fromShortSummary = false;
    el.subtitle.textContent = 'Ten sam projekt szkoły — dwa różne konteksty. Wybierz historię i sprawdź, czym zajmują się technicy: technik logistyk, technik organizacji turystyki, technik ekonomista, technik informatyk.';
    showScreen('variant');
    el.progress.innerHTML = '';
  }

  function init() {
    el = {
      subtitle: $('sc-subtitle'),
      screenVariant: $('sc-screen-variant'),
      screenMode: $('sc-screen-mode'),
      screenStep: $('sc-screen-step'),
      screenSummary: $('sc-screen-summary'),
      progress: $('sc-progress'),
      situation: $('sc-situation'),
      options: $('sc-options'),
      feedback: $('sc-feedback'),
      nextWrap: $('sc-next-wrap'),
      moreRole: $('sc-more-role'),
      summaryIntro: $('sc-summary-intro'),
      summaryReflection: $('sc-summary-reflection'),
      summaryHint: $('sc-summary-hint'),
      continueFull: $('sc-continue-full'),
      variantLabel: $('sc-variant-label'),
      modeShortHint: $('sc-mode-short-hint'),
      modeFullHint: $('sc-mode-full-hint'),
      modeFullTime: $('sc-mode-full-time'),
      btnVariantWycieczka: $('sc-btn-variant-wycieczka'),
      btnVariantFestiwal: $('sc-btn-variant-festiwal'),
      btnBackVariant: $('sc-btn-back-variant'),
      btnShort: $('sc-btn-short'),
      btnFull: $('sc-btn-full'),
      btnSwitchVariant: $('sc-btn-switch-variant'),
      btnRestart: $('sc-btn-restart')
    };

    el.btnVariantWycieczka.addEventListener('click', function () { selectVariant('wycieczka'); });
    el.btnVariantFestiwal.addEventListener('click', function () { selectVariant('festiwal'); });
    el.btnBackVariant.addEventListener('click', resetAll);
    el.btnShort.addEventListener('click', function () { startMode('short'); });
    el.btnFull.addEventListener('click', function () { startMode('full'); });
    el.continueFull.addEventListener('click', continueFullFromShort);
    el.btnSwitchVariant.addEventListener('click', switchVariant);
    el.btnRestart.addEventListener('click', resetAll);
    showScreen('variant');
  }

  function $(id) { return document.getElementById(id); }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
