import Card from "./components/Funcionario.jsx";

function App() {
  const funcionarios = [
    {
      id: 1,
      nome: "Ana Silva",
      cargo: "Desenvolvedora Frontend",
      dataAdmissao: "10/02/2023",
      foto: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 2,
      nome: "Carlos Eduardo",
      cargo: "Engenheiro de Software",
      dataAdmissao: "15/08/2022",
      foto: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 3,
      nome: "Mariana Souza",
      cargo: "Designer UI/UX",
      dataAdmissao: "05/11/2021",
      foto: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      id: 4,
      nome: "Rafael Lima",
      cargo: "Engenheiro DevOps",
      dataAdmissao: "12/01/2021",
      foto: "https://randomuser.me/api/portraits/men/22.jpg",
    },
    {
      id: 5,
      nome: "Juliana Costa",
      cargo: "Gerente de Projetos",
      dataAdmissao: "20/03/2019",
      foto: "https://randomuser.me/api/portraits/women/33.jpg",
    }, {
      id: 6,
      nome: "Pedro Lange",
      cargo: "Cientista de Dados",
      dataAdmissao: "13/07/2017",
      foto: "https://randomuser.me/api/portraits/men/33.jpg",
    },
  ];

  return (
  
    <div className="container-cards" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
    {funcionarios.map((funcionario) => (
      <Card key ={funcionario.id} nome={funcionario.nome} cargo={funcionario.cargo} dataAdmissao={funcionario.dataAdmissao} foto={funcionario.foto}
      />
      ))}
        </div>

   
  );
}

export default App;
