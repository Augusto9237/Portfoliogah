import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import profileImg from "../imports/Foto_de_Augusto_Sousa.jpg";
import img8 from "../imports/Foto_de_Augusto_Sousa_(8).jpg";
import img6 from "../imports/Foto_de_Augusto_Sousa_(6).jpg";
import img5 from "../imports/Foto_de_Augusto_Sousa_(5).jpg";
import img4 from "../imports/Foto_de_Augusto_Sousa_(4).jpg";
import img3 from "../imports/Foto_de_Augusto_Sousa_(3).jpg";
import img2 from "../imports/Foto_de_Augusto_Sousa_(2).jpg";
import img1 from "../imports/Foto_de_Augusto_Sousa_(1).jpg";
import imgBase1 from "../imports/Foto_de_Augusto_Sousa-1.jpg";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import {
  Mail,
  Phone,
  MapPin,
  Award,
  Briefcase,
  Star,
} from "lucide-react";

export default function App() {
  const carouselImages = [
    img8,
    img6,
    img5,
    img4,
    img3,
    img2,
    img1,
    imgBase1,
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  const portfolioItems = [
    {
      image:
        "https://s2.glbimg.com/FDCWRJGoynOFy2s9miHbU1cpgwE=/e.glbimg.com/og/ed/f/original/2020/08/23/perfumessite.jpg",
      title: "Perfumaria Designer",
      description:
        "Fragrâncias de marcas renomadas, com abordagem consultiva para identificar o perfume ideal para cada cliente.",
    },
    {
      image:
        "https://down-br.img.susercontent.com/file/br-11134207-820mb-mms15ph3yb5t13",
      title: "Perfumaria Árabe",
      description:
        "Linhas exclusivas e intensas, com foco em notas marcantes e experiência olfativa sofisticada.",
    },
    {
      image:
        "https://blog.etiquetaunica.com.br/wp-content/uploads/2025/04/foto-dior-beauty-250425.jpg",
      title: "Skincare",
      description:
        "Cuidados com a pele orientados por tipo e necessidade, promovendo saúde, tratamento e bem-estar.",
    },
    {
      image:
        "https://blog.etiquetaunica.com.br/wp-content/uploads/2025/04/foto-produtos-burberry-beauty-250425.jpg",
      title: "Maquiagem",
      description:
        "Seleção de cosméticos com demonstração prática, valorizando a beleza e elevando a experiência de compra.",
    },
  ];

  const specializations = [
    {
      icon: Award,
      title: "Marcas Premium",
      description:
        "Especialista em marcas de perfumes e cosméticos de luxo",
    },
    {
      icon: Star,
      title: "Relacionamento com Clientes",
      description:
        "Construindo relacionamentos duradouros com clientes exigentes",
    },
    {
      icon: Briefcase,
      title: "Excelência em Vendas",
      description:
        "Desempenho consistente com histórico comprovado",
    },
  ];

  return (
    <div className="size-full overflow-auto scroll-smooth bg-gradient-to-br from-rose-50 via-white to-purple-50">
      {/* Header Navigation */}
      <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/70 border-b border-rose-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#home" className="text-xl font-bold bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
            AG
          </a>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors">Sobre Mim</a>
            <a href="#expertise" className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors">Expertise</a>
            <a href="#skills" className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors">Habilidades</a>
            <a href="#contact" className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors">Contato</a>
          </nav>
          {/* Mobile menu could be implemented here if needed, but keeping it simple for now */}
          <div className="md:hidden flex items-center gap-4">
            <a href="#contact" className="text-sm font-medium text-rose-600">Contato</a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden shadow-xl ring-4 ring-rose-100">
              <ImageWithFallback
                src={profileImg}
                alt="Alexssandra Gaetana"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-6xl mb-4 bg-gradient-to-r from-rose-600 to-purple-600 bg-clip-text text-transparent">
              Alexssandra Gaetana
            </h1>
            <p className="text-2xl text-gray-600 mb-6">
              Promotora de Vendas em Perfumaria & Cosméticos
            </p>
            <div className="flex items-center justify-center gap-2 text-gray-500">
              <Award className="w-5 h-5" />
              <span>
                7+ Anos de Excelência em Beleza de Luxo
              </span>
            </div>
          </div>

          <p className="text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Transformando sonhos de beleza em realidade através
            de consultorias personalizadas e conhecimento
            especializado nas melhores fragrâncias e cosméticos.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white/50 backdrop-blur">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl mb-12 text-center text-gray-800">
            Sobre Mim
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {specializations.map((spec, index) => {
              const Icon = spec.icon;
              return (
                <div
                  key={index}
                  className="text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-rose-100 to-purple-100 rounded-full flex items-center justify-center">
                    <Icon className="w-8 h-8 text-purple-600" />
                  </div>
                  <h3 className="text-xl mb-2 text-gray-800">
                    {spec.title}
                  </h3>
                  <p className="text-gray-600">
                    {spec.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 p-8 bg-gradient-to-r from-rose-100 to-purple-100 rounded-2xl">
            <p className="text-lg text-gray-700 leading-relaxed text-center max-w-3xl mx-auto">
              Com mais de 7 anos de experiência na indústria de
              beleza de luxo, sou especializada em ajudar
              clientes a descobrir suas fragrâncias exclusivas e
              soluções cosméticas perfeitas. Minha paixão está
              em compreender preferências individuais e
              combiná-las com os melhores produtos de marcas
              prestigiadas mundialmente.
            </p>
          </div>

          <div className="mt-16 px-4">
            <Slider {...sliderSettings}>
              {carouselImages.map((imgSrc, index) => (
                <div key={index} className="px-3 outline-none">
                  <div className="aspect-[3/4] overflow-hidden rounded-2xl shadow-lg">
                    <ImageWithFallback
                      src={imgSrc}
                      alt={`Galeria ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section id="expertise" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl mb-4 text-center text-gray-800">
            Minha Expertise
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            Criando experiências excepcionais de beleza
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {portfolioItems.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end">
                  <div className="p-6 text-white">
                    <h3 className="text-2xl mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-200">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-white/50 backdrop-blur">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl mb-12 text-center text-gray-800">
            Habilidades Profissionais
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Perfil de Fragrâncias & Consultoria",
              "Conhecimento de Produtos de Marcas Luxuosas",
              "Análise de Tipo de Pele",
              "Harmonização de Cores & Arte em Maquiagem",
              "Gestão de Relacionamento com Clientes",
              "Previsão de Tendências & Análise de Mercado",
              "Gestão de Inventário",
              "Estratégia e Execução de Vendas",
            ].map((skill, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-4 bg-white rounded-xl shadow"
              >
                <div className="w-2 h-2 bg-gradient-to-r from-rose-500 to-purple-500 rounded-full"></div>
                <span className="text-gray-700">{skill}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl mb-6 text-gray-800">
            Vamos Conversar
          </h2>
          <p className="text-xl text-gray-600 mb-12">
            Pronta para descobrir sua fragrância perfeita ou
            solução de beleza?
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <a
              href="mailto:alexssandra.gaetana@email.com"
              className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-purple-500 rounded-full flex items-center justify-center">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <span className="text-gray-700">
                alexssandra.gaetana@email.com
              </span>
            </a>

            <div className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-purple-500 rounded-full flex items-center justify-center">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <span className="text-gray-700">
                +1 (555) 123-4567
              </span>
            </div>

            <div className="flex flex-col items-center gap-3 p-6 bg-white rounded-xl shadow-lg">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-purple-500 rounded-full flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <span className="text-gray-700">
                Disponível para Consultorias
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-gradient-to-r from-rose-600 to-purple-600 text-white text-center">
        <p className="text-lg">
          © 2026 Alexssandra Gaetana - Consultora de Beleza de
          Luxo
        </p>
        <p className="text-rose-100 mt-2">
          Criando experiências de beleza com paixão e expertise
        </p>
      </footer>
    </div>
  );
}