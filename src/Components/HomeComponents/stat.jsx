
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';
import { useState, useEffect } from 'react';

function Stat({ number, label, showBorder }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    if (inView) setStartCount(true);
  }, [inView]);

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center justify-center min-h-[100px] ${
        showBorder ? 'border-r border-gray-300' : ''
      }`}
    >
      <h5 className="text-3xl sm:text-2xl md:text-7xl text-green-900 leading-none">
        {startCount ? <CountUp end={parseInt(number)} duration={2} /> : 0}+
      </h5>
      <span className="text-sm sm:text-base md:text-lg text-gray-600 mt-2 text-center">
        {label}
      </span>
    </div>
  );
}

export default function StatsSection() {
  const stats = [
    { number: '15', label: 'Number of Awards', showBorder: true },
    { number: '5', label: 'Ranked Company', showBorder: true },
    { number: '150', label: 'Expert Gardeners', showBorder: true },
    { number: '40', label: 'Ongoing Projects', showBorder: false }, // last item no border
  ];

  return (
    <div className="absolute left-1/2 -bottom-20 -translate-x-1/2 
        bg-white rounded-2xl shadow-xl w-11/12 max-w-6xl py-8 grid grid-cols-2 sm:grid-cols-4 text-center border-2 border-lime-500 border-b-4"  data-aos="fade-up" >
      {stats.map((stat, idx) => (
        <Stat
          key={idx}  
          number={stat.number}
          label={stat.label}
          showBorder={stat.showBorder}
        />
      ))}
    </div>
  );
}
