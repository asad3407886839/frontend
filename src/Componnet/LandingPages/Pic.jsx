// import React from 'react';

// const images = [
//     { id: 1, src: 'https://dkgroup.pk/wp-content/uploads/2024/03/project-coins-2-1024x442.png', alt: 'Image 1' },
//     { id: 2, src: 'https://dkgroup.pk/wp-content/uploads/2024/03/Screenshot_2024-02-29_at_16-15-38_our_clients.pdf-removebg-preview.png', alt: 'Image 2' }
// ];

// const Pic = () => {
//     return (
//         <div className="flex items-center justify-center bg-white ">
//             <div className="space-x-4">
//                 {images.map((image) => (
//                     <img key={image.id} src={image.src} alt={image.alt}  />
//                 ))}
//             </div>
//         </div>
//     );
// }

// export default Pic;


import React from 'react';
import i from '../../assets/td1.png'
const Pic = () => {
    return (
        <div className="flex flex-col items-center">
            <div className=" sm:w-[60%]">
                <img 
                    src={i} 
                    alt="Image 1" 
                    className="w-[120%] -mt-8"
                />
            </div>

            <div className="w-full ml-0 sm:w-3/4 lg:w-1/2 sm:ml-20">
                <img 
                    src="https://dkgroup.pk/wp-content/uploads/2024/03/Screenshot_2024-02-29_at_16-15-38_our_clients.pdf-removebg-preview.png" 
                    alt="Image 2" 
                    className="object-cover w-full h-auto"
                />
            </div>
        </div>
    );
}

export default Pic;