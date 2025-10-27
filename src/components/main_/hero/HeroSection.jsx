import React from 'react';
import HeroSvg from '../../../assets/imgs/Hero.svg';
function HeroSection() {
  return (
    <section className="w-[1150px] h-[576px] container mx-auto flex items-center justify-between mt-[31px] gap-[56px]">
      <div className="w-[483px] h-[504px]">
        <h1 className="text-[77px] font-[700] w-[491px] mt-[30px]">
          Get your finances right
        </h1>
        <h1 className="text-[20px] font-[400] mt-[27px] w-[476px]">
          Get your finances right with Accountancy Cloud. We offer the best
          accounting, R&D credits and CFO services for ambitious businesses who
          want to grow.
        </h1>
        <h1 className="text-[18px] font-[700] mt-[79px]">
          Switching to us is simple
        </h1>
        <button className="w-[159px] h-[61px] bg-black text-white rounded-[100px] mt-[27px] text-[22px] font-[700]">
          Talk to us
        </button>
      </div>
      <img className="w-[667px]" src={HeroSvg} alt="HeroSvg" />
    </section>
  );
}

export default HeroSection;
