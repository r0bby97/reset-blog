# Reset

Mehr Energie. Weniger Stress. Dein Reset für den Alltag.

**[Live-Demo öffnen](https://r0bby97.github.io/reset-blog/)**

> **In English:** Reset is a fitness and health blog built with React and
> TypeScript. Visitors can search and filter articles, and signed-in users can
> write comments. It was my final project in velpTEC's React course. The rest
> of this README and the app itself are in German.

Reset ist ein Blog über Training, Ernährung, Erholung und Motivation.
Besucher können Artikel lesen, durchsuchen und nach Kategorien filtern.
Angemeldete Benutzer können außerdem Kommentare schreiben und ihre eigenen
bearbeiten oder löschen.

Fitness und Gesundheit haben in meinem Leben einen großen Stellenwert.
Außerdem wird das Thema immer beliebter. Deshalb habe ich mich dafür
entschieden.

Das Projekt ist meine Abschlussarbeit im React-Kurs von velpTEC.

| Hell | Dunkel |
| --- | --- |
| ![Startseite im hellen Design](docs/screenshot-light.jpg) | ![Startseite im dunklen Design](docs/screenshot-dark.jpg) |

## Aufgabenstellung

Entwickelt werden sollte eine interaktive Webanwendung, die einen Blog
darstellt. Sie sollte Artikel anzeigen, Kommentare ermöglichen und eine
einfache Benutzerverwaltung haben.

## Umgesetzte Anforderungen

| Anforderung | Umsetzung |
| --- | --- |
| Setup und Struktur | React-Projekt mit Vite und TypeScript, Ordner nach Aufgaben getrennt |
| Grundlegende Komponenten | Header, Footer, Navigation, Artikelkarten und Detailseite |
| Datenverwaltung | State und Props, Artikel und Kommentare werden mit `fetch` geladen |
| Benutzerinteraktion | Kommentare schreiben und bearbeiten, An- und Abmelden |
| Suche, Filter und Seiten | Suche nach Titel, Filter nach Kategorie, maximal 10 Artikel pro Seite |
| Styling | Tailwind CSS, angepasst für Handy, Tablet und Desktop |
| Dokumentation | Kommentare im Code und diese README |

## Zusätzlich umgesetzt

Diese Punkte waren nicht verlangt:

- **Kommentare löschen:** nur eigene und erst nach einer Rückfrage
- **Merkliste:** Artikel merken, getrennt für jeden Benutzer. Die Seite ist
  nur nach der Anmeldung erreichbar
- **Dark Mode:** umschaltbar, die Auswahl bleibt gespeichert
- **Fehlermeldung statt leerer Seite:** Stürzt eine Seite ab, bleibt die
  Navigation benutzbar
- **Lazy Loading:** Einige Seiten werden erst beim Öffnen geladen. Der erste
  Aufruf braucht dadurch rund 30 % weniger JavaScript
- **Tests:** 20 automatische Tests für wichtige Funktionen
- **GitHub Actions:** prüft bei jedem Pull Request Code, Tests und Build und
  veröffentlicht die Live-Demo
- **Docker:** startet App und Test-API mit einem Befehl

## Technik

- React, TypeScript und Vite
- React Router für die Seiten
- TanStack Query und `fetch` zum Laden und Speichern der Daten
- React Hook Form und Zod für die Formulare
- Zustand für die Merkliste
- Tailwind CSS für die Gestaltung
- Vitest und React Testing Library für die Tests
- json-server als Test-API
- Docker und nginx
- GitHub Actions

## Live-Demo

Die [Live-Demo](https://r0bby97.github.io/reset-blog/) läuft auf GitHub Pages.
Dort gibt es keinen Server, deshalb kommen die Daten direkt aus dem Browser.
Kommentare lassen sich schreiben, bearbeiten und löschen, sind aber nur im
eigenen Browser sichtbar.

Zum Ausprobieren gibt es einen Beispielbenutzer:

- **Benutzername:** `Robert`
- **Passwort:** `secret123`

### Lighthouse

Startseite der Live-Demo, gemessen am 30.12.2026:

| Bereich | Handy | Desktop |
| --- | --- | --- |
| Leistung | 100 | 100 |
| Barrierefreiheit | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

## Projekt starten

```bash
npm install
npm run server   # Test-API auf http://localhost:4000
npm run dev      # App auf http://localhost:5173
```

`server` und `dev` müssen in zwei getrennten Terminals laufen.

Die Adresse der API steht in `.env`. Die Beispielbenutzer für die
Anmeldung stehen in `db.json`.

### Mit Docker

```bash
docker compose up --build
```

Die App läuft dann auf http://localhost:8080. Port 4000 muss frei sein.
Neue Kommentare verschwinden wieder, wenn die Container mit
`docker compose down` entfernt werden.

### Tests

```bash
npm test
```

## Projektstruktur

```text
src/
├── api/          Anfragen an die Test-API
├── components/   wiederverwendbare Teile wie Header, Karten und Formulare
├── contexts/     Anmeldestatus
├── demo/         Daten für die Live-Demo ohne Server
├── hooks/        eigene Hooks
├── pages/        eine Komponente pro Seite
├── stores/       gespeicherte Merkliste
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
