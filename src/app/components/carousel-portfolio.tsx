import AutoScroll from "embla-carousel-auto-scroll"
import {
    Carousel,
    CarouselContent,
    CarouselItem,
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
            <div className="mask-x-from-92%">
                <CarouselContent className="flex-1 h-full">
                    {carouselImages.map((items) => (
                        <CarouselItem key={items.id} className="sm:basis-1/2 lg:basis-">
                            <div key={items.id} className="outline-none relative border border-border/30@">
                                <div className="overflow-hidden shadow-lg">
                                    <ImageWithFallback
                                        src={items.img}
                                        alt={items.title}
                                        className="aspect-3/4 w-full h-auto object-cover transition-transform duration-500 hover:scale-105"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent flex items-end">
                                    <div className="p-6 max-sm:p-3 text-muted text-left">
                                        <h3 className="text-2xl max-sm:text-base mb-2 font-noto-serif">
                                            {items.title}
                                        </h3>
                                        <p className="text-muted-foreground font-manrope text-lg max-sm:text-sm">
                                            {items.description}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </div>
        </Carousel>
    )
}