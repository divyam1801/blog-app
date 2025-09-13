import { Image } from "@imagekit/react";

const ImageComponent = ({ className, src, width, height, alt }) => {
  const urlEndpoint = import.meta.env.VITE_IK_URL_ENDPOINT + src;

  console.log("Image URL:", urlEndpoint);
  return (
    <Image
      urlEndpoint={import.meta.env.VITE_IK_URL_ENDPOINT}
      path={src}
      className={className}
      loading="lazy"
      lqip={{ active: true, quality: 20 }}
      alt={alt}
      width={width}
      height={height}
    />
  );
};

export default ImageComponent;
