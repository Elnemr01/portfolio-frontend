import { useState } from 'react'

const ProjectGalleryDesktop = ({ images }) => {
    const [selectedIndex, setSelectedIndex] = useState(0)
    const selected = images[selectedIndex] || images[0]

    return (
        <div className='flex flex-col gap-3'>
            <div className='w-full rounded-lg overflow-hidden border border-dark dark:border-light'>
                <img
                    src={selected.url}
                    alt={`project image ${selectedIndex + 1}`}
                    className='w-full object-cover'
                />
            </div>

            <div className='flex gap-3 flex-wrap pb-1'>
                {images.map((image, index) => (
                    <button
                        key={image.publicId || index}
                        type='button'
                        onClick={() => setSelectedIndex(index)}
                        className={`shrink-0 w-24 h-16 rounded-md overflow-hidden border-2 transition-all cursor-pointer ${
                            index === selectedIndex
                                ? 'border-primary opacity-100'
                                : 'border-dark dark:border-light opacity-60 hover:opacity-100'
                        }`}
                    >
                        <img
                            src={image.url}
                            alt={`project thumbnail ${index + 1}`}
                            className='w-full h-full object-cover'
                        />
                    </button>
                ))}
            </div>
        </div>
    )
}

export default ProjectGalleryDesktop
