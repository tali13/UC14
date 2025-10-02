import React from "react";
import Jogador from "./components/Jogador";
import Titulo from "./components/Titulo";
import leoHospicio from "../src/assets/leoHospicio.jpeg";
import lucasHospicio from "../src/assets/lucasHospicio.jpeg";
import henriqueHospicio from "../src/assets/henriqueHospicio.jpeg";
import luutComCabelo from "../src/assets/luutComCabelo.jpeg";
import vitor from "../src/assets/vitor.jpeg";
import dalvanaCalva from "../src/assets/dalvanaCalva.jpeg";
import daniel from "../src/assets/daniel.png";
import arthur from "../src/assets/arthur.png";
import Nat from "../src/assets/Nat.png";
import fre from "../src/assets/fre.png";
import leandra from "../src/assets/leandra.jpeg";

export default function App() {
//array de objetos representando os jogadores
// cada objeto tem id e as propriedades nome, imagem , posicao , time e avaliacao
 const jogadores = [
    {id: 1, 
  nome: "lucas hospicio",
   imagem: lucasHospicio, 
   posicao: "Atacante", 
   time: "Al-Hilal",
   avaliacao: 9.5
  },

  {id: 2, 
  nome: "leo senac hospicio",
   imagem: leoHospicio, 
   posicao: "Goleiro", 
   time: "java",
   avaliacao: 9.3
  },

   {id: 3, 
  nome: "henrique hospicio",
   imagem: henriqueHospicio, 
   posicao: "Zagueiro", 
   time: "java",
   avaliacao: 9.8
  },
     {id: 4, 
  nome: "luut com cabelo",
   imagem: luutComCabelo, 
   posicao: " Laterais ", 
   time: "front",
   avaliacao: 9.1
  },

      {id: 5, 
  nome: "vitor cabeludo",
   imagem: vitor, 
   posicao: "Volantes ", 
   time: "java",
   avaliacao: 8.1
  },
      {id: 6, 
  nome: "dalvana calva",
   imagem: dalvanaCalva, 
   posicao: "Meias ", 
   time: "java",
   avaliacao: 7.1
  },

       {id: 7, 
  nome: "daniel",
   imagem: daniel, 
   posicao: "Pontas ", 
   time: "c++",
   avaliacao: 10.0
  },

      {id: 8, 
  nome: "arthur",
   imagem: arthur, 
   posicao: "Centroavantes", 
   time: "c++",
   avaliacao: 8.6
  },
       {id: 9, 
  nome: "Nat",
   imagem: Nat, 
   posicao: "Defesa", 
   time: "c++",
   avaliacao: 7.8
  },
        {id: 10, 
  nome: "fre",
   imagem: fre, 
   posicao: "furia", 
   time: "c++",
   avaliacao: 9.6
  },
      {id: 11, 
  nome: "leandra",
   imagem: leandra, 
   posicao: "furia", 
   time: "c++",
   avaliacao: 9.6
  }




 ]

 return(
    <main
        style={{
            display: "flex",
            gap: "20px",
            justifyContent: "center",
            marginTop: "50px",
            flexWrap: "wrap",
            backgroundColor: "#181818ff",
            
        }}
        >

            <div style={{width: "100%"}}>
                 <Titulo texto="Jogadores de Futebol"/>
            </div>

            {
                jogadores.map((j) => (
<Jogador key={j.id}{...j}/>


                ))
            }
    </main>
 )
  
}

