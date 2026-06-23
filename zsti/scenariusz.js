(function () {
  'use strict';

  var ROLES = {
    elektryk: 'Technik elektryk',
    informatyk: 'Technik informatyk',
    programista: 'Technik programista',
    cyber: 'Technik cyberbezpieczeństwa',
    plan: null
  };

  var MORE_ABOUT = {
    elektryk: 'Montuje i uruchamia instalacje elektryczne, wykonuje pomiary i diagnozuje awarie (ELE.02, ELE.05). Współpraca z TAURON, pracownie w ZSTI. Po technikum: praca lub studia (elektrotechnika, automatyka).',
    informatyk: 'Sieci, serwery, system operacyjny, drukarki (INF.02). Tworzenie i administrowanie stronami i aplikacjami web (INF.03) — często utrzymanie witryn na serwerze. Po technikum: dział IT, serwis, studia.',
    programista: 'Projektowanie, programowanie i testowanie aplikacji webowych, mobilnych i desktopowych (INF.03, INF.04). Po technikum: junior programista, tester, studia.',
    cyber: 'Bezpieczeństwo systemów, sieci i aplikacji (INF.11, INF.12). Kierunek 351304, zatwierdzony przez MEiN. Po technikum: SOC, audyty, studia (cyberbezpieczeństwo).'
  };

  var REFLECTION = '<p><strong>Zastanów się:</strong> Które zadania brzmiały <strong>najciekawiej</strong>? To nie jest test — nie ma jednej dobrej odpowiedzi. Na <strong>Dniach Otwartych</strong> możesz porozmawiać z doradcą, zobaczyć pracownie i doprecyzować wybór kierunku.</p>';

  var STEPS_SKLEP = {
    1: {
      phase: 0,
      situation: 'Sala jest pusta. Za tydzień ma tu działać <strong>sklepik szkolny</strong> — stanowisko z komputerem i <strong>sklep online</strong>. Od czego sensownie zacząć?',
      options: [
        { id: 'a', label: 'Od razu strona internetowa sklepu', correct: false, role: 'programista' },
        { id: 'b', label: 'Od planu: prąd, sieć, aplikacja, bezpieczeństwo', correct: true, role: 'plan' },
        { id: 'c', label: 'Od kabli sieciowych', correct: false, role: 'informatyk' }
      ],
      feedback: {
        a: '<p>Programista mógłby zacząć stronę, ale bez prądu i sieci nikt z niej nie skorzysta. Najpierw fundamenty — potem aplikacja.</p>',
        b: '<p>Dobrze. Sklep potrzebuje <strong>prądu</strong> (elektryk), <strong>działającej sieci</strong> (informatyk), <strong>aplikacji</strong> (programista) i <strong>ochrony danych</strong> (technik cyberbezpieczeństwa). Bez planu łatwo coś pominąć.</p>',
        c: '<p>Sieć jest ważna, ale komputery muszą mieć z czego zasilać. Zacznijmy od <strong>prądu</strong> — elektryk.</p>'
      }
    },
    2: {
      phase: 0,
      situation: 'Trzeba zasilić serwerownię, gniazdka przy stanowiskach i oświetlenie sali. Po montażu trzeba <strong>sprawdzić instalację pomiarami</strong>, zanim włączymy serwer. Kogo wołamy?',
      options: [
        { id: 'elektryk', label: 'Technik elektryk', correct: true, role: 'elektryk' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' },
        { id: 'programista', label: 'Technik programista', correct: false, role: 'programista' }
      ],
      feedback: {
        elektryk: '<p><strong>Technik elektryk</strong> montuje i uruchamia instalacje elektryczne, wykonuje <strong>pomiary</strong>, diagnozuje usterki i dba o bezpieczeństwo. To praca przy przewodach — <strong>nie</strong> przy Windowsie ani kodzie strony.</p>',
        informatyk: '<p>IT zaczyna, gdy jest <strong>prąd</strong>. Podłączania instalacji i pomiarów obwodów nie robi informatyk.</p>',
        programista: '<p>IT zaczyna, gdy jest <strong>prąd</strong>. Podłączania instalacji i pomiarów obwodów nie robi programista.</p>'
      },
      moreRole: 'elektryk'
    },
    3: {
      phase: 1,
      situation: 'Prąd jest, instalacja sprawdzona. Komputery włączają się, ale <strong>Wi‑Fi nie działa</strong> — urządzenia nie łączą się z siecią. Kogo wołamy?',
      options: [
        { id: 'informatyk', label: 'Technik informatyk', correct: true, role: 'informatyk' },
        { id: 'programista', label: 'Technik programista', correct: false, role: 'programista' },
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: false, role: 'cyber' }
      ],
      feedback: {
        informatyk: '<p><strong>Technik informatyk</strong> buduje i naprawia <strong>sieci</strong> — kable, routery, Wi‑Fi, serwery. Na co dzień zajmuje się też <strong>komputerami, drukarkami i systemem operacyjnym</strong> — żeby stanowiska działały. Programista pisze programy.</p>',
        programista: '<p>Programista tworzy sklep online — nie naprawia kabli w ścianie. To <strong>informatyk</strong>.</p>',
        cyber: '<p>Technik cyberbezpieczeństwa chroni to, co już działa. Tu sieć <strong>nie działa</strong> — najpierw informatyk.</p>'
      },
      feedbackShort: {
        informatyk: '<p><strong>Technik informatyk</strong> naprawia <strong>sieć</strong> Wi‑Fi i dba o serwery. Na co dzień zajmuje się też <strong>komputerami, drukarkami i systemem operacyjnym</strong>. Programista tego nie robi — on pisze programy.</p>',
        programista: '<p>Programista tworzy aplikacje — nie naprawia sieci. To <strong>informatyk</strong>.</p>',
        cyber: '<p>Cyber pilnuje bezpieczeństwa — najpierw sieć musi działać. To <strong>informatyk</strong>.</p>'
      },
      moreRole: 'informatyk'
    },
    34: {
      phase: 2,
      shortOnly: true,
      situation: 'Sieć działa. Nie ma jeszcze <strong>sklepu online</strong> ani systemu zamówień. Kto <strong>prowadzi budowę od zera</strong>? <em>(Informatyk i programista uczą się stron web — INF.03 — ale rola w zespole jest inna.)</em>',
      options: [
        { id: 'programista', label: 'Technik programista', correct: true, role: 'programista' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' },
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: false, role: 'cyber' }
      ],
      feedback: {
        programista: '<p><strong>Technik programista</strong> <strong>tworzy</strong> sklep — planuje, pisze kod, testuje (INF.03, INF.04). <strong>Informatyk też ma INF.03</strong> i może tworzyć witryny — ale przy <strong>nowym sklepie z zamówieniami</strong> prowadzi programista. Informatyk <strong>utrzyma</strong> sklep na serwerze po starcie.</p>',
        informatyk: '<p><strong>Informatyk ma INF.03</strong> — może <strong>tworzyć i administrować</strong> stronami i systemami web. Tu jednak budujemy <strong>nowy sklep od zera</strong> — to głównie <strong>programista</strong>. Ty później zajmiesz się serwerem i działaniem witryny.</p>',
        cyber: '<p>Cyber sprawdzi bezpieczeństwo, gdy sklep będzie gotowy — najpierw musi powstać. Prowadzi programista.</p>'
      },
      moreRole: 'programista'
    },
    4: {
      phase: 1,
      situation: 'Sieć działa. Przy kasie stoi komputer: <strong>system operacyjny trzeba skonfigurować</strong>, a <strong>drukarka paragonów</strong> nie drukuje. Kogo wołamy?',
      options: [
        { id: 'informatyk', label: 'Technik informatyk', correct: true, role: 'informatyk' },
        { id: 'programista', label: 'Technik programista', correct: false, role: 'programista' },
        { id: 'elektryk', label: 'Technik elektryk', correct: false, role: 'elektryk' }
      ],
      feedback: {
        informatyk: '<p><strong>Technik informatyk</strong> konfiguruje <strong>system operacyjny</strong> i <strong>diagnozuje urządzenia peryferyjne</strong> — drukarki, skanery (INF.02). To „ogarnianie sprzętu”, żeby kasa działała.</p>',
        programista: '<p>Programista pisze <strong>program</strong> sklepu — nie naprawia drukarki ani nie instaluje systemu na stanowisku.</p>',
        elektryk: '<p>Elektryk dba o <strong>prąd w gniazdku</strong>. Tu prąd jest — problem leży po stronie komputera i drukarki.</p>'
      },
      moreRole: 'informatyk'
    },
    5: {
      phase: 2,
      situation: 'Sprzęt przy kasie działa. Trzeba zrobić <strong>sklep online</strong>. <em>Informatyk i programista uczą się stron web (INF.03) — kto prowadzi prace przy <strong>nowym</strong> sklepie?</em> Od czego zaczyna programista?',
      options: [
        { id: 'a', label: 'Od razu pisanie kodu, bez planu', correct: false, role: 'programista' },
        { id: 'b', label: 'Od projektu — co ma robić użytkownik, potem kod i testy', correct: true, role: 'programista' },
        { id: 'c', label: 'Od naprawy sieci', correct: false, role: 'informatyk' }
      ],
      feedback: {
        a: '<p>Bez planu łatwo o błędy. Programista <strong>projektuje, programuje i testuje</strong> — plan to normalny pierwszy krok.</p>',
        b: '<p><strong>Technik programista</strong> projektuje oprogramowanie (INF.04), pisze sklep webowy (INF.03) i testuje. <strong>Informatyk też ma INF.03</strong> — może tworzyć witryny — ale <strong>nowy sklep z zamówieniami</strong> to jego rola. Informatyk <strong>utrzyma</strong> sklep na serwerze.</p>',
        c: '<p>Sieć działa — to już było zadanie informatyka. Teraz tworzenie aplikacji — programista; informatyk później przy <strong>administracji</strong> witryny.</p>'
      },
      moreRole: 'programista'
    },
    6: {
      phase: 2,
      situation: 'Sklep w przeglądarce jest. Uczniowie chcą <strong>zamawiać z telefonu</strong> — potrzebna jest <strong>aplikacja mobilna</strong> i program obsługi kasy na PC. Kto to robi?',
      options: [
        { id: 'programista', label: 'Technik programista', correct: true, role: 'programista' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' },
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: false, role: 'cyber' }
      ],
      feedback: {
        programista: '<p><strong>Technik programista</strong> tworzy programy <strong>webowe, mobilne i desktopowe</strong>. To tworzenie oprogramowania — nie naprawa drukarki.</p>',
        informatyk: '<p>Informatyk <strong>utrzyma</strong> serwer — ale <strong>pisanie apki</strong> to programista.</p>',
        cyber: '<p>Cyber sprawdzi później, czy apka jest bezpieczna — najpierw musi powstać.</p>'
      },
      moreRole: 'programista'
    },
    7: {
      phase: 3,
      situation: 'Sklep jest gotowy (web i/lub apka). Dyrektor pyta: <em>„Czy możemy otwierać? Czy nikt nie ukradnie danych uczniów?”</em> Kogo prosimy o ocenę?',
      options: [
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: true, role: 'cyber' },
        { id: 'programista', label: 'Technik programista', correct: false, role: 'programista' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' }
      ],
      feedback: {
        cyber: '<p><strong>Technik cyberbezpieczeństwa</strong> sprawdza bezpieczeństwo <strong>sieci, systemów i aplikacji</strong>. Programista testuje, czy sklep <strong>działa</strong>; cyber — czy <strong>nie ma dziur</strong>, przez które można ukraść dane.</p>',
        programista: '<p>Programista testuje działanie sklepu. <strong>Audyt bezpieczeństwa</strong> przed startem to technik cyberbezpieczeństwa.</p>',
        informatyk: '<p>Informatyk robi kopie zapasowe na co dzień. <strong>Audyt przed otwarciem</strong> — rola cyber.</p>'
      },
      feedbackShort: {
        cyber: '<p><strong>Technik cyberbezpieczeństwa</strong> szuka słabych miejsc w <strong>sieci i aplikacjach</strong>, zanim ktoś je wykorzysta. To praca detektywa od bezpieczeństwa — <strong>zapobieganie</strong>, nie „hacking”. Informatyk i programista mają elementy cyber; tu pełna specjalizacja.</p>',
        programista: '<p>Programista sprawdza, czy sklep działa. <strong>Ochrona przed włamaniami</strong> — cyber.</p>',
        informatyk: '<p>Informatyk utrzymuje system. <strong>Audyt bezpieczeństwa</strong> — cyber.</p>'
      },
      moreRole: 'cyber'
    },
    8: {
      phase: 2,
      situation: 'Sklep działa od kilku dni. Strona <strong>czasem bardzo wolno się ładuje</strong>. Kto diagnozuje <strong>serwer i sieć</strong>?',
      options: [
        { id: 'informatyk', label: 'Technik informatyk', correct: true, role: 'informatyk' },
        { id: 'programista', label: 'Technik programista', correct: false, role: 'programista' },
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: false, role: 'cyber' }
      ],
      feedback: {
        informatyk: '<p><strong>Technik informatyk</strong> utrzymuje <strong>infrastrukturę</strong> — serwer, sieć, backupy. Ma też INF.03 (strony web), ale tu chodzi o <strong>serwer i sieć</strong>, nie o pisanie nowej apki.</p>',
        programista: '<p>Programista poprawi błąd w kodzie — tu raczej <strong>serwer lub sieć</strong>. To informatyk.</p>',
        cyber: '<p>Cyber reaguje na ataki i luki. Spowolnienie bywa awarią infrastruktury — informatyk.</p>'
      }
    },
    9: {
      phase: 2,
      situation: 'Klient nie może dokończyć zamówienia — <strong>przycisk „Zapłać” nie działa</strong> (błąd w programie). Kogo wołamy?',
      options: [
        { id: 'programista', label: 'Technik programista', correct: true, role: 'programista' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' },
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: false, role: 'cyber' }
      ],
      feedback: {
        programista: '<p><strong>Technik programista</strong> poprawia <strong>logikę programu</strong> — formularze, przyciski, baza danych. Typowa praca przy tworzeniu i testowaniu aplikacji.</p>',
        informatyk: '<p>Informatyk: gdy <strong>cała strona</strong> lub sieć nie działają. Tu błąd w aplikacji — programista.</p>',
        cyber: '<p>Cyber: gdy chodzi o <strong>wyciek danych przez lukę</strong>, nie o zwykły błąd przycisku.</p>'
      },
      moreRole: 'programista'
    },
    10: {
      phase: 3,
      situation: 'Uczniowie dostają maile: <em>„Zaloguj się do sklepu szkolnego — inaczej konto zostanie usunięte”</em>. Link wygląda podejrzanie. Co robimy?',
      options: [
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: true, role: 'cyber' },
        { id: 'informatyk', label: 'Technik informatyk (reset haseł)', correct: false, role: 'informatyk' },
        { id: 'programista', label: 'Technik programista (zmiana strony)', correct: false, role: 'programista' }
      ],
      feedback: {
        cyber: '<p>To może być <strong>phishing</strong>. <strong>Technik cyberbezpieczeństwa</strong> analizuje zagrożenie, zabezpiecza konta i uczy rozpoznawać oszustwa. Sam reset haseł nie wystarczy.</p>',
        informatyk: '<p>Reset haseł <strong>nie rozwiązuje</strong> fałszywego maila — to rola cyberbezpieczeństwa.</p>',
        programista: '<p>Zmiana wyglądu strony <strong>nie rozwiązuje</strong> fałszywego maila — to rola cyberbezpieczeństwa.</p>'
      },
      moreRole: 'cyber'
    },
    11: {
      phase: 3,
      situation: 'Po kontroli wyszło na jaw, że przez <strong>błąd w sklepie</strong> można było podejrzeć <strong>cudze zamówienia</strong>. Co robimy?',
      options: [
        { id: 'a', label: 'Tylko programista — sam poprawi kod', correct: false, role: 'programista' },
        { id: 'b', label: 'Technik cyberbezpieczeństwa + programista — razem', correct: true, role: 'cyber' },
        { id: 'c', label: 'Tylko informatyk', correct: false, role: 'informatyk' }
      ],
      feedback: {
        a: '<p>Programista naprawi kod, ale <strong>wykrycie i ocena ryzyka</strong> luki to cyber — lepiej <strong>oboje</strong>.</p>',
        b: '<p><strong>Technik cyberbezpieczeństwa</strong> wykrywa i opisuje lukę. <strong>Programista wdraża poprawkę</strong>. Razem — dwa uzupełniające się zadania.</p>',
        c: '<p>Luka w logice sklepu to <strong>programista + cyber</strong>, nie sam informatyk.</p>'
      },
      moreRole: 'cyber'
    },
    12: {
      phase: 0,
      situation: 'W szkole <strong>wyłącza się zasilanie</strong> serwerowni — <strong>gaśnie światło</strong>, sklep staje offline (awaria instalacji elektrycznej). Kogo wołamy w pierwszej kolejności?',
      options: [
        { id: 'elektryk', label: 'Technik elektryk', correct: true, role: 'elektryk' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' },
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: false, role: 'cyber' }
      ],
      feedback: {
        elektryk: '<p>Bez <strong>zasilania</strong> staje całe IT. <strong>Elektryk</strong> diagnozuje usterkę w instalacji i przywraca dopływ energii. Dopiero potem reszta zespołu wraca do pracy.</p>',
        informatyk: '<p>Informatyk uruchomi serwer, gdy <strong>wróci zasilanie</strong> — najpierw elektryk.</p>',
        cyber: '<p>Bez zasilania nie ma czego chronić — <strong>najpierw elektryk</strong>.</p>'
      },
      moreRole: 'elektryk'
    }
  };

  var STEPS_SALA = {
    1: {
      phase: 0,
      situation: 'Szkoła dostała <strong>budżet obywatelski</strong> na remont sali. Ma tu być <strong>24 stanowiska</strong> — rano <strong>zajęcia dla seniorów</strong>, po lekcjach <strong>turniej gier</strong>. Sala jest pusta po remoncie. Od czego sensownie zacząć?',
      options: [
        { id: 'a', label: 'Od razu kupujemy komputery — najmocniejsze pod turniej', correct: false, role: 'programista' },
        { id: 'b', label: 'Od planu: prąd, sprzęt, sieć, aplikacja, bezpieczeństwo', correct: true, role: 'plan' },
        { id: 'c', label: 'Od malowania ścian i mebli', correct: false, role: 'elektryk' }
      ],
      feedback: {
        a: '<p>Mocne komputery są potrzebne, ale najpierw trzeba wiedzieć, czy <strong>instalacja elektryczna</strong> i <strong>sieć</strong> to udźwielą. Zacznijmy od planu.</p>',
        b: '<p>Dobrze. Sala potrzebuje <strong>bezpiecznego prądu</strong> (elektryk), <strong>dobranego sprzętu i sieci</strong> (informatyk), <strong>systemu zapisów</strong> (programista) i <strong>ochrony danych</strong> seniorów i uczniów (technik cyberbezpieczeństwa). Budżet jest raz — plan zapobiega błędnym zakupom.</p>',
        c: '<p>Wystrój jest ważny, ale bez prądu i IT sala nie ruszy. Plan od <strong>elektryka i informatyka</strong> — potem reszta.</p>'
      }
    },
    2: {
      phase: 1,
      situation: 'Dyrektor chce <strong>24 mocne komputery</strong> i projektor. <strong>Technik elektryk</strong> mówi: <em>„Przy obecnej instalacji bezpiecznie podłączymy naraz najwyżej 16 stanowisk — reszta wymaga rozbudowy obwodów.”</em> O co pytamy elektryka?',
      options: [
        { id: 'a', label: 'Który monitor ma najlepszy obraz?', correct: false, role: 'informatyk' },
        { id: 'b', label: 'Ile stanowisk możemy bezpiecznie zasilić i co trzeba doinstalować?', correct: true, role: 'elektryk' },
        { id: 'c', label: 'Jaki system operacyjny wybrać?', correct: false, role: 'informatyk' }
      ],
      feedback: {
        a: '<p>Obraz monitora to <strong>informatyk</strong>. Elektryk odpowiada na pytanie: <strong>czy jest bezpieczny prąd na tyle stanowisk</strong>.</p>',
        b: '<p><strong>Technik elektryk</strong> planuje <strong>zasilanie sali</strong>: ile gniazd, jakie obciążenie, czy potrzebna rozbudowa. <strong>Nie wybiera komputerów</strong> — sprawdza, czy instalacja bezpiecznie udźwieli plan szkoły (ELE.02).</p><p><em>Informatyk dobierze komputery i router — elektryk sprawdzi, czy instalacja to udźwieli.</em></p>',
        c: '<p>System operacyjny to <strong>informatyk</strong>. Elektryk odpowiada na pytanie: <strong>czy jest bezpieczny prąd na tyle stanowisk</strong>.</p>'
      },
      feedbackShort: {
        a: '<p>Obraz monitora to <strong>informatyk</strong>. Elektryk odpowiada na pytanie: <strong>czy jest bezpieczny prąd na tyle stanowisk</strong>.</p>',
        b: '<p><strong>Technik elektryk</strong> planuje <strong>zasilanie sali</strong> i sprawdza, czy instalacja bezpiecznie udźwieli plan szkoły (ELE.02).</p><p><em>Informatyk dobierze komputery i router — elektryk sprawdzi, czy instalacja to udźwieli.</em></p>',
        c: '<p>System operacyjny to <strong>informatyk</strong>. Elektryk odpowiada na pytanie: <strong>czy jest bezpieczny prąd na tyle stanowisk</strong>.</p>'
      },
      moreRole: 'elektryk'
    },
    3: {
      phase: 1,
      situation: 'Elektryk potwierdził: <strong>20 stanowisk</strong> bezpiecznie, plus serwerownia. Trzeba kupić sprzęt. <strong>Seniorom</strong> wystarczą prostsze PC; <strong>turniej</strong> wymaga wydajnej <strong>sieci Wi‑Fi</strong> i stabilnego <strong>routera</strong>. Kto dobiera komputery, router, drukarkę i projektor?',
      options: [
        { id: 'elektryk', label: 'Technik elektryk', correct: false, role: 'elektryk' },
        { id: 'informatyk', label: 'Technik informatyk', correct: true, role: 'informatyk' },
        { id: 'programista', label: 'Technik programista', correct: false, role: 'programista' }
      ],
      feedback: {
        informatyk: '<p><strong>Technik informatyk</strong> dobiera <strong>sprzęt IT</strong>: komputery pod dwa scenariusze, <strong>router i Wi‑Fi</strong>, drukarkę, projektor, serwer (INF.02). Uzgadnia listę z elektrykiem — <strong>moc musi pasować do tego, co instalacja bezpiecznie udźwieli</strong>.</p>',
        elektryk: '<p>Elektryk sprawdził <strong>prąd</strong>. Dobór <strong>modelu PC i routera</strong> to informatyk.</p>',
        programista: '<p>Programista zrobi <strong>aplikację zapisów</strong> — ale najpierw trzeba <strong>kupić i podłączyć</strong> sprzęt. To informatyk.</p>'
      },
      moreRole: 'informatyk'
    },
    4: {
      phase: 2,
      situation: 'Sprzęt zamówiony. Trzeba <strong>podłączyć gniazda</strong>, zasilić serwerownię i wykonać <strong>pomiary</strong>, zanim włączymy 20 komputerów naraz. Kogo wołamy?',
      options: [
        { id: 'elektryk', label: 'Technik elektryk', correct: true, role: 'elektryk' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' },
        { id: 'programista', label: 'Technik programista', correct: false, role: 'programista' }
      ],
      feedback: {
        elektryk: '<p><strong>Technik elektryk</strong> <strong>montuje i uruchamia</strong> instalację, robi <strong>pomiary</strong> przed pierwszym uruchomieniem (ELE.02, ELE.05). Dopiero na bezpiecznym prądzie informatyk podłącza sprzęt.</p>',
        informatyk: '<p>Informatyk podłączy komputery, gdy <strong>elektryk zakończy montaż i pomiary</strong>.</p>',
        programista: '<p>Montaż instalacji elektrycznej to <strong>elektryk</strong>, nie programista.</p>'
      },
      moreRole: 'elektryk'
    },
    5: {
      phase: 2,
      situation: 'Komputery stoją, prąd jest. Włączacie je po kolei — <strong>Wi‑Fi nie łapie</strong> na całej sali, część stanowisk offline. Kogo wołamy?',
      options: [
        { id: 'informatyk', label: 'Technik informatyk', correct: true, role: 'informatyk' },
        { id: 'programista', label: 'Technik programista', correct: false, role: 'programista' },
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: false, role: 'cyber' }
      ],
      feedback: {
        informatyk: '<p><strong>Technik informatyk</strong> konfiguruje <strong>sieć</strong> — router, access pointy, kable, adresy IP (INF.02). Dobór routera był w kroku planowania — teraz <strong>uruchomienie i naprawa</strong>.</p>',
        programista: '<p>Programista tworzy aplikacje — <strong>najpierw sieć musi działać</strong>. To informatyk.</p>',
        cyber: '<p>Technik cyberbezpieczeństwa chroni systemy — ale <strong>najpierw sieć musi działać</strong>. To informatyk.</p>'
      },
      feedbackShort: {
        informatyk: '<p><strong>Technik informatyk</strong> konfiguruje i naprawia <strong>sieć</strong> Wi‑Fi (INF.02). Programista pisze aplikacje — nie routery.</p>',
        programista: '<p>Programista tworzy aplikacje — nie naprawia sieci. To <strong>informatyk</strong>.</p>',
        cyber: '<p>Cyber pilnuje bezpieczeństwa — najpierw sieć musi działać. To <strong>informatyk</strong>.</p>'
      },
      moreRole: 'informatyk'
    },
    6: {
      phase: 2,
      situation: 'Pierwsze zajęcia za dwa dni. Na stanowisku nr 1: <strong>Windows do skonfigurowania</strong> (duże ikony), <strong>drukarka</strong> nie drukuje. Kogo wołamy?',
      options: [
        { id: 'informatyk', label: 'Technik informatyk', correct: true, role: 'informatyk' },
        { id: 'programista', label: 'Technik programista', correct: false, role: 'programista' },
        { id: 'elektryk', label: 'Technik elektryk', correct: false, role: 'elektryk' }
      ],
      feedback: {
        informatyk: '<p><strong>Technik informatyk</strong> przygotowuje <strong>stanowisko</strong>: system operacyjny, sterowniki, <strong>drukarka</strong>, monitor (INF.02). Programista robi stronę zapisów — nie instaluje Windowsa u seniora.</p>',
        programista: '<p>Programista pisze <strong>aplikację</strong> — nie konfiguruje Windowsa ani drukarki na stanowisku.</p>',
        elektryk: '<p>Elektryk dba o <strong>prąd w gniazdku</strong>. Tu problem leży po stronie komputera i drukarki.</p>'
      },
      moreRole: 'informatyk'
    },
    7: {
      phase: 3,
      situation: 'Stanowiska działają. Trzeba zrobić <strong>system zapisów seniorów</strong> — wybór terminu, prosty formularz, duża czcionka. Od czego zaczyna programista?',
      options: [
        { id: 'a', label: 'Od razu kod, bez planu', correct: false, role: 'programista' },
        { id: 'b', label: 'Od projektu — wymagania, szkic ekranu (wireframe), potem kod i testy', correct: true, role: 'programista' },
        { id: 'c', label: 'Od konfiguracji routera', correct: false, role: 'informatyk' }
      ],
      feedback: {
        a: '<p>Bez planu łatwo o błędy — senior nie zrozumie formularza albo brakuje ważnych pól. Najpierw <strong>projekt</strong>, potem kod.</p>',
        b: '<p><strong>Technik programista</strong> najpierw <strong>projektuje</strong> (INF.04): co ma być na ekranie, jakie dane zbierać — potem pisze kod i testuje (INF.03). <strong>Informatyk</strong> później <strong>utrzyma</strong> stronę na serwerze.</p>',
        c: '<p>Router to <strong>informatyk</strong>. Programista planuje <strong>aplikację</strong>, nie sieć.</p>'
      },
      moreRole: 'programista'
    },
    8: {
      phase: 3,
      situation: 'Projekt formularza jest zatwierdzony. Kto <strong>programuje</strong> stronę zapisów i podłącza ją do bazy terminów?',
      situationShort: 'Seniorzy mają się <strong>zapisywać na zajęcia przez stronę</strong> — wybór terminu, prosty formularz. Kto <strong>tworzy</strong> ten system od zera?',
      options: [
        { id: 'programista', label: 'Technik programista', correct: true, role: 'programista' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' },
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: false, role: 'cyber' }
      ],
      feedback: {
        programista: '<p><strong>Technik programista</strong> <strong>programuje</strong> stronę zapisów — interfejs z projektu, baza terminów (INF.03, INF.04). <strong>Informatyk</strong> później <strong>utrzyma</strong> stronę na serwerze.</p>',
        informatyk: '<p>Informatyk ma INF.03 i może robić strony — ale <strong>nowy system zapisów od zera</strong> to typowe zadanie programisty. Informatyk pomoże przy <strong>hostingu i serwerze</strong>.</p>',
        cyber: '<p>Cyber sprawdzi bezpieczeństwo, gdy system będzie gotowy — najpierw musi powstać. Prowadzi programista.</p>'
      },
      feedbackShort: {
        programista: '<p><strong>Technik programista</strong> <strong>tworzy</strong> system zapisów — planuje, pisze kod, testuje (INF.03, INF.04).</p><p><em>Informatyk później <strong>utrzyma</strong> stronę na serwerze — programista <strong>projektuje i programuje</strong> system od zera.</em></p>',
        informatyk: '<p><strong>Informatyk ma INF.03</strong>, ale <strong>nowy system od zera</strong> to głównie <strong>programista</strong>. Ty później utrzymasz stronę na serwerze.</p>',
        cyber: '<p>Cyber sprawdzi bezpieczeństwo, gdy system będzie gotowy — najpierw musi powstać. Prowadzi programista.</p>'
      },
      moreRole: 'programista'
    },
    9: {
      phase: 3,
      situation: 'Seniorzy proszą o <strong>apkę na telefon</strong>: przypomnienie o zajęciach i prosty harmonogram. Kto ją <strong>tworzy</strong>?',
      options: [
        { id: 'programista', label: 'Technik programista', correct: true, role: 'programista' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' },
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: false, role: 'cyber' }
      ],
      feedback: {
        programista: '<p><strong>Technik programista</strong> robi aplikacje <strong>webowe i mobilne</strong> (INF.03, INF.04). To tworzenie oprogramowania — nie naprawa routera.</p>',
        informatyk: '<p>Informatyk utrzymuje infrastrukturę — ale <strong>apka musi najpierw powstać</strong>. To programista.</p>',
        cyber: '<p>Cyber chroni systemy — ale <strong>apka musi najpierw powstać</strong>. To programista.</p>'
      },
      moreRole: 'programista'
    },
    10: {
      phase: 3,
      situation: 'Sala działa tydzień. Strona zapisów <strong>czasem wolno się ładuje</strong>. Kto diagnozuje <strong>serwer, sieć i kopie zapasowe</strong>?',
      options: [
        { id: 'informatyk', label: 'Technik informatyk', correct: true, role: 'informatyk' },
        { id: 'programista', label: 'Technik programista', correct: false, role: 'programista' },
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: false, role: 'cyber' }
      ],
      feedback: {
        informatyk: '<p><strong>Technik informatyk</strong> utrzymuje <strong>infrastrukturę</strong> — serwer, obciążenie, backup danych seniorów (INF.02, INF.03 administracja). To nie pisanie nowej apki.</p>',
        programista: '<p>Programista poprawi błąd w kodzie — tu raczej <strong>serwer lub sieć</strong>. To informatyk.</p>',
        cyber: '<p>Cyber reaguje na ataki i luki. Spowolnienie bywa awarią infrastruktury — informatyk.</p>'
      }
    },
    11: {
      phase: 4,
      situation: 'Dyrektor pyta: <em>„Czy możemy wpuszczać seniorów? Czy ich dane i hasła są bezpieczne?”</em> Kogo prosimy o ocenę?',
      situationShort: 'Dyrektor pyta: <em>„Czy możemy wpuszczać seniorów na zajęcia? Czy ich dane na <strong>stronie zapisów</strong> są bezpieczne?”</em> Kogo prosimy o ocenę?',
      options: [
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: true, role: 'cyber' },
        { id: 'programista', label: 'Technik programista', correct: false, role: 'programista' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' }
      ],
      feedback: {
        cyber: '<p><strong>Technik cyberbezpieczeństwa</strong> robi <strong>audyt</strong> przed startem: sieć, serwer, aplikacja zapisów (INF.11, INF.12). Programista sprawdza, czy formularz <strong>działa</strong>; cyber — czy <strong>nie ma dziur</strong> w danych.</p>',
        programista: '<p>Programista testuje działanie formularza. <strong>Audyt bezpieczeństwa</strong> przed startem to technik cyberbezpieczeństwa.</p>',
        informatyk: '<p>Informatyk utrzymuje serwer na co dzień. <strong>Audyt przed otwarciem</strong> — rola cyber.</p>'
      },
      feedbackShort: {
        cyber: '<p><strong>Technik cyberbezpieczeństwa</strong> szuka słabych miejsc w <strong>sieci i aplikacji zapisów</strong>, zanim ktoś je wykorzysta. To praca detektywa od bezpieczeństwa — <strong>zapobieganie</strong>, nie „hacking”.</p>',
        programista: '<p>Programista sprawdza, czy formularz działa. <strong>Ochrona danych seniorów</strong> — cyber.</p>',
        informatyk: '<p>Informatyk utrzymuje system. <strong>Audyt bezpieczeństwa</strong> — technik cyberbezpieczeństwa.</p>'
      },
      moreRole: 'cyber'
    },
    12: {
      phase: 3,
      situation: 'Turniej za tydzień. Uczniowie nie mogą <strong>dokończyć zapisu drużyny</strong> — przycisk „Wyślij” nie reaguje. Kogo wołamy?',
      options: [
        { id: 'programista', label: 'Technik programista', correct: true, role: 'programista' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' },
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: false, role: 'cyber' }
      ],
      feedback: {
        programista: '<p><strong>Technik programista</strong> poprawia <strong>logikę programu</strong> — formularz, połączenie z bazą (INF.04). Informatyk: gdy <strong>cała sieć</strong> leży. Technik cyberbezpieczeństwa: gdy chodzi o <strong>kradzież danych</strong>, nie o zwykły błąd przycisku.</p>',
        informatyk: '<p>Informatyk: gdy <strong>cała sieć</strong> leży. Tu błąd w aplikacji — programista.</p>',
        cyber: '<p>Cyber: gdy chodzi o <strong>wyciek danych</strong>, nie o zwykły błąd przycisku.</p>'
      },
      moreRole: 'programista'
    },
    13: {
      phase: 4,
      situation: 'Senior dzwoni: dostał maila <em>„Zwrot opłaty za kurs komputerowy — podaj PESEL i numer konta”</em>. Co robimy?',
      options: [
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: true, role: 'cyber' },
        { id: 'informatyk', label: 'Technik informatyk (wyjaśni seniorowi)', correct: false, role: 'informatyk' },
        { id: 'programista', label: 'Technik programista (zmiana strony)', correct: false, role: 'programista' }
      ],
      feedback: {
        cyber: '<p>To może być <strong>phishing</strong>. <strong>Technik cyberbezpieczeństwa</strong> analizuje zagrożenie, zabezpiecza konta, uczy rozpoznawać oszustwa (INF.11). Samo „nie klikać” od informatyka <strong>nie wystarczy</strong>, jeśli nie wiemy, skąd atak.</p>',
        informatyk: '<p>Wyjaśnienie seniorowi <strong>nie rozwiązuje</strong> fałszywego maila bez analizy zagrożenia — to rola cyberbezpieczeństwa.</p>',
        programista: '<p>Zmiana wyglądu strony <strong>nie rozwiązuje</strong> fałszywego maila — to rola cyberbezpieczeństwa.</p>'
      },
      moreRole: 'cyber'
    },
    14: {
      phase: 4,
      situation: 'Po kontroli wyszło, że w systemie zapisów można było podejrzeć <strong>cudze dane</strong> uczestników. Co robimy?',
      options: [
        { id: 'a', label: 'Tylko programista — poprawi kod', correct: false, role: 'programista' },
        { id: 'b', label: 'Technik cyberbezpieczeństwa + programista — razem', correct: true, role: 'cyber' },
        { id: 'c', label: 'Tylko informatyk', correct: false, role: 'informatyk' }
      ],
      feedback: {
        a: '<p>Sama naprawa kodu bez analizy ryzyka to za mało — potrzebny też <strong>technik cyberbezpieczeństwa</strong>.</p>',
        b: '<p><strong>Technik cyberbezpieczeństwa</strong> <strong>wykrywa i opisuje lukę</strong> (INF.12). <strong>Programista</strong> wdraża poprawkę. Razem — bo to dwa uzupełniające się zadania.</p>',
        c: '<p>Luka w logice formularza to <strong>programista + cyber</strong>, nie sam informatyk.</p>'
      },
      moreRole: 'cyber'
    },
    15: {
      phase: 2,
      situation: 'Wieczorem turniej — <strong>wybija korki</strong>, sala ciemna, komputery offline. Kogo wołamy <strong>w pierwszej kolejności</strong>?',
      options: [
        { id: 'elektryk', label: 'Technik elektryk', correct: true, role: 'elektryk' },
        { id: 'informatyk', label: 'Technik informatyk', correct: false, role: 'informatyk' },
        { id: 'cyber', label: 'Technik cyberbezpieczeństwa', correct: false, role: 'cyber' }
      ],
      feedback: {
        elektryk: '<p>Bez <strong>prądu</strong> staje całe IT. <strong>Elektryk</strong> <strong>diagnozuje usterkę</strong> w obwodzie i przywraca bezpieczne zasilanie (ELE.05). Dopiero potem informatyk uruchomi sieć, a turniej może wrócić.</p>',
        informatyk: '<p>Informatyk uruchomi sieć, gdy <strong>wróci prąd</strong> — najpierw elektryk.</p>',
        cyber: '<p>Bez zasilania nie ma czego chronić — <strong>najpierw elektryk</strong>.</p>'
      },
      moreRole: 'elektryk'
    }
  };

  var VARIANTS = {
    sklep: {
      id: 'sklep',
      label: 'Sklepik szkolny',
      subtitle: 'Uruchamiamy sklepik w szkole. Sprawdź, czym zajmują się technicy w Technikum nr 1 ZSTI i jak współpracują.',
      phases: ['Prąd', 'Sieć', 'Aplikacja', 'Ochrona', 'Koniec'],
      shortPath: [1, 2, 3, 34, 7],
      fullPath: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      continueFullAt: 3,
      continueFullLabel: 'Zobacz pełny scenariusz (~7 min więcej)',
      modeShortHint: 'Zobacz, czym zajmują się 4 zawody i jak współpracują',
      modeFullHint: 'Więcej sytuacji: drukarka, apka na telefon, bezpieczeństwo…',
      modeFullTime: '~12 min',
      summaryIntro: '<p>Jeden sklep potrzebował <strong>czterech różnych specjalistów</strong>. W ZSTI uczysz się <strong>jednego</strong> zawodu — ale w pracy i tak będziesz współpracować z innymi.</p>',
      steps: STEPS_SKLEP
    },
    sala: {
      id: 'sala',
      label: 'Sala komputerowa',
      subtitle: 'Szkoła wygrała budżet obywatelski na salę komputerową — rano zajęcia dla seniorów, po lekcjach turniej. Sprawdź, kto w czym pomoże.',
      phases: ['Plan', 'Sprzęt', 'Uruchomienie', 'Aplikacja', 'Ochrona', 'Koniec'],
      shortPath: [1, 2, 5, 8, 11],
      fullPath: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
      continueFullAt: 2,
      continueFullLabel: 'Zobacz pełny scenariusz (~8–10 min więcej)',
      modeShortHint: 'Zobacz, czym zajmują się 4 zawody — elektryk, informatyk, programista, cyber',
      modeFullHint: 'Więcej sytuacji: dobór sprzętu, projekt formularza, phishing, awaria prądu…',
      modeFullTime: '~15 min',
      summaryIntro: '<p>Jeden projekt sali potrzebował <strong>czterech różnych specjalistów</strong>. <strong>Elektryk</strong> i <strong>informatyk</strong> planowali <strong>sprzęt i prąd</strong> jeszcze przed montażem. W ZSTI uczysz się <strong>jednego</strong> zawodu — w pracy i tak będziesz współpracować z innymi.</p>',
      steps: STEPS_SALA
    }
  };

  var state = {
    screen: 'variant',
    variant: null,
    mode: null,
    path: [],
    pathIndex: 0,
    roleCounts: { elektryk: 0, informatyk: 0, programista: 0, cyber: 0 },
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

    var other = state.variant === 'sklep' ? 'sala' : 'sklep';
    el.btnSwitchVariant.textContent = 'Spróbuj: ' + VARIANTS[other].label;
  }

  function startMode(mode) {
    var cfg = getVariant();
    state.mode = mode;
    state.path = mode === 'short' ? cfg.shortPath.slice() : cfg.fullPath.slice();
    state.pathIndex = 0;
    state.roleCounts = { elektryk: 0, informatyk: 0, programista: 0, cyber: 0 };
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
    var other = state.variant === 'sklep' ? 'sala' : 'sklep';
    state.mode = null;
    state.path = [];
    state.pathIndex = 0;
    state.roleCounts = { elektryk: 0, informatyk: 0, programista: 0, cyber: 0 };
    state.fromShortSummary = false;
    selectVariant(other);
  }

  function resetAll() {
    state.variant = null;
    state.mode = null;
    state.path = [];
    state.pathIndex = 0;
    state.roleCounts = { elektryk: 0, informatyk: 0, programista: 0, cyber: 0 };
    state.fromShortSummary = false;
    el.subtitle.textContent = 'Ten sam projekt szkoły — dwa różne konteksty. Wybierz historię i sprawdź, czym zajmują się technicy w Technikum nr 1 ZSTI.';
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
      btnVariantSklep: $('sc-btn-variant-sklep'),
      btnVariantSala: $('sc-btn-variant-sala'),
      btnBackVariant: $('sc-btn-back-variant'),
      btnShort: $('sc-btn-short'),
      btnFull: $('sc-btn-full'),
      btnSwitchVariant: $('sc-btn-switch-variant'),
      btnRestart: $('sc-btn-restart')
    };

    el.btnVariantSklep.addEventListener('click', function () { selectVariant('sklep'); });
    el.btnVariantSala.addEventListener('click', function () { selectVariant('sala'); });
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
