# 🕵️‍♂️ Case #404 — Micro-Mystery Game

![Progetto](https://img.shields.io/badge/Progetto-Classe_5C_Liceo_Tecnologico_E._Barsanti-1f6feb?style=for-the-badge)

Un gioco investigativo testuale basato su chat e schede indizio, progettato con approccio **mobile-first** e adattivo per schermi desktop.  
L'applicazione è installabile su smartphone sia come **Progressive Web App (PWA)** tramite Service Worker, sia come **APK Android nativo** compilato automaticamente tramite GitHub Actions senza dipendenze esterne.

---

## 📱 Gioca o Installa Subito (Sempre Aggiornato)

Inquadra uno dei due QR Code con la fotocamera del tuo dispositivo. I link vengono configurati automaticamente da GitHub Actions in base al repository corrente (inclusi eventuali fork) e puntano sempre all'ultima build pubblicata:

| 🌐 Versione Web / PWA (Desktop, iOS & Android) | 🤖 Scarica ultimo APK (Android) |
| :---: | :---: |
| ![QR Web App](https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://orientamentobarsanti.github.io/case-404/) | ![QR Android APK](https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=https://github.com/orientamentobarsanti/case-404/releases/download/latest/Case-404-latest.apk) |
| **[Apri nel Browser](https://orientamentobarsanti.github.io/case-404/)** *(Ctrl + Click per nuova scheda)* | **[Download Diretto APK](https://github.com/orientamentobarsanti/case-404/releases/download/latest/Case-404-latest.apk)** |

> **Nota su GitHub:** Per policy di sicurezza, GitHub blocca l'apertura automatica in una nuova scheda dai file Markdown. Per non chiudere il repository, fai **Click con la rotellina del mouse** oppure **Ctrl + Click** (Mac: `Cmd + Click`) sul link *Apri nel Browser*.
>
> **Installazione PWA (iOS / Android):** Apri il link Web su Safari o Chrome e seleziona **"Aggiungi a schermata Home"** oppure **"Installa App"** per avviare il gioco a schermo intero e utilizzarlo offline.

---

## ⚙️ Configurazione Iniziale su GitHub (Solo la prima volta)

Dopo aver caricato il progetto su GitHub (o dopo aver effettuato un **Fork**), abilita due impostazioni affinché le GitHub Actions possano pubblicare il sito web, aggiornare i QR Code e generare la Release dell'APK:

1. **Abilita GitHub Pages tramite Actions:**
   * Vai nella scheda **Settings** del tuo repository.
   * Nel menu laterale sinistro clicca su **Pages**.
   * Sotto la voce **Build and deployment → Source**, seleziona **GitHub Actions** dal menu a tendina.

2. **Concedi i permessi di scrittura ai Workflow:**
   * Torna in **Settings** e nel menu laterale espandi **Actions → General**.
   * Scorri fino alla sezione **Workflow permissions**.
   * Seleziona **Read and write permissions** e clicca su **Save** (necessario per aggiornare automaticamente i link nel `README.md` e pubblicare il file `.apk` nelle Releases).

3. **Avvia il primo deploy:**
   * Effettua un qualsiasi push sul branch `main` (oppure vai nella scheda **Actions**, seleziona il workflow **Build Web PWA & Native WebView APK** e clicca su **Run workflow**).

---

## 📂 Struttura del Progetto

Il repository mantiene una struttura minimale priva di librerie di terze parti o file binari superflui:

```text
case-404/
├── .github/
│   └── workflows/
│       └── build.yml
├── www/
│   ├── index.html
│   ├── style.css
│   ├── app.js
│   ├── manifest.json
│   ├── sw.js
│   └── icon.svg
├── LICENSE
└── README.md
```

---

## 📄 Dettaglio dei Singoli File

### 1. Automazione CI/CD (`.github/workflows/`)
* **`.github/workflows/build.yml`**  
  Pipeline automatica di GitHub Actions eseguita ad ogni `push` sul branch `main`. Svolge tre operazioni:
  * **Auto-configurazione README:** Rileva dinamicamente proprietario e nome del repository tramite regex e variabili GitHub (`github.repository_owner` e `github.event.repository.name`), aggiornando gli URL e i QR Code nel `README.md` al primo push o su eventuali fork.
  * **Pubblicazione Web (GitHub Pages):** Pubblica l'intera cartella `www/` rendendo il gioco accessibile via browser e installabile come PWA.
  * **Compilazione APK Android Nativo:** Genera al volo un progetto Android minimale in Java basato su `WebView` a schermo intero, incorpora tutti i file della cartella `www/` dentro `assets/www` (per garantire il funzionamento offline), compila l'APK con Gradle e aggiorna la GitHub Release fissa taggata come `latest`.

### 2. Applicazione Web & PWA (`www/`)
* **`www/index.html`**  
  Struttura HTML5 dell'applicazione. Definisce la barra superiore (`CASE #404`), i pulsanti di controllo (installazione PWA e reset partita), i tab di navigazione per smartphone (`Terminale` e `Schede`) e i contenitori per i messaggi della chat e le carte indizio.
* **`www/style.css`**  
  Foglio di stile CSS responsive con tema scuro in stile terminale investigativo. Su schermi stretti (smartphone) mostra una vista alla volta tramite tab; su schermi larghi (tablet orizzontali e desktop con larghezza minima di 768px) affianca automaticamente la chat e il fascicolo indizi in una griglia a due colonne.
* **`www/app.js`**  
  Motore logico e narrativo del gioco. Contiene:
  * **`EVIDENCE_DB`**: Il database delle schede indizio (rapporti, log di accesso, deposizioni, metadati di rete).
  * **`STORY`**: L'albero dei dialoghi interattivi, le risposte dei personaggi, le scelte multiple del giocatore e le condizioni di vittoria o sconfitta.
  * **Gestione PWA**: Registra il Service Worker (`sw.js`) e gestisce il pulsante dedicato all'installazione rapida su dispositivo mobile (`beforeinstallprompt`).
* **`www/manifest.json`**  
  Web App Manifest necessario per rendere il sito installabile come applicazione nativa sul telefono (`display: standalone`). Imposta il nome dell'app, i colori della barra di sistema, l'orientamento e i percorsi relativi delle risorse.
* **`www/sw.js`**  
  Service Worker per la gestione della cache locale. Salva tutti gli asset statici al primo avvio, permette al gioco di funzionare senza connessione Internet e aggiorna automaticamente la cache quando viene rilasciata una nuova versione.
* **`www/icon.svg`**  
  Icona vettoriale leggera (`#404 CLASSIFIED`) usata sia come favicon nelle schede del browser sia come icona dell'applicazione nella schermata Home del telefono.

### 3. Licenza e Documentazione (Root)
* **`LICENSE`**  
  File di licenza **GNU General Public License v3.0 (GPL-3.0)**, che garantisce la libertà di utilizzare, studiare, condividere e modificare il codice sorgente del progetto mantenendo gli stessi diritti sulle opere derivate.
* **`README.md`**  
  Documentazione principale del progetto: contiene i QR Code dinamici auto-configurati, la guida alla configurazione su GitHub e la descrizione completa dell'architettura dei file.