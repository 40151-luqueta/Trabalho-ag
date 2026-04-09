import { useState } from 'react'
import './App.css'
import logo from "./assets/rock.png"
import insta from "./assets/instagram.svg"
import tkk from "./assets/tik-tok.svg"
import yt from "./assets/youtube.svg"

export default function App() {

  const PLANOS = {
    instagram: {
      nome: "Publicidade Instagram",
      tempo: "3 dias",
      publicacoes: 5,
      preco: 150
    },
    tiktok: {
      nome: "Publicidade TikTok",
      tempo: "2 dias",
      publicacoes: 3,
      preco: 120
    },
    youtube: {
      nome: "Publicidade YouTube",
      tempo: "5 dias",
      publicacoes: 2,
      preco: 200
    }
  }

  const [plano, setPlano] = useState(null)

  const podeComprar = plano ? plano.preco <= 180 : false

  return (
    <main>

      <div className="inicio">
        <img src={logo} alt="logo" />
        <h1>RockContent</h1>

        <div className="botoes">
          <button 
            className="sociais"
            onClick={() => setPlano(PLANOS.instagram)}
          >
            <img src={insta} alt="" />
          </button>

          <button 
            className="sociais"
            onClick={() => setPlano(PLANOS.tiktok)}
          >
            <img src={tkk} alt="" />
          </button>

          <button 
            className="sociais"
            onClick={() => setPlano(PLANOS.youtube)}
          >
            <img src={yt} alt="" />
          </button>
        </div>
      </div>

      {plano && (
        <div className="resultado">
          <p><strong>Nome:</strong> {plano.nome}</p>
          <p><strong>Tempo para produção:</strong> {plano.tempo}</p>
          <p><strong>Publicações:</strong> {plano.publicacoes}</p>
          <p><strong>Preço:</strong> R$ {plano.preco}</p>
          <p>
            <strong>Você pode adquirir esse plano?</strong> {podeComprar ? "Sim" : "Não"}
          </p>
        </div>
      )}

    </main>
  )
}