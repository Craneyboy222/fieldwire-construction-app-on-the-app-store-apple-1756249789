import React from 'react';

interface GalleryProps {
  images: string[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {images.map((image, index) => (
        <div key={index} className="border rounded overflow-hidden">
          <img src={image} alt={`Gallery item ${index}`} className="w-full h-auto" />
        </div>
      ))}
    </div>
  );
};

export default Gallery;