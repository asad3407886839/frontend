import React, { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaProjectDiagram, FaTasks, FaEnvelope } from 'react-icons/fa';
import Team from '../../LandingPages/Team';
import Investor from './Investor';
import Vedio from '../../LandingPages/Vedio';
import myImage from "../../../assets/a1.jpg"; // Adjust the path to your image
import Box from './Box';

const OutStory = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className='p-4 bg-white md:p-12'>
      <div className="flex flex-col items-center mb-12 text-center">
        <h1 className="m-5 text-5xl font-bold text-yellow-500">Our Story</h1>
        <p className="mt-4 text-base">
          DK Group is a renowned financial institution committed to excellence,<br />
          providing comprehensive services globally with a focus on transparency and<br />
          community-driven initiatives.
        </p>
      </div>

      <div className="px-4 sm:px-6 lg:px-8">
        <h1 className="text-xl font-bold text-center sm:text-2xl lg:text-3xl lg:ml-60 sm:my-8 sm:text-left sm:ml-52">
          What drives DK Group?
        </h1>
        <p className="mx-2 text-center sm:text-lg lg:text-xl sm:mx-4 lg:mx-8">
          DK Group is driven by a commitment to excellence, transparency, and community empowerment,<br />
          ensuring sustainable growth and positive impact globally.
        </p>
      </div>

      <Box />

      <div className='flex flex-col items-center p-4 md:flex-row md:justify-center'>
        <div className='my-6 md:mx-4 md:w-1/2'>
          <h1 className='m-4 text-2xl font-bold text-center md:text-left'>Our Mission</h1>
          <p className='text-center md:text-left'>_______________________________________________________________________</p>
          <p className='my-2 text-center border-t border-b md:my-4 md:border-none md:text-left'>
            At DK Group, our mission is to empower individuals by strategically multiplying their investments across diverse projects and various digital assets. We believe in the transformative power of strategic investments, aiming not only to generate wealth but to do so with integrity, security, and purpose. Our commitment extends beyond profits; we are dedicated to creating opportunities for our clients and communities alike.
          </p>
          <p className='mt-4 text-center md:mt-8 md:text-left'>
            Through our innovative approach, we strive to provide monthly returns on investments, ensuring a steady income stream for our clients. Our focus on diversity, both in projects and digital assets, allows us to mitigate risks and maximize returns. With a dedication to excellence and a vision for social impact, we invite you to join us in rewriting the story of success through responsible investing.
          </p>
        </div>
        <img className='object-cover w-full h-48 md:h-96 md:w-auto' src="https://dkgroup.pk/wp-content/uploads/2024/03/Globe-image.png" alt="Globe" />
      </div>

      <div className="flex flex-col items-center mb-12 text-center my-14">
        <h1 className="text-4xl font-bold text-yellow-500">Timeline</h1>
        <p className="mt-4 text-base">
          DK Group timeline showcases a journey of growth, innovation<br />
          and client-centric excellence, setting benchmarks in <br />the financial industry globally.
        </p>
      </div>
      <Team />
      <Vedio />

      <div className="flex flex-col items-center mb-12 text-center">
        <h1 className="m-8 text-5xl font-bold text-yellow-500">Investors</h1>
        <p className="mt-4 text-base">
          Investors
          DK Group attracts investors seeking superior returns and ethical<br />
          investment opportunities supported by robust financial<br />
          expertise and a proven track record.
        </p>
      </div>
      <Investor />
    </div>
  );
};

export default OutStory;
