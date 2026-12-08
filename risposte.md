# Risposte

## 1. Il pulsante Riavvia

Non si fa perché le props sono in sola lettura, un componente non deve cambiare quello che riceve. Il dato online sta in dati.js, lo prende App e lo passa fino a SchedaServer. Se SchedaServer lo cambia da solo React non se ne accorge e la pagina non si aggiorna. Dovrebbe cambiarlo App, che è quella che ha i dati. Per farlo però manca ancora useState, che vediamo nella settimana 8

## 2. Lo stato calcolato due volte

Perché la regola per lo stato c'è solo in statoServer. Sia SchedaServer per il colore sia contaPerStato per i numeri usano la stessa funzione sugli stessi dati, quindi il risultato è per forza lo stesso. Se avessi scritto le soglie in due posti diversi potrebbero non coincidere (ma non è questo il caso).

## 3. Chi riceve cosa (BadgeStato)

BadgeStato riceve solo lo stato perché gli serve solo quello per scegliere colore e scritta. Così è più semplice, lo posso riusare dove voglio anche fuori dalle schede, e non può rovinare i dati del server.
