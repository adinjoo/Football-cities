# FOOTBALL CITIES PRO

Napredni početni projekat za fudbalsku igru.

## Šta je uključeno
- 10 rundi, 8 kategorija, 2–10 igrača na jednom uređaju.
- Bodovanje: jedinstven tačan odgovor 20; različiti tačni odgovori 10; ponovljen odgovor 5; prazno/nevažeće 0.
- Pozicije igrača se razdvajaju na golmana, odbranu, vezni red i napad.
- Legende su odvojene od aktivnih igrača.
- Serverski API sloj za API-Football: lige, klubovi, aktuelni sastavi, treneri, stadioni i pretraga profila.
- Cache na serveru da se smanji broj API zahtjeva.

## Pokretanje
1. Instaliraj Node.js 18 ili noviji.
2. Raspakuj ZIP i otvori terminal u folderu `football_cities_pro`.
3. Pokreni `npm install`.
4. Kopiraj `.env.example` u `.env`.
5. U `.env` unesi API ključ koji dobiješ od API-Football naloga.
6. Pokreni `npm start`.
7. Otvori `http://localhost:3000`.

## Ograničenja koja treba znati
- API-Football ima podatke za veliki broj takmičenja, ali ne garantuje jednaku pokrivenost svake lige, sastava ili pozicije.
- Besplatni plan ima 100 zahtjeva dnevno; API provider prikazuje cijene i limite na svojoj stranici.
- Ne postoji pošten način da se tvrdi da baza obuhvata baš svakog aktivnog fudbalera na svijetu.
- Za stvarno online partije između različitih uređaja treba dodati autentifikaciju, sobe i real-time servis (npr. WebSocket/Firebase/Supabase). Ovaj paket još nije hostovana online igra.
- Legende treba održavati kao odvojenu, ručno provjerenu listu penzionisanih igrača. Nemoj koristiti aktuelne sastave za kategoriju legenda.

## API rute
- `GET /api/health`
- `GET /api/leagues?season=2026`
- `GET /api/teams?league=ID&season=2026`
- `GET /api/squad/TEAM_ID`
- `GET /api/coach/TEAM_ID`
- `GET /api/venue?search=NAME`
- `GET /api/player-search?search=NAME`

API ključ se čuva na serveru u `.env`, ne u HTML-u.
