import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel'

const ProjectGalleryMobile = ({ images }) => {
    return (
        <Carousel className='w-full'>
            <CarouselContent>
                {images.map((image, index) => (
                    <CarouselItem key={image.publicId || index}>
                        <div className='rounded-lg overflow-hidden border border-dark dark:border-light'>
                            <img
                                src={image.url}
                                alt={`project image ${index + 1}`}
                                className='w-full max-h-[320px] object-cover'
                            />
                        </div>
                    </CarouselItem>
                ))}
            </CarouselContent>
            {images.length > 1 && (
                <>
                    <CarouselPrevious className='left-2' />
                    <CarouselNext className='right-2' />
                </>
            )}
        </Carousel>
    )
}

export default ProjectGalleryMobile
