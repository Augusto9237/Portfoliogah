import { CarouselPortfolio } from "@/app/components/carousel-portfolio";
import profileImg from "../assets/Foto_de_Augusto_Sousa.jpg";
import img8 from "../assets/Foto_de_Augusto_Sousa_(8).jpg";
import img6 from "../assets/Foto_de_Augusto_Sousa_(6).jpg";
import img5 from "../assets/Foto_de_Augusto_Sousa_(5).jpg";
import img4 from "../assets/Foto_de_Augusto_Sousa_(4).jpg";
import img3 from "../assets/Foto_de_Augusto_Sousa_(3).jpg";
import img2 from "../assets/Foto_de_Augusto_Sousa_(2).jpg";
import img1 from "../assets/Foto_de_Augusto_Sousa_(1).jpg";
import imgBase1 from "../assets/Foto_de_Augusto_Sousa-1.jpg";
import { Brands } from "@/components/brands";

const carouselImages = [
    {
      id: 1,
      img: img8,
      title: "Imagem 8",
      description: "Descrição da imagem 8",
    },
    {
      id: 2,
      img: img6,
      title: "Imagem 6",
      description: "Descrição da imagem 6",
    },
    {
      id: 3,
      img: img5,
      title: "Imagem 5",
      description: "Descrição da imagem 5",
    },
    {
      id: 4,
      img: img4,
      title: "Imagem 4",
      description: "Descrição da imagem 4",
    },
    {
      id: 5,
      img: img3,
      title: "Imagem 3",
      description: "Descrição da imagem 3",
    },
    {
      id: 6,
      img: img2,
      title: "Imagem 2",
      description: "Descrição da imagem 2",
    },
    {
      id: 7,
      img: img1,
      title: "Imagem 1",
      description: "Descrição da imagem 1",
    },
    {
      id: 8,
      img: imgBase1,
      title: "Imagem Base 1",
      description: "Descrição da imagem base 1",
    },
  ];

 

export default function PortfolioPage() {
    return(
        <section id="skills" className=" overflow-hidden px-6 py-20 h-full min-h-[100dvh] max-h-fit">
        <div className="max-w-6xl mx-auto text-center">
          <span className="font-manrope text-sm max-sm:text-xs uppercase tracking-[0.35em] text-primary">
            Portfólio
          </span>
          <h2 className="mt-5 mb-8 font-noto-serif text-2xl leading-tight sm:text-4xl lg:text-5xl text-muted">
            Trabalhos Realizados
          </h2>
          <CarouselPortfolio carouselImages={carouselImages} />
          <Brands/>
        </div>
      </section>
    )
}