// import React, { useState, useEffect } from 'react';
// import { FaStar } from 'react-icons/fa';

// const Investor = () => {
//     const projects = [
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100.webp',
//             review: 'Great project! Very promising.',
//             comment: 'Looking forward to seeing more updates.',
//             rating: 4,
//         },
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-3.webp',
//             review: 'Impressive work with good potential.',
//             comment: 'Interesting concept, well executed.',
//             rating: 5,
//         },
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-2.webp',
//             review: 'Innovative approach and great execution.',
//             comment: 'Can’t wait to see the results.',
//             rating: 4,
//         },
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-1.webp',
//             review: 'Exceptional quality and attention to detail.',
//             comment: 'Highly recommend this project.',
//             rating: 5,
//         },
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_122h_100.webp',
//             review: 'A strong candidate with good prospects.',
//             comment: 'Well thought out and professionally done.',
//             rating: 3,
//         },
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_101h_100.webp',
//             review: 'A solid project with a lot of potential.',
//             comment: 'Looking forward to future updates.',
//             rating: 4,
//         },
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100.webp',
//             review: 'Great project! Very promising.',
//             comment: 'Looking forward to seeing more updates.',
//             rating: 4,
//         },
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-3.webp',
//             review: 'Impressive work with good potential.',
//             comment: 'Interesting concept, well executed.',
//             rating: 5,
//         },
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-2.webp',
//             review: 'Innovative approach and great execution.',
//             comment: 'Can’t wait to see the results.',
//             rating: 4,
//         },
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-1.webp',
//             review: 'Exceptional quality and attention to detail.',
//             comment: 'Highly recommend this project.',
//             rating: 5,
//         },
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_122h_100.webp',
//             review: 'A strong candidate with good prospects.',
//             comment: 'Well thought out and professionally done.',
//             rating: 4,
//         },
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_101h_100.webp',
//             review: 'A solid project with a lot of potential.',
//             comment: 'Looking forward to future updates.',
//             rating: 4,
//         },
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-2.webp',
//             review: 'Innovative approach and great execution.',
//             comment: 'Can’t wait to see the results.',
//             rating: 4,
//         },
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-1.webp',
//             review: 'Exceptional quality and attention to detail.',
//             comment: 'Highly recommend this project.',
//             rating: 5,
//         },
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_122h_100.webp',
//             review: 'A strong candidate with good prospects.',
//             comment: 'Well thought out and professionally done.',
//             rating: 4,
//         },
//         {
//             imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_101h_100.webp',
//             review: 'A solid project with a lot of potential.',
//             comment: 'Looking forward to future updates.',
//             rating: 4,
//         },
//         // Add more projects if needed
//     ];

//     const [currentSet, setCurrentSet] = useState(0);
//     const slidesPerRow = 4; // Number of slides to show per row

//     const totalRows = Math.ceil(projects.length / slidesPerRow);

//     useEffect(() => {
//         const interval = setInterval(() => {
//             setCurrentSet((prevSet) => (prevSet + 1) % totalRows);
//         }, 2000); // Change row every 2 seconds

//         return () => clearInterval(interval);
//     }, [totalRows]);

//     return (
//         <div className="flex items-center justify-center">
//             <div className="container px-4 mx-auto my-16 md:px-24">
//                 <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
//                     {projects
//                         .slice(currentSet * slidesPerRow, (currentSet + 1) * slidesPerRow)
//                         .map((project, index) => (
//                             <div key={index} className="relative overflow-hidden rounded-lg group">
//                                 <div className="relative flex items-center justify-center group">
//                                     <div className="flex items-center justify-center w-32 h-32 p-4 overflow-hidden">
//                                         <img
//                                             className="object-cover w-full h-full rounded-lg"
//                                             src={project.imagel}
//                                             alt="Investor"
//                                         />
//                                     </div>
//                                     <div className="absolute inset-0 transition duration-300 bg-black opacity-0 group-hover:opacity-50"></div>
//                                     <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-white transition duration-300 opacity-0 group-hover:opacity-100">
//                                         <div className="flex items-center mb-2">
//                                             {Array.from({ length: 5 }, (_, i) => (
//                                                 <FaStar
//                                                     key={i}
//                                                     className={`text-xl ${i < project.rating ? 'text-yellow-400' : 'text-gray-400'}`}
//                                                 />
//                                             ))}
//                                         </div>
//                                         <div className="mb-2 text-lg font-bold ">{project.review}</div>
//                                         <div className="text-sm sm:w-full">{project.comment}</div>
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default Investor;



import React, { useState, useEffect } from 'react';
import { FaStar } from 'react-icons/fa';

const Investor = () => {
    const projects = [
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100.webp',
            review: 'Great project! Very promising.',
            comment: 'Looking forward to seeing more updates.',
            rating: 4,
        },
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-3.webp',
            review: 'Impressive work with good potential.',
            comment: 'Interesting concept, well executed.',
            rating: 5,
        },
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-2.webp',
            review: 'Innovative approach and great execution.',
            comment: 'Can’t wait to see the results.',
            rating: 4,
        },
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-1.webp',
            review: 'Exceptional quality and attention to detail.',
            comment: 'Highly recommend this project.',
            rating: 5,
        },
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_122h_100.webp',
            review: 'A strong candidate with good prospects.',
            comment: 'Well thought out and professionally done.',
            rating: 3,
        },
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_101h_100.webp',
            review: 'A solid project with a lot of potential.',
            comment: 'Looking forward to future updates.',
            rating: 4,
        },
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100.webp',
            review: 'Great project! Very promising.',
            comment: 'Looking forward to seeing more updates.',
            rating: 4,
        },
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-3.webp',
            review: 'Impressive work with good potential.',
            comment: 'Interesting concept, well executed.',
            rating: 5,
        },
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-2.webp',
            review: 'Innovative approach and great execution.',
            comment: 'Can’t wait to see the results.',
            rating: 4,
        },
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-1.webp',
            review: 'Exceptional quality and attention to detail.',
            comment: 'Highly recommend this project.',
            rating: 5,
        },
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_122h_100.webp',
            review: 'A strong candidate with good prospects.',
            comment: 'Well thought out and professionally done.',
            rating: 4,
        },
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_101h_100.webp',
            review: 'A solid project with a lot of potential.',
            comment: 'Looking forward to future updates.',
            rating: 4,
        },
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-2.webp',
            review: 'Innovative approach and great execution.',
            comment: 'Can’t wait to see the results.',
            rating: 4,
        },
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_100h_100-1.webp',
            review: 'Exceptional quality and attention to detail.',
            comment: 'Highly recommend this project.',
            rating: 5,
        },
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_122h_100.webp',
            review: 'A strong candidate with good prospects.',
            comment: 'Well thought out and professionally done.',
            rating: 4,
        },
        {
            imagel: 'https://dkgroup.pk/wp-content/uploads/2024/03/crw_101h_100.webp',
            review: 'A solid project with a lot of potential.',
            comment: 'Looking forward to future updates.',
            rating: 4,
        },
        // Add more projects if needed
    ];
    const [currentSet, setCurrentSet] = useState(0);
    const slidesPerRow = 4; // Adjusted for mobile

    const totalRows = Math.ceil(projects.length / slidesPerRow);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSet((prevSet) => (prevSet + 1) % totalRows);
        }, 2000); // Change row every 5 seconds

        return () => clearInterval(interval);
    }, [totalRows]);

    return (
        <div className="flex items-center justify-center">
            <div className="container px-4 mx-auto my-16 md:px-24">
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                    {projects
                        .slice(currentSet * slidesPerRow, (currentSet + 1) * slidesPerRow)
                        .map((project, index) => (
                            <div key={index} className="relative overflow-hidden rounded-lg group">
                                <div className="relative flex items-center justify-center group">
                                    <div className="flex items-center justify-center sm:w-full w-[120%] sm:h-32 h-44 p-4 overflow-hidden">
                                        <img
                                            className="object-cover rounded-lg"
                                            src={project.imagel}
                                            alt="Investor"
                                        />
                                    </div>
                                    <div className="absolute inset-0 transition duration-300 bg-black opacity-0 group-hover:opacity-50"></div>
                                    <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-white transition duration-300 opacity-0 group-hover:opacity-100">
                                        <div className="flex items-center mb-2">
                                            {Array.from({ length: 5 }, (_, i) => (
                                                <FaStar
                                                    key={i}
                                                    className={`text-lg ${i < project.rating ? 'text-yellow-400' : 'text-gray-400'}`}
                                                />
                                            ))}
                                        </div>
                                        <div className="mb-2 text-sm md:text-base font-bold text-center">{project.review}</div>
                                        <div className="text-xs md:text-sm text-center">{project.comment}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>
            </div>
        </div>
    );
};

export default Investor;
