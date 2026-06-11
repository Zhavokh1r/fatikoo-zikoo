import { useState } from 'react';
import { motion } from 'framer-motion';
import HeartBackground from '../components/HeartBackground';
import Button from '../components/Button';
import FeedbackModal from '../components/FeedbackModal';

const Fatikoo = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-200 to-pink-300 flex items-center justify-center p-4">
      <HeartBackground />
      <motion.div
        className="relative z-10 bg-white/60 backdrop-blur-lg rounded-3xl p-8 md:p-12 shadow-2xl max-w-2xl w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <img
          src="/images/fatikoo.jpg"
          alt="fatikoo"
          className="w-full max-w-md h-auto rounded-3xl mx-auto mb-8 object-cover shadow-xl"
        />
        <p className="text-lg md:text-xl text-gray-700 text-center leading-relaxed mb-8">
          Моя любимая сестрёнка fatikoo, ты не представляешь, как сильно я тебя люблю. Ты - самый важный человек в моей жизни после родителей. Я до сих пор помню, как мы познакомились в нашем доме, когда твоя мама пришла к моей маме по работе. С того дня моя жизнь изменилась навсегда. Ты стала не просто сестрой, а настоящей душой моего сердца. Каждый день, когда я просыпаюсь, я благодарю судьбу за то, что ты есть. Твоя улыбка способна осветить даже самый тёмный день, а твой смех - это музыка для моих ушей. Я восхищаюсь твоей мудростью, твоим терпением и тем, как ты умеешь прощать. Ты учишь меня быть лучше с каждым днём. Когда тебе грустно, моё сердце разрывается от боли, и я готов сделать всё, чтобы вернуть твою улыбку. Твои достижения - это мои достижения, твои победы - это мои победы. Я горжусь тобой безмерно. Никогда не забывай, что ты сильная, умная и невероятно красивая как внутри, так и снаружи. Ты заслуживаешь всего самого лучшего в этом мире, и я сделаю всё возможного, чтобы ты это получила. Ты - моё солнце, моя радость, моя бесконечная любовь. Я буду всегда рядом, какие бы трудности ни возникали. Ты - моя семья, моё всё, моя жизнь 💗
        </p>
        <Button onClick={() => setIsModalOpen(true)} className="w-full">
          Напиши своё мнение
        </Button>
      </motion.div>
      <FeedbackModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        personName="fatikoo"
        photo="/images/fatikoo.jpg"
      />
    </div>
  );
};

export default Fatikoo;
