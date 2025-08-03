import React from "react";

export default function AppPromotion() {
    return (
        <div className="bg-amber-50 py-12 px-4 md:px-16 rounded-3xl my-10">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
                {/* Phone Image */}
                <div className="md:w-1/2 flex justify-center">
                    <img
                        src="https://res.cloudinary.com/dkbs0fx5s/image/upload/v1694961677/phone_mockup_foodmart.png"
                        alt="App Promo"
                        className="max-h-[500px] object-contain"
                    />
                </div>

                {/* Content */}
                <div className="md:w-1/2 text-center md:text-left">
                    <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4">
                        Shop faster with foodmart App
                    </h2>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sagittis sed
                        ptibus liberolectus nonet psryroin. Amet sed lorem posuere sit iaculis
                        amet, ac urna. Adipiscing fames semper erat ac in suspendisse iaculis.
                        Amet blandit tortor praesent ante vitae. A, enim pretium senectus magna.
                        Sagittis sed ptibus liberolectus non et psryroin.
                    </p>

                    {/* Store Buttons */}
                    <div className="flex flex-col sm:flex-row items-center gap-4">
                        <a
                            href="#"
                            className="block"
                        >
                            <img
                                src="https://upload.wikimedia.org/wikipedia/commons/5/5f/Available_on_the_App_Store_(black)_SVG.svg"
                                alt="App Store"
                                className="h-12"
                            />
                        </a>
                        <a
                            href="#"
                            className="block"
                        >
                            <img
                                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                                alt="Google Play"
                                className="h-12"
                            />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
