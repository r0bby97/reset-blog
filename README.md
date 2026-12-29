# Reset

Mehr Energie. Weniger Stress. Dein Reset für den Alltag.

Reset ist ein Blog über Training, Ernährung, Erholung und Motivation.
Besucher können Artikel lesen, durchsuchen und nach Kategorien filtern.
Angemeldete Benutzer können außerdem Kommentare schreiben und bearbeiten.

Fitness und Gesundheit haben in meinem Leben einen großen Stellenwert.
Außerdem wird das Thema immer beliebter. Deshalb habe ich mich dafür
entschieden.

Das Projekt ist meine Abschlussarbeit im React-Kurs von velpTEC.

![Startseite mit Suche, Kategorien und Artikelkarten](docs/screenshot.jpg)

## Funktionen

- Übersicht mit Artikelkarten und eine eigene Seite für jeden Artikel
- Suche nach Titel, Filter nach Kategorie und Seitenzahlen
- An- und Abmelden mit Beispielbenutzern
- Kommentare lesen, schreiben und eigene bearbeiten
- Hinweise beim Laden, bei Fehlern und bei unbekannten Seiten
- Angepasst für Handy, Tablet und Desktop

## Technik

- React, TypeScript und Vite
- React Router für die Seiten
- TanStack Query und `fetch` zum Laden und Speichern der Daten
- React Hook Form und Zod für die Formulare
- Tailwind CSS für die Gestaltung
- json-server als Test-API

## Projekt starten

```bash
npm install
npm run server   # Test-API auf http://localhost:4000
npm run dev      # App auf http://localhost:5173
```

`server` und `dev` müssen in zwei getrennten Terminals laufen.

Die Adresse der API steht in `.env`. Die Beispielbenutzer für die
Anmeldung stehen in `db.json`.

## Projektstruktur

```text
src/
├── api/          Anfragen an die Test-API
├── components/   wiederverwendbare Teile wie Header, Karten und Formulare
├── contexts/     Anmeldestatus
├── hooks/        eigene Hooks
├── pages/        eine Komponente pro Seite
├── types.ts      gemeinsame Typen
└── utils/        Datumsformat
```

## Quellen der Artikel

Die Artikel basieren auf Texten von US-Gesundheitsbehörden und wurden
übersetzt und bearbeitet. Unter jedem Artikel ist die Quelle verlinkt.
Die Leserkommentare sind ausgedacht.

## Hinweis

Die Anmeldung dient nur zur Übung. json-server schützt keine Passwörter
und prüft keine Berechtigungen.

## Reflexion

Am schönsten war für mich der Moment, als die Seite zum ersten Mal richtig
angezeigt wurde. Ab da konnte ich sie Schritt für Schritt erweitern und habe
jede Änderung direkt gesehen. Mit Tailwind ging das Gestalten richtig schnell.
Auch die Live-Suche finde ich super, weil sie sofort reagiert.

Schwieriger waren die Sachen, die ich vorher noch nie benutzt hatte. Das fing
schon mit json-server an. Die Aufgabe hat ihn zwar vorgegeben, aber eine eigene
Test-API mit eigenen Daten hatte ich bis dahin noch nicht aufgebaut. Ich musste
mir also erst überlegen, wie Artikel, Kommentare und Benutzer in der `db.json`
aussehen sollen und wie ein Kommentar zu seinem Artikel findet.

Genau da kam auch gleich das erste Problem: `comments?articleId=1` hat einfach
nichts gefunden. Der Grund war, dass json-server aus der `1` eine Zahl macht,
die ID in meinen Daten aber ein Text ist. Mit `articles/1?_embed=comments` hat
es dann geklappt, weil die Kommentare so direkt mit dem Artikel geladen werden.

Bei der Suche fiel beim Testen auf, dass beim schnellen Tippen Buchstaben
verloren gehen können. Der Suchbegriff steht in der Adresse, und React Router
aktualisiert sie leicht verzögert. Mit `useTransitions={false}` war das
behoben. Damit die Karten beim Suchen und Blättern nicht flackern, bleiben mit
`keepPreviousData` die alten so lange stehen, bis die neuen da sind.

Vieles davon kannte ich vorher nicht. Jetzt verstehe ich besser, wie Daten, API
und Oberfläche zusammenspielen. Und ich habe gemerkt, wie viel man erst findet,
wenn man die Seite wirklich ausprobiert.

## Checkliste

> Nur für mich, vor der Abgabe löschen.

**Pflicht**

- [ ] Eigene Kommentare löschen

**Extras**

- [ ] Dark Mode
- [ ] Merkliste für Artikel
- [ ] Automatische Tests
- [ ] Profilseite nur für angemeldete Benutzer
- [ ] Deutsch und Englisch

**Abgabe**

- [ ] Funktionen, Technik und Reflexion in der README aktualisieren
- [ ] Screenshot erneuern
- [ ] Diese Checkliste löschen
- [ ] ZIP ohne `node_modules` und `dist` erstellen und testen
- [ ] ZIP in Moodle hochladen (Frist: 15.05.2027)
