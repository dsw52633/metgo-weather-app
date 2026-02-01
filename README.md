# MetGo 🌤️  
Projekt zaliczeniowy – Programowanie Front-end

## Opis projektu
MetGo to aplikacja front-endowa napisana w React, służąca do prezentacji prognozy pogody dla wybranych miast.  
Projekt został wykonany jako projekt zaliczeniowy z przedmiotu Programowanie Front-end.
Wykorzystałem szablon projektowy udostępniony przez prowadzącego.

Aplikacja wykorzystuje dane statyczne (mockowane) zapisane w kodzie – zgodnie z wymaganiami zaliczenia nie ma obowiązku korzystania z rzeczywistych API pogodowych.

---

## Funkcjonalności
Projekt spełnia wszystkie wymagania konieczne.

- wyświetlanie listy dla 5 różnych miejscowośći na ekranie głównym,
- możliwość przejścia do szczegółowego widoku wybranej miejscowości,
- prezentacja:
  - bieżącej temperatury (°C),
  - bieżących warunków pogodowych (w formie ikony),
  - prognozy pogody na 5 dni,
  - prawdopodobieństwa opadów (%),
  - rodzaju i ilości opadów (mm/m²),
  - prędkości i kierunku wiatru,
  - stopnia zachmurzenia (%),
- spójne nazewnictwo w całej aplikacji,
- przełączanie widoków bez przeładowania strony,
- zastosowanie stylów CSS (czytelne kafelki, zielone tło aplikacji).

---

## Technologie
- **React**
- **Hooks**:
  - `useState`
  - `useEffect`
  - `useCallback`
  - `useMemo`
- CSS
- Node.js + npm

---

## Jak uruchomić projekt

### 1. Wymagania
- Node.js (zalecana wersja: **20.x**)
- npm

Następnie należy zainstalować biblioteki wymagane do uruchomienia projektu:

npm install

Potem projekt można uruchomić w przeglądarce używając polecenia:

npm start


Aplikacja uruchomi się domyślnie pod adresem:

http://localhost:3000


