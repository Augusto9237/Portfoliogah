
import AutoScroll from "embla-carousel-auto-scroll"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface CarouselPortfolioProps {
    carouselImages: {
        id: number;
        img: any;
        title: string;
        description: string;
    }[]
}

export function CarouselPortfolio({ carouselImages }: CarouselPortfolioProps) {
    return (
        <Carousel className="w-full flex-1"
            plugins={[
                AutoScroll({
                    speed: 0.5,
                    startDelay: 0,
                    stopOnInteraction: false
                })
            ]}
            opts={{
                align: "start",
                loop: true,
            }}

        >
            <CarouselContent>
                {carouselImages.map((items) => (
                    <CarouselItem key={items.id} className="sm:basis-1/2">
                        <div key={items.id} className="px-3 outline-none relative">
                            <div className="overflow-hidden shadow-lg">
                                <ImageWithFallback
                                    src={items.img}
                                    alt={items.title}
                                    className="aspect-3/4 w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
                                />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent flex items-end">
                                <div className="p-6 text-muted">
                                    <h3 className="text-2xl mb-2 font-noto-serif">
                                        {items.title}
                                    </h3>
                                    <p className="text-muted-foreground font-manrope text-lg">
                                        {items.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
        </Carousel>
    )
}
