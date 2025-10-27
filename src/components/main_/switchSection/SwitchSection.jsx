import React from 'react';
import SwitchFirstImg from '../../../assets/imgs/switchFirst.svg';
import SwitchSecondImg from '../../../assets/imgs/switchSecond.svg';
import SwitchThirdImg from '../../../assets/imgs/switchThird.svg';

function SwitchSection() {
  return (
    <section className="w-[1150px] h-[734px] container mx-auto mt-[55px]">
      <h1 className="text-[58px] font-[700] mt-[33px]">Why Switch?</h1>
      <div className="w-[1035px] h-[397px] mt-[20px] flex justify-between">
        <div className="w-[309px] h-[333px] mt-[63px]">
          <img
            className="w-[200px]"
            src={SwitchFirstImg}
            alt="SwitchFirstImg"
          />
          <h1 className="text-[28px] font-[700]">Powerful software</h1>
          <h1 className="w-[295px] text-[18px] font-[400] mt-[10px]">
            Included in our service, each customer gets in-house software to
            access live{' '}
            <a className="text-blue-500 underline decoration-blue-500" href="#">
              {' '}
              financial dashboards{' '}
            </a>{' '}
            and real-time management reports.
          </h1>
        </div>
        <div className="w-[309px] h-[333px] mt-[63px]">
          <img
            className="w-[200px]"
            src={SwitchSecondImg}
            alt="SwitchFirstImg"
          />
          <h1 className="text-[28px] font-[700]">Track cashflow</h1>
          <h1 className="w-[292px] text-[18px] font-[400] mt-[10px]">
            Stay on top of your working capital,{' '}
            <a className="text-blue-500 underline decoration-blue-500" href="#">
              {' '}
              taxes,{' '}
            </a>{' '}
            and cashflow, to ensure your business is performing at its best.
          </h1>
        </div>
        <div className="w-[309px] h-[333px] mt-[63px]">
          <img
            className="w-[200px]"
            src={SwitchThirdImg}
            alt="SwitchFirstImg"
          />
          <h1 className="text-[28px] font-[700]">Award winning support</h1>
          <h1 className="w-[272px] text-[18px] font-[400] mt-[10px]">
            Expect the best from us. Get a dedicated finance team that will
            handle all your accounting, R&D credits and CFO needs.
          </h1>
        </div>
      </div>
      <button className="w-[235px] h-[50px] bg-[rgba(247,178,183,1)] rounded-[100px] text-[18px] font-[700] mt-[65px]">
        Discover what we do
      </button>
    </section>
  );
}

export default SwitchSection;
