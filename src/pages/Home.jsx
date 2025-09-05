import React from "react";
import Navbar from "../components/Navbar";
import homeImage from "../assets/téléchargement.png";

const Home = () => {
    return (
        <div className="min-h-screen w-full bg-black bg-opacity-80">
            <Navbar />
            <div className="container mx-auto pt-4 pb-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    <div className="md:w-1/2 p-4">
                        <h1 className="text-6xl font-bold text-[#F27405] mb-4 text-center">PredictFood</h1>
                        <p className="text-[#F2E2CE] leading-relaxed font-semibold text-3xl text-center">
                            L'IA qui révolutionne votre restaurant. <br />
                        </p>
                        <p className="text-[#BCD955] leading-relaxed text-xl text-center">
                            Réduisez le gaspillage de 20%, optimisez vos stocks et gangnez 2h par jours avec notre assistant intelligent !
                        </p>
                    </div>
                    <div className="md:w-1/2 p-4">
                        <img src={homeImage} alt="" className="w-full h-auto rounded-lg shadow-lg" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home;
