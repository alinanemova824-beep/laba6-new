import { useState, useEffect } from 'react';
import styles from './Movies.module.css';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Состояния для поиска
  const [searchTerm, setSearchTerm] = useState('Marvel');
  const [inputValue, setInputValue] = useState('');
  
  // Состояние для пагинации (показать еще)
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0); 

  const API_KEY = 'd2d5cd90';

  // Функция загрузки данных
  const fetchMovies = (query, page) => {
    setLoading(true);
    setError(null);
    const searchQuery = query.trim() === '' ? 'Marvel' : query;
    
    fetch(`https://www.omdbapi.com/?s=${searchQuery}&page=${page}&apikey=${API_KEY}`)
      .then(response => response.json())
      .then(data => {
        if (data.Response === "True") {
          setMovies(data.Search);
          setTotalResults(parseInt(data.totalResults));
        } else {
          setMovies([]);
          setTotalResults(0);
          setError(data.Error);
        }
        setLoading(false);
      })
      .catch(err => {
        setError('Ошибка сети');
        setLoading(false);
      });
  };

  // Первичная загрузка при открытии страницы
  useEffect(() => {
    fetchMovies('Marvel', 1);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setCurrentPage(1); 
    fetchMovies(inputValue, 1);
    setSearchTerm(inputValue);
  };

  const handleCategoryClick = (category) => {
    setCurrentPage(1);
    fetchMovies(category, 1);
    setSearchTerm(category);
    setInputValue('');
  };

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    setLoading(true);
    
    fetch(`https://www.omdbapi.com/?s=${searchTerm}&page=${nextPage}&apikey=${API_KEY}`)
      .then(response => response.json())
      .then(data => {
        if (data.Response === "True") {
          setMovies(prevMovies => [...prevMovies, ...data.Search]);
        }
        setLoading(false);
      });
  };

  // Проверяем, есть ли еще страницы
  const hasMore = currentPage * 10 < totalResults;

  return (
    <div className={styles.container}>
      
      {/* Панель поиска и категорий */}
      <div className={styles.controls}>
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input 
            type="text" 
            placeholder="Введите название фильма..." 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchBtn}>Найти</button>
        </form>

        <div className={styles.categories}>
          <span>Быстрый поиск: </span>
          <button onClick={() => handleCategoryClick('Horror')}>Ужасы</button>
          <button onClick={() => handleCategoryClick('Sci-Fi')}>Фантастика</button>
          <button onClick={() => handleCategoryClick('Comedy')}>Комедии</button>
          <button onClick={() => handleCategoryClick('Action')}>Боевики</button>
        </div>
      </div>

      <h2>Результаты по запросу: "{searchTerm}"</h2>
      <p style={{marginBottom: '15px', color: '#666'}}>Всего найдено: {totalResults}</p>
      
      {error && <div className={styles.loading} style={{color: 'red'}}>Ничего не найдено ({error})</div>}

      {/* Сетка карточек */}
      <div className={styles.grid}>
        {movies.map(movie => (
          <div key={movie.imdbID} className={styles.card}>
            
            {/* Контейнер для картинки фиксированного размера */}
            <div className={styles.imageContainer}>
              {movie.Poster !== "N/A" ? (
                <>
                  <img 
                    src={movie.Poster} 
                    alt={movie.Title} 
                    className={styles.poster}
                    onError={(e) => {
                      e.target.style.display = 'none'; 
                      e.target.nextSibling.style.display = 'flex'; 
                    }}
                  />
                  <div className={styles.noPoster} style={{ display: 'none' }}>
                    Нет постера
                  </div>
                </>
              ) : (
                <div className={styles.noPoster}>
                  Нет постера
                </div>
              )}
            </div>

            <h3>{movie.Title}</h3>
            <p>Год: {movie.Year}</p>
            <p>Тип: {movie.Type}</p>
          </div>
        ))}
      </div>

      {/* Блок с кнопкой загрузки */}
      <div className={styles.loadMoreContainer}>
        {loading && <p>Загрузка...</p>}
        
        {!loading && hasMore && (
          <button onClick={handleLoadMore} className={styles.loadMoreBtn}>
            Показать еще
          </button>
        )}
        
        {!loading && !hasMore && movies.length > 0 && (
          <p style={{color: '#888'}}>Вы посмотрели все результаты</p>
        )}
      </div>

    </div>
  );
};

export default Movies;