import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/autoplay';
import { Autoplay, Pagination, EffectFade, Navigation } from 'swiper/modules';
import { bannerLists } from '../../utils';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';

const slideGradients = [
    "bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950",
    "bg-gradient-to-r from-indigo-950 via-slate-900 to-blue-950",
    "bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900",
];

const HeroBanner = () => {
    return (
        <div className="rounded-3xl overflow-hidden shadow-custom">
            <Swiper
                grabCursor={true}
                autoplay={{
                    delay: 4500,
                    disableOnInteraction: false,
                }}
                navigation
                effect="fade"
                modules={[Pagination, EffectFade, Navigation, Autoplay]}
                pagination={{ clickable: true }}
                slidesPerView={1}
                className="w-full"
            >
                {bannerLists.map((item, i) => (
                    <SwiperSlide key={item.id}>
                        <div className={`${slideGradients[i % slideGradients.length]} sm:h-[440px] h-[380px] flex items-center`}>
                            <div className="max-w-7xl mx-auto w-full px-8 sm:px-14 flex flex-col-reverse lg:flex-row items-center justify-between gap-6">
                                <div className="lg:w-1/2 text-center lg:text-left space-y-4">
                                    <span className="inline-block px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-300 bg-blue-500/15 border border-blue-400/20 rounded-full">
                                        {item.title}
                                    </span>
                                    <h1 className="font-montserrat text-3xl sm:text-5xl font-extrabold text-white leading-tight">
                                        {item.subtitle}
                                    </h1>
                                    <p className="text-slate-300 text-sm sm:text-base max-w-md mx-auto lg:mx-0">
                                        {item.description}
                                    </p>
                                    <div className="pt-2">
                                        <Link
                                            to="/products"
                                            className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-blue-500 hover:text-white font-semibold px-6 py-3 rounded-xl shadow-lg transition-all duration-200"
                                        >
                                            <span>Shop Now</span>
                                            <FaArrowRight className="text-xs" />
                                        </Link>
                                    </div>
                                </div>

                                <div className="lg:w-1/2 flex justify-center">
                                    <img
                                        src={item?.image}
                                        alt={item.subtitle}
                                        className="max-h-[200px] sm:max-h-[320px] object-contain drop-shadow-2xl"
                                    />
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default HeroBanner;