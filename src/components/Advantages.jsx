import React from 'react';
import headingArrow from '../assets/iconoir_arrow-tr-white.svg'
import devicesIllustration from '../assets/Illustrations.svg'
import eyeShape from '../assets/Shape-eye.svg'

const Advantage = () => {
    const accordionItems = [
        {
            id: 1,
            title: 'Engage',
            content: 'Reach out to visitors proactively using personalized chatbot greetings. Turn website visits into sales opportunities.',
            isActive: true, 
        },
        {
            id: 2,
            title: 'Nurture',
            content: 'Lead customers to a sale through recommended purchases and tailored offerings.',
            isActive: false,
        },
        {
            id: 3,
            title: 'Qualify',
            content: 'Generate and qualify prospects automatically. Transfer high-intent leads to your sales reps in real time to shorten the sales cycle.',
            isActive: false,
        }
    ];

    return (
        <section className="w-full max-w-[1440px] mx-auto px-[32px] py-16 font-['Inter']">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-[10px]">

                <div className="lg:col-span-4 bg-[#F8F9FA] rounded-[32px] p-8 lg:p-10 flex flex-col justify-between h-full">
                    <p className="text-[#5B5B5B] text-[16px] leading-[1.6] mb-8">
                        Throughout your customer's entire buying journey, Rotar AI allow you to delight them at every step of the way, from their first visit to the final purchase.
                    </p>

                    <button className="bg-[#111111] text-white w-[200px] h-[56px] rounded-[100px] flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
                        <span className="font-medium text-[16px]">Get Started</span>

                        <img
                            src={headingArrow} 
                            alt="Get Started"
                            className="w-[20px] h-[20px] object-contain"
                        />
                    </button>
                </div>

                <div className="lg:col-span-8 flex items-center lg:pl-8 py-8 lg:py-0">
                    <h2 className="text-[48px] md:text-[56px] leading-[1.3] font-medium text-gray-900 tracking-tight">
                        <span className="inline-block bg-[#C6FBE5] rounded-full px-4 py-1 mb-2">
                            Redefining
                        </span>{' '}
                        Conversations<br />
                        and{' '}
                        <span className="inline-block bg-[#C6FBE5] rounded-full px-4 py-1">
                            Enhancing
                        </span>{' '}
                        User<br />
                        experience

                        <img
                            src={eyeShape}
                            alt="Arrow"
                            className="inline-block ml-4 align-middle w-[190px] h-[72px] object-contain cursor-pointer"
                        />
                    </h2>
                </div>

                <div className="lg:col-span-4 flex flex-col gap-4 mt-8 lg:mt-0">
                    {accordionItems.map((item) => (
                        <div
                            key={item.id}
                            className={`p-6 rounded-[24px] transition-colors duration-300 cursor-pointer ${item.isActive ? 'bg-[#FFECC3]' : 'bg-transparent hover:bg-gray-50'
                                }`}
                        >
                            <h3 className="text-[20px] font-semibold text-gray-900 mb-3">
                                {item.title}
                            </h3>
                            <p className={`text-[15px] leading-[1.6] ${item.isActive ? 'text-gray-800' : 'text-gray-500'}`}>
                                {item.content}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="lg:col-span-8 bg-[#C6FBE5] rounded-[32px] overflow-hidden flex items-center justify-center p-8 mt-8 lg:mt-0 min-h-[400px]">
                    <img
                        src={devicesIllustration}
                        alt="Rotar AI on Mobile and Desktop"
                        className="w-full h-auto max-w-[800px] object-contain"
                    />
                </div>

            </div>
        </section>
    );
};

export default Advantage;