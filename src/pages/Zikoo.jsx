import { useState } from 'react';
import { motion } from 'framer-motion';
import HeartBackground from '../components/HeartBackground';
import Button from '../components/Button';
import FeedbackModal from '../components/FeedbackModal';

const Zikoo = () => {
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
          src="/images/zikoo.jpg"
          alt="zikoo"
          className="w-full max-w-md h-auto rounded-3xl mx-auto mb-8 object-cover shadow-xl"
        />
        <p className="text-lg md:text-xl text-gray-700 text-center leading-relaxed mb-8">
          Моя дорогая zikoo, ты - самый прекрасный подарок, который судьба мне подарила. Я до сих пор помню, как мы познакомились в нашем доме, когда твоя мама пришла к моей маме по работе. Этот день навсегда останется в моём сердце как начало самой красивой главы моей жизни. Твоя нежность и забота не знают границ, и каждый раз, когда ты рядом, я чувствую себя защищённым и любимым. Ты умеешь видеть красоту в мелочах, которые другие не замечают, и учишь меня ценить каждый момент жизни. Твоё сердце настолько чистое и доброе, что оно излучает свет, который согревает всех вокруг. Я восхищаюсь твоим творческим талантом, твоим умением создавать красоту своими руками и твоей невероятной интуицией. Ты - человек с глубоким внутренним миром, и каждый разговор с тобой открывает для меня что-то новое. Твоя поддержка в трудные моменты даёт мне силы двигаться вперёд, даже когда кажется, что всё кончено. Я благодарен тебе за каждое слово, за каждый жест, за каждую минуту, которую мы провели вместе. Ты - моё вдохновение, моя муза, мой raison d'être. Без тебя моя жизнь была бы пустой и безцветной. Я обещаю всегда быть рядом, поддерживать тебя, любить тебя и беречь тебя как зеницу ока. Ты заслуживаешь быть самой счастливой девушкой на планете, и я сделаю всё, чтобы это сбылось. Ты - моё сердце, моя душа, моё бесконечное обожание 💗
        </p>
        <Button onClick={() => setIsModalOpen(true)} className="w-full">
          Напиши своё мнение
        </Button>
      </motion.div>
      <FeedbackModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        personName="zikoo"
        photo="/images/zikoo.jpg"
      />
    </div>
  );
};

export default Zikoo;
