# Pannello server

Pannello in React che mostra lo stato dei server della Piattaforma Ordini: riepilogo per stato, CPU media, server più lento, una scheda per ogni server, un server cercato per nome e gli avvisi.

I dati sono inventati e sono in `src/dati.js`. In `src/dati-blackout.js` c'è una versione con tutti i server offline, per il caso limite

## Come avviarlo

```
npm install
npm run dev
```

## Stato dei server

- **Offline**: il server non risponde
- **Critico**: CPU al 90% o più
- **Attenzione**: CPU al 70% o più
- **OK**: tutto il resto

Le soglie sono in `src/calcoli.js`.
