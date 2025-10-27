import React from 'react';
import Compines_1 from '../../../assets/imgs/companies_1.svg';
import Compines_2 from '../../../assets/imgs/companies_2.svg';
import Compines_3 from '../../../assets/imgs/companies_3.svg';
import Compines_4 from '../../../assets/imgs/companies_4.svg';
import Compines_5 from '../../../assets/imgs/companies_5.svg';
import Compines_6 from '../../../assets/imgs/companies_6.svg';
import Compines_7 from '../../../assets/imgs/companies_7.svg';
import Compines_8 from '../../../assets/imgs/companies_8.svg';
import Compines_9 from '../../../assets/imgs/companies_9.svg';
function CompaniesSection() {
  return (
    <section className="w-[1035px] h-[450px] mt-[36px] flex justify-between container mx-auto">
      <h1 className="mt-[92px] w-[236px] text-[27px] font-[400]">
        Join 200+ amazing companies
      </h1>
      <div className="w-[700px] h-[360px] mt-[72px] grid grid-cols-3 gap-5 gap-y-8">
        <img src={Compines_1} alt="Compaine_1" />
        <img src={Compines_2} alt="Compaine_2" />
        <img src={Compines_3} alt="Compaine_3" />
        <img src={Compines_4} alt="Compaine_4" />
        <img src={Compines_5} alt="Compaine_5" />
        <img src={Compines_6} alt="Compaine_6" />
        <img src={Compines_7} alt="Compaine_7" />
        <img src={Compines_8} alt="Compaine_8" />
        <img src={Compines_9} alt="Compaine_9" />
      </div>
    </section>
  );
}

export default CompaniesSection;
