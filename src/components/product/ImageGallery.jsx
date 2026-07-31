import { useState } from "react";
import { classNames, getImageUrl } from "../../utils/formatters";

const ImageGallery = ({ images = [] }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomStyle, setZoomStyle] = useState({});
  const [isZooming, setIsZooming] = useState(false);

  const list = images.length > 0 ? images : [{ url: "/placeholder-product.svg" }];

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({ transformOrigin: `${x}% ${y}%` });
  };

  return (
    <div className="flex flex-col-reverse sm:flex-row gap-4">
      <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible">
        {list.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIdx(idx)}
            aria-label={`View image ${idx + 1}`}
            className={classNames(
              "h-16 w-16 sm:h-20 sm:w-20 shrink-0 border-2 overflow-hidden transition-colors",
              idx === activeIdx ? "border-ink" : "border-transparent opacity-70 hover:opacity-100"
            )}
          >
            <img src={getImageUrl(img)} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      <div
        className="relative flex-1 aspect-square overflow-hidden bg-ink/5 cursor-zoom-in"
        onMouseEnter={() => setIsZooming(true)}
        onMouseLeave={() => setIsZooming(false)}
        onMouseMove={handleMouseMove}
      >
        <img
          src={getImageUrl(list[activeIdx])}
          alt="Product"
          className={classNames(
            "h-full w-full object-cover transition-transform duration-200",
            isZooming && "scale-150"
          )}
          style={isZooming ? zoomStyle : {}}
        />
      </div>
    </div>
  );
};

export default ImageGallery;
