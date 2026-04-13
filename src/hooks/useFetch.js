import { useState, useEffect } from 'react';
import axios from 'axios';

const useFetch = (url) => { // ortakash yani backend kelayotgan maumotni olib keladi
  const [data, setData] = useState(null); // [null] emas, null bo'lgani ma'qul // Natijani qutisi
  const [loading, setLoading] = useState(true);  //yuklanish toxtatsih
  const [error, setError] = useState(null); //xatolik korsatish uchun

  useEffect(() => {
    console.log(`Robot: ${url} manzilga qarab yolga chiqdim`)
    let isMounted = true; // Komponent o'chib ketsa, xato bermasligi uchun
    setLoading(true); // har safar backend yuklanishn  boshlash uchun

    axios.get(url) // 1 kitob bor 
      .then(res => {
        console.log('Robot malumotni olob keldi✅')
        if (isMounted) {
          setData(res.data); // kelgan xatni yoki ktobni kanvertan chiqarib qoyish uchn data
          setError(null); // bzida xatolik yuzga kelivb  qolishiham mumkin
          setLoading(false); // kelyotgan mazlumotni toztatish uchun kerak boladi 
        }
      })
      .catch(err => {
        if (isMounted) {
           console.log('Robot: xatolik yuzga keldi❌')
          setError(err.message); // Mana bu yerda error state-ni yangilash shart
          setLoading(false);
        }
      });

  }, [url]);

  return { data, loading, error };  // kitob 
};

export default useFetch;