import React from 'react';
import TheHubImg from '../../../assets/imgs/theHub.svg';
function TheHubSection() {
  return (
    <section className="w-[1150px] h-[637px] container mx-auto flex justify-between items-center mt-[36px]">
      <div className="w-[584px] h-[287px]">
        <h1 className="text-[58px] font-[700]">The AC Hub</h1>
        <h1 className="text-[20px] font-[400] mt-[40px]">
          Explore our dedicated online resources. We've got the tips, tricks and
          online accounting know-how for business success.
        </h1>
        <button className="w-[140px] h-[50px] bg-[rgba(247,178,183,1)] rounded-[100px] text-[18px] font-[700] text-black mt-[79px]">
          View Hub
        </button>
      </div>
      <img className="w-[483px]" src={TheHubImg} alt="" />
    </section>
  );
}

export default TheHubSection;
