import React from 'react';
import PlansImg_1 from '../../../assets/imgs/plansFirst.svg';
import PlansImg_2 from '../../../assets/imgs/plansSecond.svg';
import PlansImg_3 from '../../../assets/imgs/plansThird.svg';
function PlansSection() {
  return (
    <section className="w-full h-[705px] bg-[rgba(253,236,237,1)]">
      <div className="w-[1150px] h-[651px] container mx-auto pt-[54px]">
        <h1 className="text-[58px] font-[400]">Plans built for growth</h1>
        <div className="w-[1035px] h-[468px] container mx-auto flex justify-between mt-[20px]">
          <div className="w-[309px] h-[405px]">
            <img src={PlansImg_1} alt="" />
            <h1 className="text-[28px] font-[700] mt-[24px]">
              Early stage startup
            </h1>
            <h1 className="text-[18px] font-[400] mt-[10px]">
              Need your accounting system set up? Learn financial best practice
              and prime your business for the next stage of growth. We get you
              moving quickly with an accounting solution that does what you
              need.
            </h1>
          </div>
          <div className="w-[309px] h-[405px]">
            <img src={PlansImg_2} alt="" />
            <h1 className="text-[27px] font-[700] mt-[24px]">Scale up</h1>
            <h1 className="text-[18px] font-[400] mt-[10px]">
              Spend less time worrying about your finances and more time shaping
              your company’s future. Get your bookkeeping, R&D credits and CFO
              problems, solved.
            </h1>
          </div>
          <div className="w-[309px] h-[405px]">
            <img src={PlansImg_3} alt="" />
            <h1 className="text-[29px] font-[700] mt-[24px]">High growth</h1>
            <h1 className="text-[18px] font-[400] mt-[10px]">
              Gain the financial accuracy, visibility, and real-time analysis
              you need to make smarter decisions, drive efficiency, and achieve
              total organizational alignment.
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PlansSection;
