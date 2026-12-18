
import * as React from "react";
import { useState } from "react";

import {
  msg,
  YextComponentConfig,
  YextFields,
  toPuckFields,
  useDocument,
  YextEntityField
} from "@yext/visual-editor";

import { Image } from "@yext/pages-components";
import {
  PuckComponent,
  type DefaultComponentProps,
} from "@puckeditor/core";



import FitnessLandingPage, {
  ComplexImage,
} from "../types/autogen";

type HeroHeight = "standard" | "large" | "extraLarge";
type OverlayOpacity = "20" | "30" | "40" | "50";
type ImagePosition = "center" | "bottom";

export interface FitnessLandingHeroProps extends DefaultComponentProps {
  styles: {
    height: HeroHeight;
    overlayOpacity: OverlayOpacity;
    imagePosition: ImagePosition;
    showCarouselControls: boolean;
    liveVisibility: boolean;
  };
}

const heroFields: YextFields<FitnessLandingHeroProps> = {
  styles: {
    type: "object",
    label: msg("fields.styles", "Styles"),
    objectFields: {
      height: {
        type: "radio",
        label: msg("fields.heroHeight", "Hero Height"),
        options: [
          { label: "Standard", value: "standard" },
          { label: "Large", value: "large" },
          { label: "Extra Large", value: "extraLarge" },
        ],
      },
      overlayOpacity: {
        type: "radio",
        label: msg("fields.overlayOpacity", "Image Overlay"),
        options: [
          { label: "20%", value: "20" },
          { label: "30%", value: "30" },
          { label: "40%", value: "40" },
          { label: "50%", value: "50" },
        ],
      },
      imagePosition: {
        type: "radio",
        label: msg("fields.imagePosition", "Image Position"),
        options: [
          { label: "Center", value: "center" },
          { label: "Bottom", value: "bottom" },
        ],
      },
      showCarouselControls: {
        type: "radio",
        label: msg("fields.carouselControls", "Show Carousel Controls"),
        options: [
          { label: "Show", value: true },
          { label: "Hide", value: false },
        ],
      },
      liveVisibility: {
        type: "radio",
    label: msg("fields.visibleOnLivePage", "Visible on Live Page"),
    options: [
      { label: msg("fields.options.show", "Show"), value: true },
      { label: msg("fields.options.hide", "Hide"), value: false },
    ],
  },
    },
  },
};

const heightClasses: Record<HeroHeight, string> = {
  standard: "h-[500px] sm:h-[600px] md:h-[700px]",
  large: "h-[500px] sm:h-[650px] md:h-[850px]",
  extraLarge: "h-[600px] sm:h-[750px] md:h-[950px]",
};

const FitnessLandingHeroComponent: PuckComponent<
  FitnessLandingHeroProps
> = ({ styles, analytics }) => {
  // Read the current entity through the Yext Visual Editor provider.
  const profile = useDocument<FitnessLandingPage>();

  const [currentIndex, setCurrentIndex] = useState(0);

  const images: ComplexImage[] =
    profile.c_heroBackgroundImage ?? [];

  const hasImages = images.length > 0;
  const hasMultipleImages = images.length > 1;

  const previous = () => {
    setCurrentIndex((index) =>
      index === 0 ? images.length - 1 : index - 1
    );
  };

  const next = () => {
    setCurrentIndex((index) =>
      index === images.length - 1 ? 0 : index + 1
    );
  };

  const ctaUrl =
    profile.c_primaryCTA?.link ||
    (profile.slug ? `/${profile.slug}` : undefined);

  return (
    <section
      className={`relative overflow-hidden bg-black ${heightClasses[styles.height]}`}
      data-ya-scope={analytics?.scope}
    >
      {hasImages ? (
        images.map((photo, index) => (
          <div
            key={`${photo.image.url}-${index}`}
            className={`absolute inset-0 transition-opacity duration-700 ${
              index === currentIndex
                ? "z-0 opacity-100"
                : "pointer-events-none z-0 opacity-0"
            }`}
            aria-hidden={index !== currentIndex}
          >
            <div className="absolute inset-0">
              <Image
                image={photo.image}
                className="h-full w-full"
                style={{
                  objectFit: "cover",
                  objectPosition: styles.imagePosition,
                }}
                loading={index === 0 ? "eager" : "lazy"}
              />
            </div>
          </div>
        ))
      ) : (
        <div className="absolute inset-0 bg-black" />
      )}

      {/* Image overlay */}
      <div
        className="absolute inset-0 z-10 bg-black"
        style={{
          opacity: Number(styles.overlayOpacity) / 100,
        }}
      />

      {/* Hero content */}
      <div className="relative z-20 mx-auto flex h-full max-w-7xl items-center px-8">
        <div className="hidden w-1/3 lg:block" />

        <div className="w-full text-white lg:w-2/3 lg:pl-32">
          {profile.headline && (
            <p className="mb-4 text-sm font-light uppercase tracking-wide">
              {profile.headline}
            </p>
          )}

          {profile.title && (
            <h1 className="mb-6 max-w-xl text-4xl font-extrabold leading-tight md:text-8xl">
              {profile.title}
            </h1>
          )}

          {profile.c_tagLine && (
            <p className="mb-8 max-w-lg text-xl font-light md:text-2xl">
              {profile.c_tagLine}
            </p>
          )}

          {profile.c_primaryCTA?.label && ctaUrl && (
            <span className="btn-three-outer">
              <a
                href={ctaUrl}
                className="btn-style-three inline-block rounded-lg bg-white/90 px-8 py-3 font-semibold text-white shadow-lg transition duration-300"
              >
                <span className="txt">
                  {profile.c_primaryCTA.label}
                </span>
              </a>
            </span>
          )}
        </div>
      </div>

      {/* Image carousel controls */}
      {styles.showCarouselControls && hasMultipleImages && (
        <div className="absolute bottom-6 left-1/2 z-30 flex -translate-x-1/2 gap-4">
          <button
            type="button"
            onClick={previous}
            aria-label="Previous hero image"
            className="rounded bg-white/80 px-4 py-2 text-gray-900 hover:bg-white"
          >
            PREV
          </button>

          <button
            type="button"
            onClick={next}
            aria-label="Next hero image"
            className="rounded bg-white/80 px-4 py-2 text-gray-900 hover:bg-white"
          >
            NEXT
          </button>
        </div>
      )}
    </section>
  );
};

export const FitnessLandingHero: YextComponentConfig<
  FitnessLandingHeroProps
> = {
  label: msg("components.fitnessLandingHero", "Fitness Landing Hero"),

  fields: toPuckFields(heroFields),

  defaultProps: {
    styles: {
      height: "large",
      overlayOpacity: "30",
      imagePosition: "bottom",
      showCarouselControls: false,
      liveVisibility: true,

    },
    analytics: {
      scope: "fitnessLandingHero",
    },
  },

  render: (props) => (
    <FitnessLandingHeroComponent {...props} />
  ),
};

export default FitnessLandingHero;
