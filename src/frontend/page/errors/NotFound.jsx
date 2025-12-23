import { Link } from 'react-router-dom';
import financialImage from "../../../assets/404-computer.svg";


function NotFound() {
    return (
        
        <section className="min-h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center px-4 py-10 relative overflow-hidden">
      
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-100/30 rounded-full blur-3xl"></div>            
                <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-gradient-to-tr from-blue-50/40 to-gray-100/40 rounded-full blur-2xl"></div>
                <div className="absolute top-1/4 right-1/3 w-16 h-16 bg-blue-100/20 rounded-full animate-float" style={{animationDelay: '1.5s'}}></div>            
                <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:60px_60px] opacity-50"></div>
            </div>

            <div className="max-w-5xl w-full grid lg:grid-cols-2 gap-10 items-center relative z-10"> 
                <div className="space-y-6 order-2 lg:order-1">            
                    <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white border border-gray-200 shadow-lg backdrop-blur-sm">
                        <span className="w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
                        <span className="text-[11px] tracking-wide leading-normal text-gray-500 font-semibold font-nunito">
                            404 • Page Not Found
                        </span>
                    </div>

                    <h1 className="text-3xl md:text-4xl font-extrabold leading-tight text-gray-600 font-nunito">
                        Oops<span className="text-blue-500">, page not found.</span>
                    </h1>

                    <div className="flex items-start gap-3 text-sm leading-6 font-medium text-gray-600 font-nunito">
                        <svg className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
                        </svg>

                        <p className="leading-relaxed">
                            Sorry, the page you're looking for doesn't exist or may have been moved.
                            Try going back to the homepage or explore other pages instead.
                            
                            <br/><br/>

                            <span className="text-gray-500 italic">
                                Don't worry — every great journey hits a dead end sometimes.  
                                Just pick a new direction and keep going!
                            </span>
                        </p>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                        <div className="flex-1 h-px bg-gradient-to-r from-gray-200 via-gray-300 to-transparent"></div>
                        <div className="w-2 h-2 rounded-full bg-blue-300"></div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <Link to="/login" className="min-w-[200px] text-center px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white text-sm font-bold flex justify-center items-center gap-2 shadow-lg hover:shadow-xl font-nunito">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"/>
                            </svg>
                            <span>Back to Login</span>
                        </Link>

                        <Link to="/login" className="min-w-[200px] text-center px-6 py-2.5 rounded-xl text-sm font-semibold text-gray-700 border border-gray-300 flex justify-center items-center gap-2 hover:bg-gray-100 transition-colors font-nunito">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd"/>
                            </svg>
                            <span>Return Back</span>
                        </Link>
                    </div>
                </div>

                <div className="flex justify-center lg:justify-end order-1 lg:order-2 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-transparent rounded-3xl blur-2xl"></div>
                    
                    <div className="relative">
                        <img src={financialImage} alt="404 Illustration" className="w-56 md:w-72 lg:w-[400px] xl:w-[450px] select-none pointer-events-none drop-shadow-2xl relative z-10"/>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default NotFound