import { motion } from 'framer-motion';

const Button = ({ children, onClick, className = '' }) => {
  return (
    <motion.button
      onClick={onClick}
      className={`bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 px-8 rounded-full text-lg shadow-lg ${className}`}
      whileHover={{ scale: 1.08, backgroundColor: '#db2777' }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      {children}
    </motion.button>
  );
};

export default Button;
