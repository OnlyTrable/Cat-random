import React, { useState, useEffect } from "react";
import axios from "axios";
import styles from "./styles.module.css";

const CAT_API_URL = "https://api.thecatapi.com/v1/images/search";

const CatImage = () => {
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCatImage = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(CAT_API_URL);
      // API возвращает массив, поэтому мы берем URL из первого элемента
      if (response.data && response.data.length > 0) {
        setImageUrl(response.data[0].url);
      } else {
        throw new Error("Изображения не найдены");
      }
    } catch (err) {
      setError("Не удалось загрузить изображение кошки. Попробуйте еще раз.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Загружаем изображение при первом рендере компонента
  useEffect(() => {
    fetchCatImage();
  }, []);

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Случайный котик</h1>
      {loading && <p>Загрузка...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {imageUrl && !loading && !error && (
        <img src={imageUrl} alt="A random cat" className={styles.image} />
      )}
      <button
        onClick={fetchCatImage}
        className={styles.button}
        disabled={loading}
      >
        {loading ? "Загрузка..." : "Новый котик!"}
      </button>
    </div>
  );
};

export default CatImage;
