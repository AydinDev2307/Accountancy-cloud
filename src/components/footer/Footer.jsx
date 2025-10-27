import React from 'react';
import Footer_a_img from '../../assets/imgs/footer_a.svg';
import ACCA from '../../assets/imgs/acca.svg';
function Footer() {
  return (
    <footer className="w-full h-[631px] bg-[rgba(48,46,63,1)] mt-[108px]">
      <div className="w-[1150px] h-[541px] container mx-auto  pt-[45px] flex flex-col gap-y-[45px]">
        <div className="w-full h-[55px] flex items-center gap-[18px]">
          <img className="w-[50px]" src={Footer_a_img} alt="" />
          <h1 className="text-[28px] font-[400] text-white">
            Your new finance team
          </h1>
        </div>
        <div className="w-full h-[200px] flex justify-between">
          <div className="w-[205px] h-[147px] flex flex-col gap-y-[12px]">
            <h1 className="text-[18px] font-[700] text-white">How it works</h1>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Hassle Free Switching
            </a>
          </div>
          <div className="w-[205px] h-[164px] flex flex-col gap-y-[12px]">
            <h1 className="text-[18px] font-[700] text-white">What we do</h1>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Finance Teams
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Tax
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              R&D Tax Credits
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              A platform for success
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Software Integrations
            </a>
          </div>
          <div className="w-[205px] h-[165px] flex flex-col gap-y-[12px]">
            <h1 className="text-[18px] font-[700] text-white">Who we help</h1>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Startups
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Small Business
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Medium Business
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              CFO & Head of Finance
            </a>
          </div>
          <div className="w-[205px] h-[165px] flex flex-col gap-y-[12px]">
            <h1 className="text-[18px] font-[700] text-white">Resources</h1>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Case Studies
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Blogs
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Guides
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Podcasts
            </a>
          </div>
          <div className="w-[205px] h-[165px] flex flex-col gap-y-[12px]">
            <h1 className="text-[18px] font-[700] text-white">Company</h1>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              About Us
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Careers
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Contact Us
            </a>
          </div>
        </div>
        <div className="w-full h-[130px]">
          <div className="w-[164px] h-[130px] flex flex-col gap-y-[12px] mt-[36px]">
            <h1 className="text-[18px] font-[700] text-white">Speak to us</h1>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Call 020 4530 8432
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Refer a friend for £175
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Partner with us
            </a>
          </div>
        </div>
        <div className="w-full h-[70px] flex justify-between">
          <div className="w-[1080px] h-[21px] flex gap-[27px] mt-[52px]">
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              © Accountancy Cloud 2021
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Privacy Policy & Cookies
            </a>
            <a
              className="text-[16px] font-[400] text-[rgba(197,233,234,1)]"
              href="#">
              Terms of Service
            </a>
          </div>
          <img src={ACCA} alt="ACCA" />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
