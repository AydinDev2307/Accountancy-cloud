import React from 'react';
import Logo from '../../assets/imgs/Logo.svg';
function Header() {
  return (
    <>
      <header className="w-full h-[52px] flex items-center">
        <nav className="w-[1150px] h-[52px] container mx-auto mt-[27px] flex justify-between">
          <img className="w-[195px]" src={Logo} alt="Logo" />
          <div className="flex w-[823px] h-[52px]">
            <ul className="flex w-[502px] items-center gap-[22px]">
              <li className="text-[15px] font-[400]">Home</li>
              <li className="text-[15px] font-[400]">How it works</li>
              <li className="text-[15px] font-[400]">What we do</li>
              <li className="text-[15px] font-[400]">Who we help</li>
              <li className="text-[15px] font-[400]">Resources</li>
            </ul>
            <button className="ml-[27px] w-[96px] h-[52px] rounded-[100px] border text-[18px] font-[700]">
              Login
            </button>
            <button className="ml-[18px] bg-black w-[189px] h-[50px] text-white rounded-[100px] text-[18px] font-[700]">
              Talk to an Expert
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}

export default Header;
