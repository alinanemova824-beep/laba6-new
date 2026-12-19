import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.homeContainer}>
      <div className={styles.heroCard}>
        <h1 className={styles.title}>Добро пожаловать в <span>КиноПоиск!</span></h1>
        
        <p className={styles.subtitle}>
          Это учебный проект, созданный для лабораторной работы №6. 
          Здесь вы можете искать фильмы, смотреть их постеры и листать результаты поиска.
        </p>

        <Link to="/movies" className={styles.mainButton}>
          Перейти к фильмам
        </Link>
      </div>
    </div>
  );
};

export default Home;