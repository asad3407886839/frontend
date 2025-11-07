import React, { useState } from 'react';
import p111 from '../../assets/p1.png';
import p222 from '../../assets/p2.png';
import p333 from '../../assets/p3.png';
import p444 from '../../assets/p4.png';
import p555 from '../../assets/p5.png';
import p666 from '../../assets/p6.png';
import { NavLink } from 'react-router-dom';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md'; // Import icons for navigation

const Project = () => {
  const projects = [
    {
      img: p111,
      title: 'Social Swirl',
      description: 'Social Swirl is a dynamic digital marketing agency that specializes in creating innovative strategies to help businesses thrive in the online world. With expertise in social media management, content creation, branding, and paid advertising, Social Swirl delivers tailored solutions to elevate brands and connect them with their target audience. The agency’s creative team crafts engaging campaigns that build brand visibility and drive meaningful customer interactions. Focused on results, Social Swirl leverages data-driven insights and cutting-edge techniques to maximize ROI, making it a go-to partner for businesses looking to succeed in today’s competitive digital landscape.',
      buttonLabel: 'Read More',
      buttonLink: '/Social-swiril'
    },
    {
      img: p222,
      title: 'DK Recruitment',
      description: 'DK Recruitment is a leading staffing and recruitment agency dedicated to connecting talented professionals with top employers across various industries. Specializing in internships, remote jobs, and entry-level positions, DK Recruitment helps students and fresh graduates in Lahore secure valuable opportunities to kick-start their careers. With a focus on personalized service, the team at DK Recruitment carefully matches candidates to positions that align with their skills and goals, ensuring a successful fit for both employers and job seekers. Their commitment to career development and industry partnerships makes DK Recruitment a trusted name in the recruitment landscape.',
      buttonLabel: 'Read More',
      buttonLink: '/DK'
    },
    {
      img: p333,
      title: 'Loja',
      description: 'LOJA is a dynamic e-commerce store offering a wide array of products ranging from fashion and electronics to home essentials and personal care items. Known for its user-friendly platform and competitive prices, LOJA provides a seamless shopping experience, catering to the needs of diverse customers. With a commitment to quality, LOJA sources products from trusted brands, ensuring satisfaction with every purchase. The store frequently offers exciting deals, discounts, and reliable customer service, making online shopping both convenient and rewarding. LOJA aims to deliver an all-encompassing shopping experience that brings everything you need to your doorstep, hassle-free.',
      buttonLabel: 'Read More',
      buttonLink: '/Loja'
    },
    {
      img: p444,
      title: 'Gotrolly',
      description: 'Gotrolly is a leading electronic store that offers a wide range of cutting-edge gadgets and devices to tech enthusiasts and everyday consumers alike. Known for its vast inventory of top brands, Gotrolly provides everything from smartphones, laptops, and home appliances to the latest in wearable technology. The store prides itself on competitive pricing, exceptional customer service, and a seamless shopping experience both online and in-store. With a focus on quality and innovation, Gotrolly ensures that customers can stay ahead in a tech-driven world, making it the go-to destination for all electronic needs.',
      buttonLabel: 'Read More',
      buttonLink: '/Gotrolly'
    },
    {
      img: p555,
      title: 'Elisha',
      description: 'Elisha is a vibrant womens brand that celebrates style, elegance, and empowerment. Known for its trendsetting designs and high-quality fabrics, Elisha offers a diverse collection of clothing and accessories that cater to the modern woman. From chic casual wear to sophisticated formal attire, the brand embodies versatility, allowing women to express their individuality through fashion. Elisha’s commitment to sustainability and ethical production adds a conscious element to their designs, making it a brand of choice for women who value both style and responsibility. Elisha empowers women to feel  outfit they wear.',
      buttonLabel: 'Read More',
      buttonLink: '/Elisha'
    },
    {
      img: p666,
      title: 'DK Tech',
      description: 'DK Tech is a premier Business Process Outsourcing (BPO) company that offers a range of services designed to enhance business efficiency and productivity. Specializing in customer service, data management, and technical support, DK Tech provides cost-effective outsourcing solutions to businesses globally. With a skilled workforce and cutting-edge technology, DK Tech delivers high-quality service tailored to meet the unique needs of each client. By focusing on accuracy, efficiency, and customer satisfaction, DK Tech ensures that businesses can streamline operations.',
      buttonLabel: 'Read More',
      buttonLink: '/DKTech'
    },
  ];
  const [currentSet, setCurrentSet] = useState(0);

  // Define slides per page based on screen size
  const slidesPerPage = window.innerWidth >= 768 ? 3 : 1;

  const totalSets = Math.ceil(projects.length / slidesPerPage);

  const handlePrevClick = () => {
    setCurrentSet((prevSet) => (prevSet === 0 ? totalSets - 1 : prevSet - 1));
  };

  const handleNextClick = () => {
    setCurrentSet((prevSet) => (prevSet + 1) % totalSets);
  };

  return (
    <div className="py-4 mx-4 -mt-20 bg-white sm:mt-14 md:mx-10 lg:mx-12">
      <div className="ml-20 mr-20">
        <div className="relative overflow-hidden">
          <div className="flex justify-center gap-4 flex-nowrap">
            {projects
              .slice(currentSet * slidesPerPage, (currentSet + 1) * slidesPerPage)
              .map((project, index) => (
                <div
                  key={index}
                  className="flex flex-col flex-shrink-0 w-full overflow-hidden bg-white border border-yellow-500 md:w-64 lg:w-96 sm:w-32 border-opacity-60 rounded-xl"
                >
                  <img
                    className="w-full h-auto"
                    src={project.img}
                    alt={project.title}
                  />
                  <div className="flex flex-col flex-grow p-4 text-center">
                    <h1 className="mb-2 text-xl font-semibold sm:text-2xl md:text-3xl">{project.title}</h1>
                    <p className="mb-4 text-xs sm:text-sm md:text-base">{project.description}</p>
                    <NavLink to={project.buttonLink}>
                      <button className="px-8 py-3 font-bold text-white bg-gradient-to-r from-yellow-300 to-yellow-600 rounded-xl">
                        {project.buttonLabel}
                      </button>
                    </NavLink>
                  </div>
                </div>
              ))}
          </div>
          {/* Navigation Icons */}
          {totalSets > 1 && (
            <>
              <button
                className="absolute left-0 p-2 transform -translate-y-1/2 rounded-full bg-gradient-to-r from-yellow-300 to-yellow-600 top-1/2"
                onClick={handlePrevClick}
              >
                <MdChevronLeft size={24} />
              </button>
              <button
                className="absolute right-0 p-2 transform -translate-y-1/2 rounded-full bg-gradient-to-r from-yellow-300 to-yellow-600 top-1/2"
                onClick={handleNextClick}
              >
                <MdChevronRight size={24} />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Project;
