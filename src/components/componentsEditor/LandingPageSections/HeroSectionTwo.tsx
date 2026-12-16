import * as React from "react";
import {
  msg,
  YextComponentConfig,
  YextFields,
  toPuckFields,
  useTemplateProps,
  backgroundColors,
  ThemeColor,
  useDocument,
} from "@yext/visual-editor";
import {
  PuckComponent,
  type DefaultComponentProps,
} from "@puckeditor/core";
import { ComplexImage } from "../../../types/autogen"; 
import { Image } from "@yext/pages-components";

interface HeroSectionStyles {
  backgroundColor: ThemeColor;
}


export interface HeroSectionTwoProps extends DefaultComponentProps {
  styles: HeroSectionStyles;
}


const heroFields: YextFields<HeroSectionTwoProps> = {
  styles: {
    type: "object",
    label: msg("fields.styles", "Styles"),
    objectFields: {
      backgroundColor: {
        type: "basicSelector",
        label: msg("fields.backgroundColor", "Background Color"),
        options: "BACKGROUND_COLOR",
      },
    },
  },
};


export const HeroSectionComponent: PuckComponent<HeroSectionTwoProps> = ({
  styles,
  analytics,
}) => {
  const { document } = useTemplateProps();

  const images: ComplexImage[] = document?.c_heroBackgroundImage ?? [];

  const [currentIndex, setCurrentIndex] = React.useState(0);

  React.useEffect(() => {
    setCurrentIndex((index) =>
      Math.min(index, Math.max(images.length - 1, 0))
    );
  }, [images.length]);

  const previousImage = () => {
    setCurrentIndex((index) =>
      (index - 1 + images.length) % images.length
    );
  };

  const nextImage = () => {
    setCurrentIndex((index) => (index + 1) % images.length);
  };

  const primaryCTA = document?.c_primaryCTA;
  const ctaLink =
    primaryCTA?.link || (document?.slug ? `/${document.slug}` : undefined);

  return (
    <section
      className="relative isolate min-h-[500px] overflow-hidden bg-black sm:min-h-[650px] md:min-h-[750px]"
      style={{
        backgroundColor:
          styles?.backgroundColor?.selectedColor ||
          backgroundColors.background1.value.selectedColor,
      }}
      data-ya-scope={analytics?.scope}
    >
      {/* Background images */}
      {images.length > 0 ? (
        images.map((photo, index) => (
          <div
            key={`${photo.image.url}-${index}`}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentIndex
                ? "z-0 opacity-100"
                : "pointer-events-none z-[-1] opacity-0"
            }`}
            aria-hidden={index !== currentIndex}
          >
            <Image
              image={photo.image}
              className="h-full w-full"
              style={{
                objectFit: "cover",
                objectPosition: "center",
              }}
              loading={index === 0 ? "eager" : "lazy"}
            />
          </div>
        ))
      ) : (
        <div className="absolute inset-0 bg-black" />
      )}

      {/* Image overlay */}
      <div className="absolute inset-0 z-[1] bg-black/40" />

      {/* Hero content */}
      <div className="relative z-10 mx-auto flex min-h-[500px] max-w-7xl items-center px-6 py-16 sm:min-h-[650px] sm:px-8 md:min-h-[750px]">
        <div className="hidden lg:block lg:w-1/3" />

        <div className="w-full text-white lg:w-2/3 lg:pl-16">
          {document?.headline && (
            <p className="mb-4 text-sm font-light uppercase tracking-widest">
              {document.headline}
            </p>
          )}

          {document?.title && (
            <h1 className="mb-6 max-w-2xl text-4xl font-extrabold leading-tight md:text-6xl lg:text-7xl">
              {document.title}
            </h1>
          )}

          {document?.c_tagLine && (
            <p className="mb-8 max-w-xl text-lg font-light sm:text-xl md:text-2xl">
              {document.c_tagLine}
            </p>
          )}

          {primaryCTA?.label && ctaLink && (
            <a
              href={ctaLink}
              className="inline-flex rounded-lg bg-white px-8 py-3 font-semibold text-gray-900 shadow-lg transition-colors duration-300 hover:bg-gray-200"
            >
              {primaryCTA.label}
            </a>
          )}
        </div>
      </div>

      {/* Carousel controls */}
      {images.length > 1 && (
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-4">
          <button
            type="button"
            onClick={previousImage}
            aria-label="Previous image"
            className="rounded bg-white/80 px-4 py-2 text-sm font-semibold text-gray-900 transition hover:bg-white"
          >
            PREV
          </button>

          <span className="text-sm text-white">
            {currentIndex + 1} / {images.length}
          </span>

          <button
            type="button"
            onClick={nextImage}
            aria-label="Next image"
            className="rounded bg-white/80 px-4 py-2 text-sm font-semibold text-gray-900 transition hover:bg-white"
          >
            NEXT
          </button>
        </div>
      )}

      <span className="sr-only">Hero Section</span>
    </section>
  );
};


export const HeroSectionTwo: YextComponentConfig<HeroSectionTwoProps> = {
  label: msg("components.heroSection", "Hero Section"),
  fields: toPuckFields(heroFields),
  defaultProps: {
    styles: {
      backgroundColor: backgroundColors.background1.value,
    },
    analytics: {
      scope: "hero",
    },
  },
  render: (props) => <HeroSectionComponent {...props} />,
};


// const HeroSection = () => {
//   const templateData = useTemplateProps();
//   const profile = templateData.document;

//   const [currentIndex, setCurrentIndex] = useState(0);
//   const hasImages = profile.photoGallery && profile.photoGallery.length > 0 ? profile.photoGalleryphotoGallery : [];

//   //   if (!profile.photoGallery || profile.c_heroBackgroundImage.length === 0) {
//   //     return null; // safeguard if no images are provided
//   //   }

//   const prev = () => {
//     if (!hasImages) return;
//     setCurrentIndex((prevIndex) =>
//       prevIndex === 0 ? profile.c_heroBackgroundImage!.length - 1 : prevIndex - 1
//     );
//   };

//   const next = () => {
//     if (!hasImages) return;
//     setCurrentIndex((prevIndex) =>
//       prevIndex === profile.c_heroBackgroundImage!.length - 1 ? 0 : prevIndex + 1
//     );
//   };

//   return (
//     <section className="relative h-[500px] sm:h-[650px] md:h-[850px] overflow-hidden bg-black">
//       {profile.c_heroBackgroundImage?.length ? (
//         profile.c_heroBackgroundImage.map((photo: ComplexImage, index: number) => (
//           <div
//             key={index}
//             className={`absolute inset-0 bg-center bg-cover animate-fade-in-right ${index === currentIndex ? "opacity-100 z-0" : "opacity-0"
//               }`}
//           //   style={{
//           //     backgroundImage: `url(${photo.image?.url})`,
//           //     backgroundSize: "cover",
//           //     backgroundPosition: "center",
//           //   }}
//           >
//             <div className="absolute inset-0 z-0">
//               <Image image={photo.image}
//                 className="w-full h-full"
//                 style={{ objectFit: "cover", objectPosition: "bottom" }}
//                 loading="eager"
//               />
//             </div>
//             {/* Dark overlay for readability */}
//             <div className="absolute inset-0 bg-black bg-opacity-30 z-10" />

//             {/* Content */}
//             <div className="relative z-10 flex items-center h-full max-w-7xl mx-auto px-8 z-20">
//               {/* Left side empty for balance */}
//               <div className="hidden lg:block lg:w-1/3"></div>

//               {/* Right side content */}
//               <div className="w-full lg:w-2/3 text-white pl-32">
//                 {profile.headline && (
//                   <p className="text-sm font-light tracking-wide uppercase mb-4">
//                     {profile.headline}
//                   </p>
//                 )}
//                 {profile.title && (
//                   <h1 className="text-4xl md:text-8xl animate-fade-in-right font-extrabold leading-tight mb-6 max-w-xl">
//                     {profile.title}
//                   </h1>
//                 )}
//                 {profile.c_tagLine && (
//                   <p className="text-xl md:text-2xl font-light max-w-lg mb-8">
//                     {profile.c_tagLine}
//                   </p>
//                 )}
//                 {profile.c_primaryCTA && (
//                   <span className="btn-three-outer">
//                     <a
//                       href={profile.c_primaryCTA.link
//                         ? profile.c_primaryCTA.link
//                         : profile.slug
//                           ? `/${profile.slug}` : "#"}
//                       className="btn-style-three inline-block bg-white/90 text-white font-semibold py-3 px-8 rounded-lg shadow-lg transition duration-300"
//                     >
//                       <span className="txt">{profile.c_primaryCTA.label}</span>
//                     </a>
//                   </span>
//                 )}
//               </div>


//             </div>
//           </div>
//         ))
//       ) : (
//         // Fallback if no images
//         <div className="absolute inset-0 bg-primary" />
//       )


//       }

//       {/* Controls */}
//       {/* {photoGallery.length > 1 && (
//         <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4 z-20">
//           <button
//             onClick={prev}
//             className="bg-white/80 hover:bg-white text-gray-800 px-4 py-2 rounded shadow"
//           >
//             PREV
//           </button>
//           <button
//             onClick={next}
//             className="bg-white/80 hover:bg-white text-gray-800 px-4 py-2 rounded shadow"
//           >
//             NEXT
//           </button>
//         </div>
//       )} */}
//     </section>
//   );
// };

export default HeroSectionTwo;