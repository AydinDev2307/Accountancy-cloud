import React from 'react';
import Seventy from '../../../assets/imgs/Seventy.svg';
function Discount() {
  return (
    <section className="w-[1150px] h-[507px] mt-[54px] container mx-auto flex items-center gap-[103px]">
      <img className="w-[483px]" src={Seventy} alt="" />
      <div className="w-[564px] h-[345px]">
        <h1 className="text-[57px] font-[700] w-[443px] leading-[57px]">
          The best finance stack for entrepreneurs
        </h1>
        <h1 className="text-[20px] font-[400] leading-[30px] mt-[33px] w-[515px]">
          70% of companies switch to us from their DIY or legacy system. Now,
          get your bookkeeping, tax prep and CFO problems, solved. Complete our
          <a className="text-blue-500 underline decoration-blue-500" href="#">
            {' '}
            contact form,
          </a>{' '}
          and find out why 9 out of 10 customers recommend us.
        </h1>
      </div>
    </section>
  );
}

export default Discount;
