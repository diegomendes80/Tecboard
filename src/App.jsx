import { useState } from "react";
import "./App.css";
import { FormEvent } from "./components/FormEvent";
import { Tema } from "./components/Tema";
import { Banner } from "./components/Banner";
import { CardEvento } from "./components/CardEvento";

function App() {
  const [count, setCount] = useState(0);
  const temas = [
    {
      id: 1,
      nome: "front-end",
    },
    {
      id: 2,
      nome: "back-end",
    },
    {
      id: 3,
      nome: "devops",
    },
    {
      id: 4,
      nome: "inteligência artificial",
    },
    {
      id: 5,
      nome: "data science",
    },
    {
      id: 6,
      nome: "cloud",
    },
  ];

  const [eventos, setEventos] = useState([
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_1.png",
      tema: temas[0],
      data: new Date(2025, 4, 20),
      titulo: "Mulheres no Front",
      descricao:
        "Valorizando e impulsionando a participação feminina no desenvolvimento front-end.",
    },
    // {
    //   capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_2.png",
    //   tema: temas[0],
    //   data: new Date(2025, 4, 20),
    //   titulo: "Pixel & Code",
    //   descricao: "Meetup unindo design e desenvolvimento front-end para explorar tendências em UI."
    // },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_3.png",
      tema: temas[1],
      data: new Date(2025, 4, 20),
      titulo: "Back-End Masters",
      descricao:
        "Performance e inovação no back-end, conectando especialistas e entusiastas.",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_4.png",
      tema: temas[1],
      data: new Date(2025, 4, 20),
      titulo: "Code to Core",
      descricao:
        "Workshop que explora a essência do back-end, escalabilidade e boas práticas.",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_5.png",
      tema: temas[1],
      data: new Date(2025, 4, 20),
      titulo: "Server Side Summit",
      descricao:
        "Evento dedicado a tecnologias e estratégias para desenvolvimento back-end.",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_6.png",
      tema: temas[2],
      data: new Date(2025, 4, 20),
      titulo: "DevOps Evolution",
      descricao:
        "Congresso sobre automação, CI/CD, cultura DevOps, tendências e inovações.",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_7.png",
      tema: temas[3],
      data: new Date(2025, 4, 20),
      titulo: "Deep Learning Days",
      descricao: "Imersão sobre IA, redes neurais e aprendizado profundo.",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_8.png",
      tema: temas[3],
      data: new Date(2025, 4, 20),
      titulo: "IA na palma da mão",
      descricao:
        "Workshop IA em dispositivos móveis, aplicando a tecnologia em soluções acessíveis.",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_9.png",
      tema: temas[3],
      data: new Date(2025, 4, 20),
      titulo: "IA Segura e Acessível",
      descricao:
        "Palestra sobre segurança e inclusão em soluções baseadas em inteligência artificial.",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_10.png",
      tema: temas[4],
      data: new Date(2025, 4, 20),
      titulo: "Data Pulse",
      descricao:
        "Congresso sobre dados nas decisões estratégicas, análise e inovações da ciência de dados.",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_11.png",
      tema: temas[4],
      data: new Date(2025, 4, 20),
      titulo: "Data Revolution",
      descricao:
        "Palestra sobre últimas tendências em big data, análise e inteligência empresarial.",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_12.png",
      tema: temas[4],
      data: new Date(2025, 4, 20),
      titulo: "Driven by Data",
      descricao:
        "Minicurso sobre como dados impulsionam decisões e inovações para o futuro.",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_13.png",
      tema: temas[4],
      data: new Date(2025, 4, 20),
      titulo: "SQL Summit",
      descricao:
        "Ciclo de palestras com especialistas do universo dos bancos de dados SQL.",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_14.png",
      tema: temas[5],
      data: new Date(2025, 4, 20),
      titulo: "SkyTech Summit",
      descricao:
        "Palestra sobre tendências em computação em nuvem, escalabilidade e infraestrutura.",
    },
    {
      capa: "https://raw.githubusercontent.com/viniciosneves/tecboard-assets/refs/heads/main/imagem_15.png",
      tema: temas[5],
      data: new Date(2025, 4, 20),
      titulo: "Mundo Cloud",
      descricao:
        "Encontro de especialistas e entusiastas para discutir novidades da tecnologia cloud.",
    },
  ])

  function addEvento(evento){
      setEventos([...eventos, evento])
  }

  return (
    <main>
      <header>
        <img src="/logo.png" alt="TecBoard Logo" />
      </header>

      <Banner />

      <FormEvent temas={temas} aoSubmeter={addEvento}/>

      {/* iteramos sobre a lista de temas usando uma função básica do javascript, o map.  */}
      {temas.map((tema) => {
        return (
          <section className="temas" key={tema.id}>
            <Tema tema={tema} />

            <section className="eventos">
              {eventos.map((evento, index) => {
                if (evento.tema.id === tema.id) {
                  return <CardEvento key={index} evento={evento} />;
                }
              })}
            </section>
          </section>
        );
      })}
    </main>
  );
}

export default App;
