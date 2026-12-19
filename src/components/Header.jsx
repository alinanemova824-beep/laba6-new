import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logoContainer}>
        {/* Ссылка на файл из папки public */}
        <img src="/logo.png" alt="Логотип" className={styles.logoImg} />
        <div className={styles.logoText}>КиноПоиск</div>
      </div>
      
      <nav className={styles.nav}>
        <Link to="/">Главная</Link>
        <Link to="/movies">Фильмы</Link>
        <Link to="/about">О нас</Link>
      </nav>
    </header>
  );
};

export default Header;