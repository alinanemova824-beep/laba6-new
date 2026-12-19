import styles from './About.module.css';

const About = () => {
  return (
    <div className={styles.aboutContainer}>
      <div className={styles.aboutCard}>
        <h1 className={styles.title}>О проекте</h1>
        <p className={styles.description}>
          Добро пожаловать в наш учебный проект <strong>"КиноПоиск"</strong>. 
          Это приложение было разработано в рамках выполнения лабораторной работы №6 по веб-разработке.
        </p>

        <h2 className={styles.subtitle}>Используемые технологии:</h2>
        <ul className={styles.techList}>
          <li><span>React.js</span> — библиотека для создания пользовательских интерфейсов.</li>
          <li><span>React Router DOM</span> — для организации навигации (маршрутизации) между страницами без перезагрузки.</li>
          <li><span>CSS Modules</span> — для изолированного и модульного написания стилей.</li>
          <li><span>Fetch API</span> — для получения актуальных данных о фильмах с внешнего сервера (OMDb API).</li>
        </ul>

        <h2 className={styles.subtitle}>Особенности приложения:</h2>
        <p className={styles.description}>
          Приложение позволяет искать фильмы по названию, фильтровать их по категориям (быстрый поиск), 
          а также поддерживает пагинацию (кнопка "Показать еще") и полностью адаптировано под мобильные устройства.
        </p>
        
        <div className={styles.footerInfo}>
          <p><strong>Разработчик:</strong> Студентки группы ПИ-262 Немова Алина и Дарья Торбенко</p>
          <p><strong>Год:</strong> 2026</p>
        </div>
      </div>
    </div>
  );
};

export default About;