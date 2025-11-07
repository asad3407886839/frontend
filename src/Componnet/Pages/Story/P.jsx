import React, { useEffect } from 'react';
import a111 from '../../../assets/tree.png';
import { Link } from 'react-router-dom';

const P = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className='flex flex-col items-center justify-center py-10'>
      <Link to='/pricing' className='text-center'>
        <h1 className='text-5xl font-bold hover:text-yellow-500 mb-6'>
          Our Plans
        </h1>
        <img
          src={a111}
          alt="Illustration of a tree with a canopy of leaves"
          className="h-96 sm:h-40 md:h-48 lg:h-[32%] mb-4"
        />
      </Link>
    </div>
  );
};

export default P;
