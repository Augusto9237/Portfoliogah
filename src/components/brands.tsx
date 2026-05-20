
import grl from "../assets/guerlain.png"

export function Brands(){
    const brands = [{
        id: 1,
        name: "Dior",
        img: "https://companieslogo.com/img/orig/CDI.PA_BIG.D-2649438c.png?t=1720244491",
      },
      {
        id: 2,
        name: "Tom Ford",
        img: "https://logodix.com/logo/654959.png",
      },
      {
        id: 3,
        name: "Guerlain",
        img: grl,
      },
      {
        id: 4,
        name: "Issey Myake",
        img: "https://i0.wp.com/tailormadescents.com/wp-content/uploads/2023/12/Issey-Miyake-Logo-dropshadow-rsz2.png?fit=300%2C300&ssl=1"
      },
      {
        id: 5,
        name: "jo malone",
        img:"https://logodix.com/logo/396843.png"
      },
      {
        id:6,
        name: "Chanel",
        img: "https://armaf.uk/cdn/shop/files/1._ARMAF_TXT_LOGO_-_WHITE_PNG.png?v=1769167139&width=787"
      }
    ]

    return(
        <div className="mt-10 space-y-6 px-6">
            <h4 className="font-manrope text-xs font-semibold uppercase tracking-[0.35em] text-primary">Marcas que Confiam</h4>
        <div className="grid grid-cols-4 max-sm:grid-cols-2 gap-5">
            {brands.map((brand) => (
            <div key={brand.id} className="p-4 items-center flex max-h-[50px] overflow-hidden">
                <img src={brand.img} alt={brand.name} className="object-cover w-full h-auto"/>
            </div>
            ))}
        </div>
        </div>
    )
}