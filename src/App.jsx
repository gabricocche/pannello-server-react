import "./App.css"
import { sistema, servers, avvisi } from "./dati"
import { contaPerStato, cpuMedia, piuLento, trovaServer } from "./calcoli"
import Intestazione from "./Intestazione"
import Riepilogo from "./Riepilogo"
import GrigliaServer from "./GrigliaServer"
import ServerInEvidenza from "./ServerInEvidenza"
import Avvisi from "./Avvisi"

function App() {
  const online = servers.filter(s => s.online).length
  const cercato = "db-01"

  return (
    <div className="pannello">
      <Intestazione
        nome={sistema.nome}
        aggiornato={sistema.aggiornato}
        online={online}
        totale={servers.length}
      />
      <Riepilogo
        ok={contaPerStato(servers, "ok")}
        attenzione={contaPerStato(servers, "attenzione")}
        critici={contaPerStato(servers, "critico")}
        offline={contaPerStato(servers, "offline")}
        mediaCpu={cpuMedia(servers)}
        lento={piuLento(servers)}
      />
      <GrigliaServer servers={servers} />
      <ServerInEvidenza cercato={cercato} server={trovaServer(servers, cercato)} />
      <Avvisi elenco={avvisi} />
    </div>
  )
}

export default App

/*
Domande richiesta 8

1) Con 7 server nella griglia se ne vedono sempre 6, perché le schede le ho scritte
a mano da servers[0] a servers[5] e quindi il settimo non esce. Con 5 server invece
servers[5] è undefined e la pagina diventa bianca, perché SchedaServer prova a
leggere i dati di un server che non c'è.

2) Il flusso unidirezionale: i dati stanno in App e scendono ai componenti con le
props. I componenti mostrano solo quello che ricevono, quindi se cambio i dati in
App cambia tutto da solo senza toccare i componenti.
*/
