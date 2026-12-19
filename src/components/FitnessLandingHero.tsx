
import * as React from "react";
import { useState } from "react";

import {
  msg,
  EntityField,
  resolveComponentData,
  VisibilityWrapper,
  toPuckFields,
  useDocument,
} from "@yext/visual-editor";

import type {
  YextComponentConfig,
  YextFields,
  YextEntityField,
  TranslatableString,
} from "@yext/visual-editor";

import { Image } from "@yext/pages-components";

import {
  PuckComponent,
  type DefaultComponentProps,
} from "@puckeditor/core";

import { useTranslation } from "react-i18next";

import FitnessLandingPage, {
  ComplexImage,
} from "../types/autogen";

type HeroHeight = "standard" | "large" | "extraLarge";
type OverlayOpacity = "20" | "30" | "40" | "50";
type ImagePosition = "center" | "bottom";

type FitnessLandingHeroData = {
  headline: YextEntityField<TranslatableString>;
  title: YextEntityField<TranslatableString>;
  tagLine: YextEntityField<TranslatableString>;
};

export interface FitnessLandingHeroProps
  extends DefaultComponentProps {
  data: FitnessLandingHeroData;

  styles: {
    height: HeroHeight;
    overlayOpacity: OverlayOpacity;
    imagePosition: ImagePosition;
    showCarouselControls: boolean;
  };

  liveVisibility: boolean;
}

export const defaultHeroData: FitnessLandingHeroData = {
  headline: {
    field: "",
    constantValue: {
      defaultValue: "YOUR FITNESS JOURNEY",
    },
    constantValueEnabled: true,
  },

  title: {
    field: "",
    constantValue: {
      defaultValue: "Build Strength. Transform Your Life.",
    },
    constantValueEnabled: true,
  },

  tagLine: {
    field: "",
    constantValue: {
      defaultValue:
        "Achieve your goals with expert guidance and a fitness programme built around you.",
    },
    constantValueEnabled: true,
  },
};

const heroFields: YextFields<FitnessLandingHeroProps> = {
  data: {
    type: "object",
    label: msg("fields.data", "Hero Content"),
    objectFields: {
      headline: {
        type: "entityField",
        label: msg("fields.headline", "Headline"),
        filter: {
          types: ["type.string"],
        },
      },

      title: {
        type: "entityField",
        label: msg("fields.title", "Title"),
        filter: {
          types: ["type.string"],
        },
      },

      tagLine: {
        type: "entityField",
        label: msg("fields.tagLine", "Tagline"),
        filter: {
          types: ["type.string"],
        },
      },
    },
  },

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
    },
  },

  liveVisibility: {
    type: "radio",
    label: msg("fields.visibleOnLivePage", "Visible on Live Page"),
    options: [
      {
        label: msg("fields.options.show", "Show"),
        value: true,
      },
      {
        label: msg("fields.options.hide", "Hide"),
        value: false,
      },
    ],
  },
};

const heightClasses: Record<HeroHeight, string> = {
  standard: "h-[500px] sm:h-[600px] md:h-[700px]",
  large: "h-[500px] sm:h-[650px] md:h-[850px]",
  extraLarge: "h-[600px] sm:h-[750px] md:h-[950px]",
};

const FitnessLandingHeroComponent: PuckComponent<
  FitnessLandingHeroProps
> = (props) => {
  const {
    data,
    styles,
    liveVisibility,
    analytics,
    puck,
  } = props;

  const profile = useDocument<FitnessLandingPage>();
  const { i18n } = useTranslation();

  const [currentIndex, setCurrentIndex] = useState(0);

  const heroData: FitnessLandingHeroData = {
    ...defaultHeroData,
    ...(data ?? {}),
  };

  const resolveText = (
    field: YextEntityField<TranslatableString>
  ): string =>
    resolveComponentData(
      field,
      i18n.language,
      profile,
      { output: "plainText" }
    );

  // Preserve the existing Knowledge Graph image-list source.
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

  // Preserve the existing CTA and slug fallback behaviour.
  const ctaUrl =
    profile.c_primaryCTA?.link ||
    (profile.slug ? `/${profile.slug}` : undefined);

  return (
    <VisibilityWrapper
      liveVisibility={liveVisibility}
      isEditing={puck.isEditing ?? false}
      iconSize="md"
    >
      <section
        className={`relative overflow-hidden bg-black ${
          heightClasses[styles.height]
        }`}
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

        <div
          className="absolute inset-0 z-10 bg-black"
          style={{
            opacity: Number(styles.overlayOpacity) / 100,
          }}
        />

        <div className="relative z-20 mx-auto flex h-full max-w-7xl items-center px-8">
          <div className="hidden w-1/3 lg:block" />

          <div className="w-full text-white lg:w-2/3 lg:pl-32">
            <p className="mb-4 text-sm font-light uppercase tracking-wide">
              <EntityField
                displayName="Headline"
                fieldId={heroData.headline.field}
                constantValueEnabled={
                  heroData.headline.constantValueEnabled
                }
              >
                {resolveText(heroData.headline)}
              </EntityField>
            </p>

            <h1 className="mb-6 max-w-xl text-4xl font-extrabold leading-tight md:text-8xl">
              <EntityField
                displayName="Title"
                fieldId={heroData.title.field}
                constantValueEnabled={
                  heroData.title.constantValueEnabled
                }
              >
                {resolveText(heroData.title)}
              </EntityField>
            </h1>

            <p className="mb-8 max-w-lg text-xl font-light md:text-2xl">
              <EntityField
                displayName="Tagline"
                fieldId={heroData.tagLine.field}
                constantValueEnabled={
                  heroData.tagLine.constantValueEnabled
                }
              >
                {resolveText(heroData.tagLine)}
              </EntityField>
            </p>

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
    </VisibilityWrapper>
  );
};

export const FitnessLandingHero: YextComponentConfig<
  FitnessLandingHeroProps
> = {
  label: msg(
    "components.fitnessLandingHero",
    "Fitness Landing Hero"
  ),

  fields: toPuckFields(heroFields),

  defaultProps: {
    data: defaultHeroData,

    styles: {
      height: "large",
      overlayOpacity: "30",
      imagePosition: "bottom",
      showCarouselControls: false,
    },

    liveVisibility: true,

    analytics: {
      scope: "fitnessLandingHero",
    },
  },

  render: (props) => (
    <FitnessLandingHeroComponent {...props} />
  ),
};

export default FitnessLandingHero;
