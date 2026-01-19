# Tema: Automatizacija E2E testova za web aplikacije korišćenjem Playwright biblioteke
## 🧪 Test Automation Framework – Playwright + TypeScript + Cucumber

## 📌 Overview
Ovaj projekat sadrži automatizovane UI and API testove napisane koristeći **Playwright** i **TypeScript** , kao i dodatne automatizovane UI testove napisane koristeći **Cucumber (Gherkin jezik)**.  
Cilj je čitljivi test scenariji i stabilni testovi.

# 
📜 Sadržaj:
- [Uvod](#uvod)
- [Testing piramida](#testing-piramida)
- [Playwright tool za automatizaciju E2E UI i API testova](#playwright-tool)
- [Inicijalizacija playwright projekta](#init)
- [Osnovne Playwright funkcionalnosti](#Osnovne-funkcionalnosti)
- [Playwright konfiguracija)](#config)
- [Cucumber (Gherkin jezik)](#Cucumber)
- [Page object model - design pattern](#pom-design-pattern)
- [Playwright VS Selenium](#Playwright-vs-selenium)
- [Demonstracija projekta za testiranje web aplikacija](#demonstracija)
- [Pokretanje i pregled izvestaja za testove koji koriste Playwright runner](#playwright-pokretanje)
- [Pokretanje i pregled izvestaja za testove koji koriste Cucumber runner](#cucumber-pokretanje)
- [Zaključak](#zaključak)

  
<h2 id="uvod">Uvod </h2> 

Testovi su bitni jer obezbeđuju kvalitet i pouzdanost softvera. Oni pomažu da se greške otkriju na vreme, pre nego što stignu do korisnika ili produkcije, i daju sigurnost da postojeće funkcionalnosti rade kako je očekivano čak i nakon izmena ili dodavanja novog koda.

Pored toga, testovi štede vreme i novac – smanjuju potrebu za obimnim ručnim testiranjem, ubrzavaju razvoj i olakšavaju održavanje sistema. Tim sa dobrim testovima može brže da isporučuje nove funkcionalnosti, lakše refaktoriše kod i ima veće poverenje u svaki novi release.

<h3 id="testing-piramida">Testing piramida</h3>
Testing piramida je strategijski model testiranja koji definiše optimalnu raspodelu tipova testova po nivoima sistema, sa ciljem da se postigne visoka pokrivenost, brza povratna informacija i nizak trošak održavanja.

Nivoi testing piramide:

Component / Integration testing (osnova piramide)
Testiraju se pojedinačne komponente i njihove međusobne integracije, najčešće bez UI-a.
Ovi testovi su najbrži, najstabilniji i najjeftiniji za pisanje i održavanje, i daju najraniju detekciju defekata.

API testing (srednji sloj)
Verifikuje se poslovna logika i komunikacija između servisa kroz javne interfejse.
Predstavljaju balans između realnog ponašanja sistema i performansi testiranja.

GUI / End-to-End testing
Testira se kompletan sistem kroz korisnički interfejs.
Ovi testovi su sporiji, osetljiviji na promene i skuplji za održavanje, pa se koriste selektivno za kritične tokove.

Manual testing
Namenjeno eksploratornom testiranju, validaciji UX-a i kompleksnim scenarijima koji se ne isplate za automatizaciju.
Ovaj nivo nije skalabilan i treba ga koristiti minimalno.

Optimalna test strategija favorizuje većinu testova na nižim nivoima, uz mali, ali reprezentativan skup E2E i manuelnih testova, čime se obezbeđuje brzina, stabilnost i dugoročna održivost testiranja.

![Testing piramida](images/pyramid.png)

<h2 id="playwright-tool">Playwright tool za automatizaciju E2E UI i API testova</h2> 

Playwright je moderan open-source framework za automatizaciju web aplikacija, razvijen od strane Microsofta, dizajniran da omogući brzo, stabilno i determinističko end-to-end testiranje modernih browser aplikacija.

Tehnički, Playwright komunicira sa browserima preko native automation protokola (Chromium DevTools Protocol, WebKit i Firefox protocol), bez oslanjanja na WebDriver. Ovakav pristup omogućava preciznu kontrolu nad browserom, pouzdanije čekanje stanja i znatno manje flaky testove u poređenju sa Selenium-om.

Playwright ima ugrađen auto-waiting mehanizam, što znači da test ne nastavlja izvršavanje dok element ne postane vidljiv, interaktivan i stabilan. Time se eliminiše potreba za eksplicitnim wait-ovima i značajno se poboljšava čitljivost i održivost test koda. Framework takođe automatski upravlja timeout-ovima, retry mehanizmima i paralelnim izvršavanjem testova.

Framework podržava više browsera (Chromium, Firefox, WebKit) i omogućava testiranje u realnim uslovima kroz browser context-e, koji obezbeđuju izolaciju sesija bez potrebe za pokretanjem novog browser procesa. Ovo omogućava brže testove i simulaciju različitih korisnika, jezika, lokacija i uređaja.

Playwright nudi napredne debug i observability alate, uključujući trace viewer, video snimke, screenshot-ove i detaljne HTML izveštaje. Integracija sa CI/CD sistemima je jednostavna, a podrška za JavaScript/TypeScript omogućava snažan tip-safety i laku integraciju sa modernim frontend ekosistemom.

U praksi, Playwright je posebno pogodan za stabilnu UI automatizaciju, regresiona testiranja i smoke testove u agilnim i DevOps okruženjima, gde su brzina izvršavanja i pouzdanost ključni faktori.


<h3 id="init">Inicijalizacija playwright projekta</h2> 

Playwright za Node.js (JavaScript/TypeScript) se inicijalizuje pomoću CLI alata npm init playwright@latest, koji automatski postavlja kompletnu testnu infrastrukturu. Ovaj proces uključuje instalaciju Playwright Test runner-a, preuzimanje potrebnih browsera (Chromium, Firefox, WebKit), generisanje playwright.config fajla i osnovne strukture projekta. Playwright je u Node okruženju potpuno integrisan sa modernim frontend ekosistemom i koristi asinhroni model baziran na async/await, što omogućava čitljiv i deterministički test kod.

Playwright za Javu, .NET i Python deli isti osnovni koncept i API ponašanje, ali se razlikuje u načinu inicijalizacije i integracije. U Java okruženju Playwright se koristi kao biblioteka dodata preko Maven/Gradle-a i integriše se sa JUnit ili TestNG framework-ovima, uz sinhroni model izvršavanja i više boilerplate koda. .NET (C#) verzija se instalira putem NuGet-a, koristi async/await pristup i prirodno se uklapa u NUnit, xUnit ili MSTest ekosistem, nudeći dobru čitljivost i jaku tipizaciju. Python varijanta se instalira preko pip-a, najčešće se kombinuje sa PyTest-om i pogodna je za brzu automatizaciju i jednostavnije E2E scenarije, uz minimalnu konfiguraciju. U sva tri jezika Playwright zadržava istu funkcionalnost, stabilnost i multi-browser podršku, dok su razlike uglavnom vezane za jezičku sintaksu i testni ekosistem.

<h2 id="Osnovne-funkcionalnosti">Osnovne Playwright funkcionalnosti</h2> 

Playwright obezbeđuje skup osnovnih funkcija koje pokrivaju kompletan životni ciklus interakcije sa web aplikacijom, od pokretanja browsera do validacije UI stanja. Ove funkcije su dizajnirane tako da budu stabilne, čitljive i sinhronizovane sa stvarnim stanjem aplikacije.

Pokretanje browsera i konteksta je prva osnovna funkcionalnost. Playwright omogućava kreiranje browser instance (Chromium, Firefox ili WebKit) i jednog ili više browser context-a, koji predstavljaju izolovane korisničke sesije. Context-i omogućavaju paralelno testiranje više korisnika bez dodatnog pokretanja browser procesa, što značajno ubrzava testove i povećava stabilnost.

Navigacija i rad sa stranicama (Page) čine srž Playwright API-ja. Funkcije poput goto() omogućavaju pouzdanu navigaciju na URL, dok page objekat predstavlja jednu tab sesiju. Playwright automatski čeka da se stranica stabilizuje pre nego što dozvoli dalju interakciju, čime se izbegavaju problemi sa asinhronim učitavanjem sadržaja.

Interakcija sa elementima se obavlja kroz visokonivojske metode kao što su click(), fill(), type(), check() i selectOption(). Ove funkcije interno proveravaju da li je element vidljiv, omogućen i spreman za interakciju, čime se eliminiše potreba za ručnim wait-ovima i smanjuje flaky ponašanje testova.

Selektori i locatori predstavljaju jedan od ključnih tehničkih aspekata Playwright-a. Korišćenjem locator() API-ja, testovi postaju robusniji jer se elementi evaluiraju u realnom vremenu. Playwright podržava CSS, XPath, tekstualne i role-based selektore, uz preporuku korišćenja semantičkih lokatora radi dugoročne održivosti.

Asertacije i validacija stanja omogućavaju proveru očekivanog ponašanja aplikacije. Funkcije kao što su toHaveText(), toBeVisible() i toHaveURL() rade u kombinaciji sa auto-wait mehanizmom, što znači da Playwright čeka da se očekivano stanje ispuni pre nego što test padne.

Debugging i observability funkcije uključuju screenshot-ove, video snimke, trace fajlove i detaljne izveštaje. Playwright omogućava pauziranje testa, usporeno izvršavanje i pregled kompletnog toka testa kroz trace viewer, što značajno olakšava analizu grešaka.

Paralelno izvršavanje i konfiguracija su ugrađeni u Playwright ekosistem. Testovi se mogu pokretati paralelno, sa kontrolom broja worker-a, retry mehanizmima i različitim okruženjima, što omogućava efikasnu integraciju u CI/CD pipeline i skalabilno testiranje.

<h2 id="config">Playwright konfiguracija</h2> 
U Playwright-u, fajl playwright.config.ts služi kao centralno mesto za globalnu konfiguraciju testova.
Konfigurisanje browsera i projekata omogućava pokretanje istih testova u različitim browserima. U projects sekciji se definišu browseri poput Chromium-a, Firefox-a i WebKit-a, kao i njihova specifična podešavanja. Ovim pristupom se postiže cross-browser testiranje bez dupliranja test koda, a svaki projekat može imati sopstvene opcije kao što su viewport ili user agent.

Headless i headed režim se podešavaju globalno kroz use konfiguraciju. Headless mode se najčešće koristi u CI okruženju radi brzine i stabilnosti, dok se headed mode koristi lokalno za debugging. Ova konfiguracija omogućava jednostavno prebacivanje između režima bez menjanja testova.

Retry i paralelno izvršavanje testova se konfigurišu kroz opcije kao što su retries i workers. Retry mehanizam se tipično uključuje samo u CI okruženju kako bi se ublažio uticaj nestabilne infrastrukture, dok se broj worker-a ograničava radi kontrole opterećenja sistema.

Timeout podešavanja definišu maksimalno dozvoljeno vreme za izvršavanje testova i pojedinačnih akcija. Globalni timeout sprečava testove da se beskonačno izvršavaju, dok akcioni i expect timeout-i obezbeđuju dovoljno vremena za asinhrone operacije u aplikaciji.

Screenshot, video i trace opcije se koriste za lakše otkrivanje grešaka. Konfiguracijom se može definisati da se screenshot ili video snimci čuvaju samo prilikom pada testa, dok trace fajlovi omogućavaju detaljnu analizu kompletnog toka izvršavanja.

Base URL i okruženja se često podešavaju kako bi se testovi pokretali nad različitim okruženjima (dev, staging, prod). Definisanje baseURL opcije smanjuje dupliranje URL-ova u testovima i olakšava promenu okruženja bez izmene test koda.

Reporteri omogućavaju generisanje test izveštaja u različitim formatima. Najčešće se koristi HTML reporter za lokalni razvoj, dok se u CI okruženju dodaju i JSON ili JUnit reporteri za integraciju sa drugim alatima.

Global setup i teardown služe za izvršavanje zajedničkih operacija pre i posle celog test suite-a, kao što su login, priprema test podataka ili čišćenje resursa. Ova konfiguracija omogućava efikasnije testiranje i smanjuje ponavljanje koda u pojedinačnim testovima.

Ovakva konfiguracija čini playwright.config.ts ključnim delom test arhitekture i omogućava da testovi budu fleksibilni, skalabilni i prilagođeni različitim okruženjima.

<h2 id="Cucumber">Cucumber (Gherkin jezik)</h2> 

![Cucumber flow](images/cucumber-flow.png)

Cucumber opisuje kako se BDD testovi kreiraju, povezuju i izvršavaju od poslovnog zahteva do automatizovanog testa. Cilj je da obezbedi jasnu komunikaciju između biznisa, QA i developera, uz direktnu vezu između specifikacije i automatizacije.

Proces počinje pisanjem feature fajlova u Gherkin sintaksi (Given–When–Then). Feature fajlovi opisuju funkcionalnost sistema iz perspektive krajnjeg korisnika, koristeći prirodan jezik. Ovi scenariji služe kao živa dokumentacija i definišu očekivano ponašanje aplikacije pre nego što se napiše automatizacija.

Svaki korak iz feature fajla se mapira na odgovarajuću step definition metodu. Step definitions predstavljaju tehničku implementaciju Gherkin koraka i sadrže kod koji poziva Playwright (ili drugi automation alat) za interakciju sa aplikacijom. Ovim se postiže jasna separacija između šta sistem treba da radi i kako se to tehnički izvodi.

Pre i posle izvršavanja scenarija, Cucumber koristi hooks (Before, After) za inicijalizaciju i čišćenje testnog okruženja. U Playwright integraciji, hook-ovi se najčešće koriste za pokretanje browsera, kreiranje context-a i page-a, kao i za pravljenje screenshot-ova ili logovanje grešaka u slučaju pada testa.

Tokom izvršavanja, Cucumber parsira feature fajlove, pronalazi odgovarajuće step definitions i izvršava ih redosledom definisanim u scenariju. Svaki scenario se tretira kao nezavisna testna jedinica, što omogućava paralelno izvršavanje i stabilnije testiranje.

Na kraju, Cucumber generiše izveštaje (HTML, JSON, JUnit) koji prikazuju rezultate scenarija, step-ova i eventualnih grešaka. Ovi izveštaji se koriste za analizu kvaliteta, praćenje regresije i integraciju sa CI/CD pipeline-om.

U celini, Cucumber flow obezbeđuje strukturiran i transparentan proces testiranja, gde su zahtevi, testovi i automatizacija direktno povezani, čime se postiže bolja komunikacija, veća pokrivenost i lakše održavanje testova.

<h2 id="pom-design-pattern">Page object model - design pattern</h2> 

Page Object Model (POM) je dizajnerski obrazac u test automatizaciji koji uvodi sloj apstrakcije između test logike i korisničkog interfejsa aplikacije, tako što svaka stranica ili funkcionalna celina aplikacije ima svoju klasu sa definisanim elementima i akcijama. Ovim pristupom se postiže bolja čitljivost testova, smanjuje se dupliranje koda i olakšava održavanje, jer se promene u UI-ju rešavaju na jednom mestu bez potrebe za izmenom samih testova.

Pored boljeg održavanja, Page Object Model doprinosi i jasnijoj odgovornosti koda, jer testovi opisuju šta se verifikuje, dok page objekti definišu kako se interakcija sa stranicom izvršava. Ovakva separacija omogućava lakšu ponovnu upotrebu funkcionalnosti, jednostavnije onboardovanje novih članova tima i skalabilnost testnog framework-a kako aplikacija raste i postaje kompleksnija.

<h2 id="Playwright-vs-selenium">Playwright VS Selenium</h2> 

Playwright i Selenium su alati za automatizaciju web aplikacija, ali su dizajnirani sa različitim pristupom. Selenium je stariji i dugo je bio industrijski standard, dok je Playwright moderan framework napravljen da reši probleme stabilnosti i sinhronizacije koji su se godinama javljali u Selenium testovima.

Selenium koristi WebDriver protokol i oslanja se na eksterni browser driver (ChromeDriver, GeckoDriver), što često zahteva dodatnu konfiguraciju i ručno upravljanje wait-ovima. Testovi su fleksibilni i podržani u mnogo jezika, ali su češće sporiji i skloniji flaky ponašanju, posebno kod modernih, dinamičkih web aplikacija.

Playwright direktno komunicira sa browserima preko njihovih nativnih protokola, ima ugrađen auto-wait mehanizam, izolovane browser context-e i odlične debug alate (trace, video, screenshot). Zahvaljujući tome, testovi su brži, stabilniji i lakši za održavanje, uz minimalnu konfiguraciju.

Ukratko, Selenium je i dalje dobar izbor za legacy projekte i kompleksne enterprise ekosisteme, dok je Playwright bolji izbor za nove projekte i moderne aplikacije gde su brzina, pouzdanost i developer experience prioritet.

<h2 id="demonstracija">Demonstracija projekta za testiranje web aplikacija</h2> 

<h3 id="playwright-pokretanje">Pokretanje i pregled izvestaja za testove koji koriste Playwright runner</h3> 
Pokretanje tesing frameworka u lokalu zahteva da je instaliran u lokalu Node.js: latest 20.x, 22.x or 24.x.
U terminalu se pozicionarmo u root-u projekta i pokrenemo Playwright testove sa nekom od narednih komandi:

npx playwright test                             - pokrece sve playwright testove                       
npx playwright test --retries=1 --workers=2     - retry, paralelizam
npx playwright test --headed                    - fleg da se testovi pokrenu u headed modu
npx playwright test --headless                  - fleg da se testovi pokrenu u headless modu
npx playwright test products.api.spec.ts:25     - pokrece test sa odredjene linije 
npx playwright test products.api.spec.ts        - pokrece samo testove iz login.spec.ts fajla                        
npx playwright test -g "login"                  - pokrece testove koji u imenu sadrze “login”
npx playwright test --grep "@smoke|@sanity"     - pokrece testove koji sadrze @smoke ili @sanity tag
npx playwright test --grep-invert "@slow"       - izbaci testove sa tagom “@slow”


Kada se zavrsi izvršenje svih testova u terminalu ćemo dobiti mini izštaj o statusu izvršenja:

![Mini izvestaj](images/mini-izvestaj.png)


Kompletan test izveštaj možemo videti izvršavanjem komande:
 npx playwright show-report

 Primer test izvestaja:

![svi-testovi](images/svi-testovi.png)

 Primer test izvestaja kada se otvori 1 od testova:

![jedan-test](images/jedan-test.png)

Primer test izvestaja za test koji se nije uspešno izvršio:

![failed](images/failed.png)

<h3 id="cucumber-pokretanje">Pokretanje i pregled izvestaja za testove koji koriste Cucumber runner</h3> 

U terminalu se pozicionarmo u root-u projekta i pokrenemo Cucumber testove sa nekom od narednih komandi:
npx cucumber-js                                   - Pokreće sve .feature fajlove sa default konfiguracijom
npx cucumber-js features/**/*.feature             - Sa putanjom do feature fajlova
npx cucumber-js --tags "@smoke"                   - Pokretanje po tagovima
npx cucumber-js features/login.feature:12         - Jedan scenario

Kada se zavrsi izvršenje svih testova u terminalu ćemo dobiti mini izštaj o statusu izvršenja:

![Mini izvestaj cucumber](images/mini-cucumber-izvestaj.png)

Kompletan test izveštaj možemo videti izvršavanjem komande:
start reports/cucumber.html

 Primer test izvestaja:

![svi-testovi-cucumber-part 1](images/svi-part-1.png)
![svi-testovi-cucumber-part 2](images/svi-part-2.png)


<h2 id="zaključak">Zaključak</h2> 
Playwright testovi predstavljaju moderan i pouzdan pristup automatizaciji web aplikacija, jer kombinuju visoke performanse, ugrađeni auto-wait mehanizam i bogate debug mogućnosti. Zahvaljujući direktnoj komunikaciji sa browserima i izolovanim browser context-ima, Playwright omogućava stabilne i brze E2E testove uz minimalnu konfiguraciju, što ga čini odličnim izborom za savremene frontend aplikacije i CI/CD okruženja.

Korišćenje Playwright Test Runner-a dodatno unapređuje testnu arhitekturu kroz paralelno izvršavanje, retry mehanizme i centralizovanu konfiguraciju. Testovi su čitljivi, deterministički i lako se održavaju, posebno u kombinaciji sa dizajnerskim obrascima poput Page Object Model-a, što doprinosi dugoročnoj skalabilnosti automatizacionog rešenja.

Cucumber + Playwright donosi dodatnu vrednost kroz BDD pristup, gde se poslovni zahtevi jasno mapiraju na automatizovane testove pisane u Gherkin formatu. Ova kombinacija omogućava bolju komunikaciju između QA, developera i biznis strana, dok Playwright obezbeđuje tehničku stabilnost i performanse. Kao celina, Cucumber Playwright testovi predstavljaju snažno rešenje za timove koji žele jasnu specifikaciju ponašanja sistema uz robusnu i modernu automatizaciju.
