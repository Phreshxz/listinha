import { useState } from 'react';
import styles from './styles.module.scss'; 

export default function Anime() {
  const [inputAnime, setInputAnime] = useState('');
  const [minhaFila, setMinhaFila] = useState(['Attack on Titan', 'Jujutsu Kaisen', 'One Piece']);

  const adicionarAnime = () => {
    if (inputAnime.trim() !== '') {
      setMinhaFila([inputAnime, ...minhaFila]); 
      setInputAnime('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      adicionarAnime();
    }
  };

  const removerAnime = (indexParaRemover) => {
    const novaFila = minhaFila.filter((_, index) => index !== indexParaRemover);
    setMinhaFila(novaFila);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Minha Lista</h1>
      <p className={styles.subtitle}>Minha lista pessoal de animes para maratona</p>
      
      <div className={styles.inputArea}>
        <input 
          type="text" 
          value={inputAnime} 
          onChange={(e) => setInputAnime(e.target.value)} 
          onKeyPress={handleKeyPress}
          placeholder="Adicionar novo anime à fila..."
          className={styles.input}
        />
        <button onClick={adicionarAnime} className={styles.addButton}>
          Adicionar
        </button>
      </div>

      <ul className={styles.animeList}>
        {minhaFila.map((anime, index) => (
          <li key={index} className={styles.animeItem}>
            <span className={styles.itemName}>{anime}</span> 
            <button 
              onClick={() => removerAnime(index)} 
              className={styles.deleteButton}
              title={`Remover ${anime} da fila`}
            >
              Remover
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}