import React from "react";
import { FaCalendarDays,FaArrowDown  } from "react-icons/fa6";
import './App.css';

export default function App() {
  return (
    <>

        <div>
            <div className="flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold tracking-wide shadow-[0_0_0_6px0rgba(87,200,150,0.15),0_0_30px_rgba(87,200,100,0.5)]" style={{height : "50px", width : "fit-content", marginLeft:"400px"}}>
              <img src="/assets/2_Logo_Bulle_2.png" alt="logo" className="w-9 h-9 " />
              <span className="whitespace-nowrap">Créer un site web {" "} 
                <span className="relative">vraiment 
                  <span className="absolute left-0 -bottom-1 w-full h-[3px] bg-black rounded-full">
                </span></span> unique</span>
            </div>

            <h1 className="max-x-xl text-gray-300 leading-relaxed  text-base">
              Votre <span className="text-[#57d6a4] ">site</span>  doit donner envie de{" "}  <span className="text-[#57d6a4] ">rester </span> 
              pas de{""} <span className="line-through decoration-[#1c1c1c] decoration-4 text-[57d6a4]">revenir en arrière</span>
            </h1>

            <p className="max-x-xl text-gray-300 leading-relaxed  text-base">
              Design moderne, SEO solide, suivi complet : <br />
              on construit un site qui retient vos visiteurs et vous apporte des résultats.
            </p>

            <div className="flex flex-wrap gap-4 mt-4 justify-center">
              <button className="flex items-center gap-2 bg-white text-black font-bold px-6 py-3 rounded-xl hover:bg-[#6ee6b6] hover:-translate-y1 transition shadow-lg"><FaCalendarDays/> Prendre RDV</button>
              <button className="flex items-center gap-2 border border-white">Découvrir nos projets<FaArrowDown/> </button>

            </div>
            <img src="/assets/3_Un_Ptit_Click_2.png" alt="" style={{marginLeft: "360px", marginTop : "-18px"}}/>


        </div>


    </>
  );
}
