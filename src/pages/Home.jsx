import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeartBackground from '../components/HeartBackground';
import Button from '../components/Button';

const Home = () => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (password === '0117') {
      navigate('/fatikoo');
    } else if (password === '3117') {
      navigate('/zikoo');
    } else {
      setError('Неверный пароль 😢');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-200 to-pink-300 flex items-center justify-center p-4">
      <HeartBackground />
      <motion.div
        className="relative z-10 bg-white/60 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl max-w-lg w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-2xl md:text-3xl font-bold text-pink-600 text-center mb-8 leading-relaxed">
          Приветик, мои дорогие сестрёнки! Этот сайт создан специально для вас, fatikoo & zikoo 💗
        </h1>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Введи пароль"
              className="w-full px-6 py-4 rounded-full border-2 border-pink-300 focus:border-pink-500 focus:outline-none bg-white/70 backdrop-blur-sm text-gray-700 placeholder-gray-400 text-lg text-center shadow-md"
            />
          </div>
          {error && (
            <motion.p
              className="text-red-500 text-center font-semibold"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              {error}
            </motion.p>
          )}
          <Button type="submit" className="w-full">
            Войти
          </Button>
        </form>
      </motion.div>
    </div>
  );
};

export default Home;
