import React from 'react';

function SimpleSection() {
  return (
    <section className="w-[1150px] h-[283px] bg-[rgba(139,212,214,1)] rounded-[10px] conatiner mx-auto mt-[108px] flex justify-center items-center">
      <div className="w-[811px] h-[103px]">
        <h1 className="text-[46px] font-[700]">
          Ready to Switch? It's simple.
        </h1>
        <h1 className="text-[20px] font-[400] mt-[18px]">
          Speak to an expert today
        </h1>
      </div>
      <button className="w-[159px] h-[50px] bg-black text-white rounded-[100px] text-[18px] font-[700]">
        Get Started
      </button>
    </section>
  );
}

export default SimpleSection;
