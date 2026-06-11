import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import Button from './Button';

const FeedbackModal = ({ isOpen, onClose, personName, photo }) => {
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const BOT_TOKEN = '8538458816:AAHZvubZq1julRucuXUKog52cDxZQPwYGMo';
  const CHAT_ID = '6727184943';

  const handleSend = async () => {
    if (!message.trim()) return;

    setIsSending(true);

    const telegramMessage = `Новое мнение 💗\n\nСтраница: ${personName}\n\nСообщение:\n${message}`;

    try {
      const response = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            chat_id: CHAT_ID,
            text: telegramMessage,
          }),
        }
      );

      if (response.ok) {
        setShowSuccess(true);
        setMessage('');
      } else {
        alert('Ошибка при отправке. Попробуйте еще раз.');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Ошибка при отправке. Попробуйте еще раз.');
    } finally {
      setIsSending(false);
    }
  };

  const handleClose = () => {
    setShowSuccess(false);
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />
          <motion.div
            className="relative bg-white/80 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full shadow-2xl"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <button
              onClick={handleClose}
              className="absolute top-4 right-4 text-pink-500 hover:text-pink-700 text-2xl font-bold transition-colors"
            >
              ✕
            </button>

            {!showSuccess ? (
              <>
                {photo && (
                  <img
                    src={photo}
                    alt={personName}
                    className="w-full max-w-sm h-auto rounded-3xl mx-auto mb-6 object-cover shadow-lg"
                  />
                )}
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Напиши своё мнение о подарке 💗"
                  className="w-full h-40 p-4 rounded-2xl border-2 border-pink-200 focus:border-pink-500 focus:outline-none resize-none bg-white/50 backdrop-blur-sm mb-6 text-gray-700 placeholder-gray-400"
                />
                <Button onClick={handleSend} disabled={isSending} className="w-full">
                  {isSending ? 'Отправка...' : 'Отправить мнение'}
                </Button>
              </>
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-center py-8"
              >
                <div className="text-6xl mb-4">💗</div>
                <p className="text-2xl font-bold text-pink-600 mb-6">
                  Спасибо за отзыв дорогая 😉
                </p>
                <Button onClick={handleClose} className="w-full">
                  Закрыть
                </Button>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FeedbackModal;
