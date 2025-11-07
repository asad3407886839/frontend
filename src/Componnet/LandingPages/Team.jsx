
import React, { useState, useEffect } from 'react';

const Team = () => {
    const projects = [
        {
            imagel: 'https://avatars.mds.yandex.net/i?id=af345e299d5d160238873b034bd5d813413bdc72-10601011-images-thumbs&n=13',
            title1: "Umer Mirza",
        },
        {
            imagel: 'https://avatars.mds.yandex.net/i?id=b2316112bb78206d3755699dd466fcc7-5220968-images-thumbs&ref=rim&n=33&w=448&h=300',
            title1: "Ali",
        },
        {
            imagel: 'https://www.rgbrenner.com/hubfs/RGB-Logo-ServicesPage-ContactPhoto.jpg',
            title1: "Yashwa",
        },
        {
            imagel: 'https://avatars.mds.yandex.net/i?id=3f3cbb813669e434feac50bb215fb68121580cb0-8428826-images-thumbs&n=13',
            title1: "Umer Mirza",
        },
        {
            imagel: 'https://avatars.mds.yandex.net/i?id=11abfaf9ff284f36ae28cbdaf1f702d7-5089039-images-thumbs&ref=rim&n=33&w=359&h=300',
            title1: "Ali",
        },
        {
            imagel: 'https://avatars.mds.yandex.net/i?id=0214d364a643b79a261b31af1f93f43dea2d9ab0-8391913-images-thumbs&n=13',
            title1: "Yashwa",
        },
        {
            imagel: 'https://www.rgbrenner.com/hubfs/RGB-Logo-ServicesPage-ContactPhoto.jpg',
            title1: "Yashwa",
        },
        {
            imagel: 'https://avatars.mds.yandex.net/i?id=3f3cbb813669e434feac50bb215fb68121580cb0-8428826-images-thumbs&n=13',
            title1: "Umer Mirza",
        },
        {
            imagel: 'https://avatars.mds.yandex.net/i?id=11abfaf9ff284f36ae28cbdaf1f702d7-5089039-images-thumbs&ref=rim&n=33&w=359&h=300',
            title1: "Ali",
        },
    ];

    const [currentSet, setCurrentSet] = useState(0);
    const slidesPerPage = 3; // Number of slides to show per set

    const totalSets = Math.ceil(projects.length / slidesPerPage);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSet((prevSet) => (prevSet + 1) % totalSets);
        }, 2000); // Change set every 2 seconds

        return () => clearInterval(interval);
    }, [totalSets]);

    const handleDotClick = (index) => {
        setCurrentSet(index);
    };

    return (
        <div className="p-8 bg-white">
            <div className="container px-4 mx-auto md:px-24">
                <div className="overflow-hidden">
                    <div className="flex justify-center gap-8 flex-nowrap">
                        {projects
                            .slice(currentSet * slidesPerPage, (currentSet + 1) * slidesPerPage)
                            .map((project, index) => (
                                <div
                                    key={index}
                                    className="flex-shrink-0 w-64 mb-4 overflow-hidden border-2 border-yellow-500 rounded-lg shadow-lg sm:w-1/2 lg:w-1/4 xl:w-1/5"
                                >
                                    <div className="relative flex items-center justify-center">
                                        <div className="overflow-hidden rounded-full w-[120%] h-80 flex items-center justify-center p-8">
                                            <img
                                                className="object-cover object-center w-full h-full rounded-full"
                                                src={project.imagel}
                                                alt="Team Member"
                                            />
                                        </div>
                                        <div className="absolute inset-0 transition duration-300 bg-black opacity-0 hover:opacity-50"></div>
                                    </div>
                                    <div className="p-5 text-center">
                                        <h3 className="mt-2 text-xl font-semibold">{project.title1}</h3>
                                    </div>
                                </div>
                            ))}
                    </div>
                    <div className="flex justify-center mt-4">
                        {Array.from({ length: totalSets }, (_, index) => (
                            <button
                                key={index}
                                onClick={() => handleDotClick(index)}
                                className={`w-3 h-3 mx-1 rounded-full ${currentSet === index ? 'bg-black' : 'bg-gray-400'}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Team;
