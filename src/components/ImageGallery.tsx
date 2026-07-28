interface GalleryImage {
  src: string;
  alt: string;
}

interface ImageGalleryProps {
  images: GalleryImage[];
}

export default function ImageGallery({ images }: ImageGalleryProps) {
  if (!images || images.length === 0) return null;

  return (
    <div className={`grid gap-4 ${images.length === 1 ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"}`}>
      {images.map((img, index) => (
        <div key={index} className="rounded-xl overflow-hidden shadow-sm">
          <img
            src={img.src}
            alt={img.alt}
            className="w-full h-auto object-cover"
          />
        </div>
      ))}
    </div>
  );
}
