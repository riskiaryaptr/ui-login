import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../../common/Button";
import LoadingOverlay from "../../common/LoadingOverlay";
import financialImage from "../../../assets/images-1.png";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';


function Register() {
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const handleBackToLogin = (e) => {
        e.preventDefault();
        setIsLoading(true);
        
        setTimeout(() => {
            navigate('/login');
        }, 1200);
    };

    return (
        
        <section>

            <div className="min-h-screen flex flex-col md:flex-row">
                <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-blue-600 via-blue-500 to-blue-600 flex-col justify-center items-center relative overflow-hidden">
                    <div className="absolute top-6 left-6 md:top-8 md:left-8 z-20 flex items-center gap-2">
                        <div className="flex items-center justify-center w-10 h-10 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 shadow-md">
                            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" fillOpacity="0.9"/>
                                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </div>

                        <div className="flex flex-col">
                            <h1 className="text-white font-bold text-xl leading-none tracking-tight font-nunito mb-0.5">Overpay</h1>
                            <p className="text-white/70 text-[10px] leading-none tracking-wider font-nunito font-medium">Smart Payment</p>
                        </div>
                    </div>

                    <svg className="absolute -top-12 -left-20 md:-top-20 md:-left-24 w-[300px] h-[300px] z-0 opacity-25" viewBox="0 0 420 420" fill="none">
                        <circle cx="210" cy="210" r="210" fill="white" fillOpacity="0.15" stroke="white" strokeWidth="1" strokeOpacity="0.05"/>
                    </svg>

                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl animate-pulse"></div>
                        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>            
                        <div className="absolute top-20 right-20 w-40 h-40 border-2 border-white/10 rounded-full animate-float"></div>
                        <div className="absolute top-1/3 right-10 w-20 h-20 border border-white/5 rounded-full animate-float" style={{animationDelay: '2s'}}></div>                      
                        <div className="absolute bottom-32 left-16 w-32 h-32 border-2 border-white/10 rounded-2xl -rotate-12 animate-float" style={{animationDelay: '0.5s'}}></div>
                        <div className="absolute top-1/2 left-10 w-24 h-24 bg-white/5 rounded-xl rotate-45 animate-float" style={{animationDelay: '1.5s'}}></div>
                        <div className="absolute bottom-20 right-1/4 w-16 h-16 border border-white/10 rounded-lg rotate-12 animate-float" style={{animationDelay: '3s'}}></div>            
                        <div className="absolute top-40 left-1/4 w-20 h-20 bg-white/5 animate-float" style={{clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)', animationDelay: '2.5s'}}></div>                      
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
                    </div>

                    <div className="relative z-10 flex flex-col items-center px-8 sm:px-12 md:px-16 lg:px-20">            
                        <div className="flex items-center justify-center">
                            <img src={financialImage} alt="Financial Dashboard Illustration" className="object-contain drop-shadow-2xl"/>
                        </div>

                        <div className="text-center text-white w-full max-w-[280px] sm:max-w-xs md:max-w-sm lg:max-w-md mx-auto">
                            <Swiper modules={[Pagination, Autoplay]} spaceBetween={30} slidesPerView={1} speed={800}
                                pagination={{ 
                                    clickable: true,
                                    bulletClass: 'swiper-pagination-bullet !w-1.5 !h-1.5 !rounded-full !bg-white hover:!bg-white/70 transition-all duration-300',
                                    bulletActiveClass: 'swiper-pagination-bullet-active !w-8 !h-1.5 !rounded-full !bg-white shadow-lg'
                                }}

                                autoplay={{
                                    delay: 5000,
                                    disableOnInteraction: false,
                                }} loop={true} className="w-full">


                                <SwiperSlide>
                                    <div className="pb-10">
                                        <h2 className="text-xl sm:text-2xl md:text-2xl font-bold mb-2 font-nunito tracking-wide bg-gradient-to-r from-white via-blue-50 to-white bg-clip-text text-transparent">
                                            Speedy, Easy and Fast
                                        </h2>
                                        
                                        <p className="text-blue-50/90 text-xs sm:text-sm md:text-sm leading-relaxed font-nunito font-medium tracking-wide">
                                            Verpay helps you set saving goals, earn cash back offers. Go to disclaimer for more details and get paychecks up to two days early. Get a <span className="text-yellow-300 font-bold px-2 py-0.5 bg-yellow-400/20 rounded-md">$20</span> bonus when you receive qualifying direct deposits.
                                        </p>
                                    </div>
                                </SwiperSlide>

                                <SwiperSlide>
                                    <div className="pb-10">
                                        <h2 className="text-xl sm:text-2xl md:text-2xl font-bold mb-2 font-nunito tracking-wide bg-gradient-to-r from-white via-blue-50 to-white bg-clip-text text-transparent">
                                            Secure & Reliable
                                        </h2>
                                        
                                        <p className="text-blue-50/90 text-xs sm:text-sm md:text-sm leading-relaxed font-nunito font-medium tracking-wide">
                                            Your money is protected with bank-level security and encryption. We use advanced technology to keep your financial data safe and secure. Trust Verpay for <span className="text-green-300 font-bold px-2 py-0.5 bg-green-400/20 rounded-md">100%</span> secure transactions.
                                        </p>
                                    </div>
                                </SwiperSlide>

                                <SwiperSlide>
                                    <div className="pb-10">
                                        <h2 className="text-xl sm:text-2xl md:text-2xl font-bold mb-2 font-nunito tracking-wide bg-gradient-to-r from-white via-blue-50 to-white bg-clip-text text-transparent">
                                            Smart Money Management
                                        </h2>
                                        
                                        <p className="text-blue-50/90 text-xs sm:text-sm md:text-sm leading-relaxed font-nunito font-medium tracking-wide">
                                            Take control of your finances with our tracking tools. Monitor your expenses in real-time and get detailed reports to help you. Experience a smarter way to manage your wealth with <span className="text-purple-300 font-bold px-2 py-0.5 bg-purple-400/20 rounded-md">Verpay</span>.
                                        </p>
                                    </div>
                                </SwiperSlide>
                            </Swiper>
                        </div>
                    </div>
                </div>

                <div className="w-full md:w-1/2 flex flex-col justify-center min-h-screen px-5 md:px-8 xl:px-20 py-14 relative bg-white">
                    <div className="max-w-md w-full mx-auto flex items-center justify-center">    
                        <div className="text-center">
                            <h2 className="text-2xl font-bold text-gray-600 mb-1 font-nunito font-bold leading-normal tracking-wide">
                                Sign up to your account
                            </h2>

                            <p className="text-gray-500 font-nunito text-sm/6 tracking-wide font-medium leading-normal">
                                Send, spend and <span className="text-blue-500">save smarter</span>
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2 gap-3 mb-3 mt-8">
                        <button type="button" className="flex items-center justify-center border border-gray-200 rounded-xl py-2.5 px-3 bg-white">                       
                            <svg className="mr-2" width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-id="IcBrandGoogle">
                                <g clipPath="url(#clip0_36737_45212)">
                                    <path d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24Z" fill="white"></path>
                                    <path d="M20.64 12.2047C20.64 11.5665 20.5827 10.9529 20.4764 10.3638H12V13.8451H16.8436C16.635 14.9701 16.0009 15.9233 15.0477 16.5615V18.8197H17.9564C19.6582 17.2529 20.64 14.9456 20.64 12.2047Z" fill="#4285F4"></path>
                                    <path d="M11.9998 21C14.4298 21 16.467 20.1941 17.9561 18.8195L15.0475 16.5613C14.2416 17.1013 13.2107 17.4204 11.9998 17.4204C9.65567 17.4204 7.67158 15.8372 6.96385 13.71H3.95703V16.0418C5.43794 18.9831 8.48158 21 11.9998 21Z" fill="#34A853"></path>
                                    <path d="M6.96409 13.7098C6.78409 13.1698 6.68182 12.593 6.68182 11.9998C6.68182 11.4066 6.78409 10.8298 6.96409 10.2898V7.95801H3.95727C3.34773 9.17301 3 10.5476 3 11.9998C3 13.4521 3.34773 14.8266 3.95727 16.0416L6.96409 13.7098Z" fill="#FBBC05"></path>
                                    <path d="M11.9998 6.57955C13.3211 6.57955 14.5075 7.03364 15.4402 7.92545L18.0216 5.34409C16.4629 3.89182 14.4257 3 11.9998 3C8.48158 3 5.43794 5.01682 3.95703 7.95818L6.96385 10.29C7.67158 8.16273 9.65567 6.57955 11.9998 6.57955Z" fill="#EA4335"></path>
                                </g>

                                <defs>
                                    <clipPath id="clip0_36737_45212">
                                        <rect width="24" height="24" fill="white"></rect>
                                    </clipPath>
                                </defs>
                            </svg>

                            <span className="text-sm/6 leading-normal tracking-wide font-semibold text-gray-600 font-nunito">
                                Sign Up with Google
                            </span>
                        </button>

                        <button type="button" className="flex items-center justify-center border border-gray-200 rounded-xl py-2.5 px-3 bg-white">                      
                            <svg className="mr-2" width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-id="IcBrandApple">
                                <path d="M12.2465 6.34615C13.1661 6.34615 14.3189 5.70534 15.0053 4.85092C15.6271 4.07661 16.0804 2.99523 16.0804 1.91386C16.0804 1.76701 16.0674 1.62015 16.0415 1.5C15.0183 1.54005 13.7878 2.20757 13.0495 3.10203C12.4667 3.7829 11.9356 4.85092 11.9356 5.94565C11.9356 6.10585 11.9616 6.26605 11.9745 6.31945C12.0393 6.3328 12.1429 6.34615 12.2465 6.34615ZM9.00843 22.5C10.2648 22.5 10.8218 21.6322 12.389 21.6322C13.9821 21.6322 14.3318 22.4733 15.7307 22.4733C17.1036 22.4733 18.0232 21.165 18.891 19.8833C19.8625 18.4148 20.264 16.973 20.2899 16.9062C20.1992 16.8795 17.5699 15.7715 17.5699 12.6608C17.5699 9.96408 19.6423 8.7492 19.7588 8.65575C18.3859 6.62651 16.3006 6.57311 15.7307 6.57311C14.1894 6.57311 12.933 7.53433 12.1429 7.53433C11.288 7.53433 10.1612 6.62651 8.8271 6.62651C6.28845 6.62651 3.71094 8.78926 3.71094 12.8744C3.71094 15.411 4.66941 18.0944 5.84807 19.8299C6.85835 21.2985 7.7391 22.5 9.00843 22.5Z" fill="black"></path>
                            </svg>
                            
                            <span className="text-sm/6 leading-normal tracking-wide font-semibold text-gray-600 font-nunito">
                                Sign Up with Apple
                            </span>
                        </button>
                    </div>

                    <div className="flex items-center my-4">
                        <span className="h-px flex-1 bg-gray-200"></span>
                        <span className="px-5 text-sm/6 leading-normal font-semibold text-gray-600 font-nunito tracking-wide">
                            Or with email
                        </span>
                        <span className="h-px flex-1 bg-gray-200"></span>
                    </div>

                    <form action="" className="space-y-5 mt-3">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label htmlFor="fullname" className="block text-sm font-semibold text-gray-600 mb-2.5 tracking-wide leading-normal">
                                    Full Name
                                    <span className="ml-0 text-red-500 font-nunito text-sm/6 tracking-wide leading-tight">*</span>
                                </label>
                                <input type="text" id="fullname" className="w-full border border-gray-300 rounded-lg px-3 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 placeholder:font-nunito placeholder:text-sm/6 text-gray-600 font-nunito tracking-wide leading-tight" placeholder="Full Name" required />
                            </div>

                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold text-gray-600 mb-2.5 tracking-wide leading-normal">
                                    Email
                                    <span className="ml-0 text-red-500 font-nunito text-sm/6 tracking-wide leading-tight">*</span>
                                </label>
                                <input type="email" id="email" className="w-full border border-gray-300 rounded-lg px-3 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 placeholder:font-nunito placeholder:text-sm/6 text-gray-600 font-nunito tracking-wide leading-tight" placeholder="Email" required />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-semibold text-gray-600 mb-2.5 tracking-wide leading-normal">
                                Password
                                <span className="ml-0 text-red-500 font-nunito text-sm/6 tracking-wide leading-tight">*</span>
                            </label>

                            <div className="relative">
                                <input type="password" id="password" className="w-full border border-gray-300 rounded-lg px-3 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 placeholder:font-nunito placeholder:text-sm/6 text-gray-600 font-nunito tracking-wide leading-tight" placeholder="********" required />
                                <button type="button" className="toggle-password absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 flex items-center justify-center h-6 w-6 p-0" data-target="password" tabIndex="-1">
                                    <svg className="eye-icon w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-semibold text-gray-600 mb-2.5 tracking-wide leading-normal">
                                Confirm Password
                                <span className="ml-0 text-red-500 font-nunito text-sm/6 tracking-wide leading-tight">*</span>
                            </label>

                            <div className="relative">
                                <input type="password" id="confirmPassword" className="w-full border border-gray-300 rounded-lg px-3 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-gray-400 placeholder:font-nunito placeholder:text-sm/6 text-gray-600 font-nunito tracking-wide leading-tight" placeholder="********" required />
                                <button type="button" className="toggle-password absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 flex items-center justify-center h-6 w-6 p-0" data-target="confirmPassword" tabIndex="-1">
                                    <svg className="eye-icon w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="flex items-start">
                            <input type="checkbox" id="terms" className="w-4 h-4 mt-0.5 text-blue-500 border-gray-300" required />
                            <label htmlFor="terms" className="ml-2 text-xs font-medium text-gray-600 font-nunito tracking-wide leading-normal cursor-pointer">
                                By creating an account, you agreeing to our <a href="/not-found" className="text-blue-600 font-semibold hover:underline">Privacy Policy</a>, and <a href="/not-found" className="text-blue-600 font-semibold hover:underline">Electronics Communication Policy</a>.
                            </label>
                        </div>

                        <div className="w-full mt-6">
                            <Button type="submit" className="w-full">Sign Up</Button>
                        </div>                        
                    </form>

                    <div className="mt-4.5 text-center text-sm/6 font-nunito tracking-wide leading-tight text-gray-600 font-semibold">
                        <span>Already have an account?</span>
                        <a href="/login" onClick={handleBackToLogin} className="text-blue-600 font-bold hover:underline ml-1">Sign In</a>
                    </div>
                </div>
            </div>

            <LoadingOverlay 
                isVisible={isLoading}
                message="Loading..."
                subtitle="Redirecting to Login page"
            />
        </section>
    )
}

export default Register