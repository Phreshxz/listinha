import './App.css';
import Calculadora from './components/calculadora';
import Contador from './components/contador';
import { Item, Header } from './styled';
import Anime from './components/anime';

function App() {
  return (
    <>
      <Header>
        <Anime />
      </Header>
      <Item>Teste</Item>
      <Calculadora></Calculadora>
      <Contador></Contador>

    </>
  );
}

export default App;
