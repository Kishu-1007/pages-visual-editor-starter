
import * as React from "react";

import {
  msg,
  EntityField,
  resolveComponentData,
  useDocument,
  YextComponentConfig,
  YextFields,
  toPuckFields,
  Image,
} from "@yext/visual-editor";

import type {
  YextEntityField,
  TranslatableString,
} from "@yext/visual-editor";

import type {
  ImageType,
  ComplexImageType,
} from "@yext/pages-components";

import type { TranslatableAssetImage } from "@yext/visual-editor";

import {
  PuckComponent,
  type DefaultComponentProps,
} from "@puckeditor/core";

import { useTranslation } from "react-i18next";

import { LeafIcon, TrophyIcon, TruckIcon, ArrowRightIcon } from "lucide-react";

type RestaurantImage =
  | ImageType
  | ComplexImageType
  | TranslatableAssetImage;

type RestaurantAboutSectionData = {
  eyebrow: YextEntityField<TranslatableString>;
  heading: YextEntityField<TranslatableString>;
  description: YextEntityField<TranslatableString>;

  experienceNumber: YextEntityField<TranslatableString>;
  experienceText: YextEntityField<TranslatableString>;

  mainImage: YextEntityField<RestaurantImage>;
  secondaryImage: YextEntityField<RestaurantImage>;

  firstFeatureTitle: YextEntityField<TranslatableString>;
  firstFeatureDescription: YextEntityField<TranslatableString>;

  secondFeatureTitle: YextEntityField<TranslatableString>;
  secondFeatureDescription: YextEntityField<TranslatableString>;

  thirdFeatureTitle: YextEntityField<TranslatableString>;
  thirdFeatureDescription: YextEntityField<TranslatableString>;

  ctaLabel: YextEntityField<TranslatableString>;
  ctaUrl: YextEntityField<TranslatableString>;
};

export interface RestaurantAboutSectionProps
  extends DefaultComponentProps {
  data: RestaurantAboutSectionData;
}

export const defaultRestaurantAboutData: RestaurantAboutSectionData = {
  eyebrow: {
    field: "",
    constantValue: { defaultValue: "Our Story" },
    constantValueEnabled: true,
  },

  heading: {
    field: "",
    constantValue: {
      defaultValue: "We Invite You to Visit Our Food Restaurant",
    },
    constantValueEnabled: true,
  },

  description: {
    field: "",
    constantValue: {
      defaultValue:
        "Founded in 2012, Sarab began as a small corner joint with a big dream - to serve food that brings people together. Today we're proud to serve thousands of happy customers every week with the same passion that started it all.",
    },
    constantValueEnabled: true,
  },

  experienceNumber: {
    field: "",
    constantValue: { defaultValue: "12+" },
    constantValueEnabled: true,
  },

  experienceText: {
    field: "",
    constantValue: { defaultValue: "Years of Excellence" },
    constantValueEnabled: true,
  },

  mainImage: {
    field: "",
    constantValue: {
      url: "https://preview.themewagon.com/sarab/img/about1.jpg",
      width: 900,
      height: 700,
      alternateText: "Sarab restaurant dining experience",
    },
    constantValueEnabled: true,
  },

  secondaryImage: {
    field: "",
    constantValue: {
      url: "https://preview.themewagon.com/sarab/img/about2.jpg",
      width: 600,
      height: 450,
      alternateText: "Sarab restaurant food and dining",
    },
    constantValueEnabled: true,
  },

  firstFeatureTitle: {
    field: "",
    constantValue: { defaultValue: "100% Fresh Ingredients" },
    constantValueEnabled: true,
  },

  firstFeatureDescription: {
    field: "",
    constantValue: {
      defaultValue:
        "We source locally and sustainably. Every ingredient is hand-picked daily for maximum freshness.",
    },
    constantValueEnabled: true,
  },

  secondFeatureTitle: {
    field: "",
    constantValue: { defaultValue: "Award-Winning Recipes" },
    constantValueEnabled: true,
  },

  secondFeatureDescription: {
    field: "",
    constantValue: {
      defaultValue:
        "Our signature recipes have won national culinary awards 5 years in a row.",
    },
    constantValueEnabled: true,
  },

  thirdFeatureTitle: {
    field: "",
    constantValue: { defaultValue: "Lightning-Fast Delivery" },
    constantValueEnabled: true,
  },

  thirdFeatureDescription: {
    field: "",
    constantValue: {
      defaultValue:
        "Order online and get hot, fresh food at your door in under 25 minutes, guaranteed.",
    },
    constantValueEnabled: true,
  },

  ctaLabel: {
    field: "",
    constantValue: { defaultValue: "View Full Menu" },
    constantValueEnabled: true,
  },

  ctaUrl: {
    field: "",
    constantValue: { defaultValue: "#" },
    constantValueEnabled: true,
  },
};

const aboutFields: YextFields<RestaurantAboutSectionProps> = {
  data: {
    type: "object",
    label: msg("fields.data", "Restaurant About Content"),

    objectFields: {
      eyebrow: {
        type: "entityField",
        label: msg("fields.eyebrow", "Eyebrow"),
        filter: { types: ["type.string"] },
      },

      heading: {
        type: "entityField",
        label: msg("fields.heading", "Heading"),
        filter: { types: ["type.string"] },
      },

      description: {
        type: "entityField",
        label: msg("fields.description", "Description"),
        filter: { types: ["type.string"] },
      },

      experienceNumber: {
        type: "entityField",
        label: msg("fields.experienceNumber", "Experience Number"),
        filter: { types: ["type.string"] },
      },

      experienceText: {
        type: "entityField",
        label: msg("fields.experienceText", "Experience Text"),
        filter: { types: ["type.string"] },
      },

      mainImage: {
        type: "entityField",
        label: msg("fields.mainImage", "Main Restaurant Image"),
        filter: { types: ["type.image"] },
      },

      secondaryImage: {
        type: "entityField",
        label: msg("fields.secondaryImage", "Supporting Image"),
        filter: { types: ["type.image"] },
      },

      firstFeatureTitle: {
        type: "entityField",
        label: msg("fields.firstFeatureTitle", "First Feature Title"),
        filter: { types: ["type.string"] },
      },

      firstFeatureDescription: {
        type: "entityField",
        label: msg(
          "fields.firstFeatureDescription",
          "First Feature Description"
        ),
        filter: { types: ["type.string"] },
      },

      secondFeatureTitle: {
        type: "entityField",
        label: msg("fields.secondFeatureTitle", "Second Feature Title"),
        filter: { types: ["type.string"] },
      },

      secondFeatureDescription: {
        type: "entityField",
        label: msg(
          "fields.secondFeatureDescription",
          "Second Feature Description"
        ),
        filter: { types: ["type.string"] },
      },

      thirdFeatureTitle: {
        type: "entityField",
        label: msg("fields.thirdFeatureTitle", "Third Feature Title"),
        filter: { types: ["type.string"] },
      },

      thirdFeatureDescription: {
        type: "entityField",
        label: msg(
          "fields.thirdFeatureDescription",
          "Third Feature Description"
        ),
        filter: { types: ["type.string"] },
      },

      ctaLabel: {
        type: "entityField",
        label: msg("fields.ctaLabel", "CTA Label"),
        filter: { types: ["type.string"] },
      },

      ctaUrl: {
        type: "entityField",
        label: msg("fields.ctaUrl", "CTA URL"),
        filter: { types: ["type.string"] },
      },
    },
  },
};

const RestaurantAboutSectionComponent: PuckComponent<
  RestaurantAboutSectionProps
> = ({ data, analytics }) => {
  const streamDocument = useDocument();
  const { i18n } = useTranslation();

  const aboutData: RestaurantAboutSectionData = {
    ...defaultRestaurantAboutData,
    ...(data ?? {}),
  };

  const resolveText = (
    field: YextEntityField<TranslatableString>
  ): string =>
    resolveComponentData(
      field,
      i18n.language,
      streamDocument,
      { output: "plainText" }
    );

  const mainImage = resolveComponentData(
    aboutData.mainImage,
    i18n.language,
    streamDocument
  );

  const secondaryImage = resolveComponentData(
    aboutData.secondaryImage,
    i18n.language,
    streamDocument
  );

  const ctaUrl = resolveText(aboutData.ctaUrl);

  return (
    <section
      className="overflow-hidden bg-white py-16 md:py-24"
      data-ya-scope={analytics?.scope}
    >
      <div className="mx-auto max-w-screen-xl px-6 md:px-12">

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Restaurant image composition */}
          <div className="relative mx-auto w-full max-w-xl pb-12 pr-10 sm:pb-16 sm:pr-16">

            {/* Main image */}
            <div className="overflow-hidden rounded-2xl">
              <EntityField
                displayName="Main Restaurant Image"
                fieldId={aboutData.mainImage.field}
                constantValueEnabled={aboutData.mainImage.constantValueEnabled}
              >
                {mainImage ? (
                  <Image
                    image={mainImage}
                    aspectRatio={1.05}
                    className="w-full"
                    imageFillType="fill"
                  />
                ) : null}
              </EntityField>
            </div>

            {/* Supporting image */}
            <div className="absolute bottom-0 right-0 w-[48%] overflow-hidden rounded-2xl border-4 border-white shadow-xl">
              <EntityField
                displayName="Supporting Restaurant Image"
                fieldId={aboutData.secondaryImage.field}
                constantValueEnabled={aboutData.secondaryImage.constantValueEnabled}
              >
                {secondaryImage ? (
                  <Image
                    image={secondaryImage}
                    aspectRatio={1.2}
                    className="w-full"
                    imageFillType="fill"
                  />
                ) : null}
              </EntityField>
            </div>

            {/* Experience badge */}
            <div className="absolute left-0 top-6 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#bd7541] text-center text-white shadow-lg sm:h-32 sm:w-32">
              <span className="text-3xl font-bold leading-none sm:text-4xl">
                <EntityField
                  displayName="Experience Number"
                  fieldId={aboutData.experienceNumber.field}
                  constantValueEnabled={aboutData.experienceNumber.constantValueEnabled}
                >
                  {resolveText(aboutData.experienceNumber)}
                </EntityField>
              </span>

              <span className="mt-2 max-w-[90px] text-xs font-semibold leading-tight sm:text-sm">
                <EntityField
                  displayName="Experience Text"
                  fieldId={aboutData.experienceText.field}
                  constantValueEnabled={aboutData.experienceText.constantValueEnabled}
                >
                  {resolveText(aboutData.experienceText)}
                </EntityField>
              </span>
            </div>
          </div>

          {/* Restaurant story and features */}
          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#bd7541]">
              <EntityField
                displayName="Eyebrow"
                fieldId={aboutData.eyebrow.field}
                constantValueEnabled={aboutData.eyebrow.constantValueEnabled}
              >
                {resolveText(aboutData.eyebrow)}
              </EntityField>
            </p>

            <h2 className="mb-6 text-3xl font-bold leading-tight text-[#25211e] sm:text-4xl lg:text-5xl">
              <EntityField
                displayName="Heading"
                fieldId={aboutData.heading.field}
                constantValueEnabled={aboutData.heading.constantValueEnabled}
              >
                {resolveText(aboutData.heading)}
              </EntityField>
            </h2>

            <p className="mb-8 text-base leading-8 text-[#77716b]">
              <EntityField
                displayName="Restaurant Description"
                fieldId={aboutData.description.field}
                constantValueEnabled={aboutData.description.constantValueEnabled}
              >
                {resolveText(aboutData.description)}
              </EntityField>
            </p>

            {/* Feature 1 */}
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fff3e9]">
                <LeafIcon
                  className="h-6 w-6 text-[#bd7541]"
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3 className="mb-2 text-lg font-bold text-[#25211e]">
                  <EntityField
                    displayName="Fresh Ingredients Title"
                    fieldId={aboutData.firstFeatureTitle.field}
                    constantValueEnabled={aboutData.firstFeatureTitle.constantValueEnabled}
                  >
                    {resolveText(aboutData.firstFeatureTitle)}
                  </EntityField>
                </h3>

                <p className="leading-7 text-[#77716b]">
                  <EntityField
                    displayName="Fresh Ingredients Description"
                    fieldId={aboutData.firstFeatureDescription.field}
                    constantValueEnabled={aboutData.firstFeatureDescription.constantValueEnabled}
                  >
                    {resolveText(aboutData.firstFeatureDescription)}
                  </EntityField>
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="mb-6 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fff3e9]">
                <TrophyIcon
                  className="h-6 w-6 text-[#bd7541]"
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3 className="mb-2 text-lg font-bold text-[#25211e]">
                  <EntityField
                    displayName="Award-Winning Recipes Title"
                    fieldId={aboutData.secondFeatureTitle.field}
                    constantValueEnabled={aboutData.secondFeatureTitle.constantValueEnabled}
                  >
                    {resolveText(aboutData.secondFeatureTitle)}
                  </EntityField>
                </h3>

                <p className="leading-7 text-[#77716b]">
                  <EntityField
                    displayName="Award-Winning Recipes Description"
                    fieldId={aboutData.secondFeatureDescription.field}
                    constantValueEnabled={aboutData.secondFeatureDescription.constantValueEnabled}
                  >
                    {resolveText(aboutData.secondFeatureDescription)}
                  </EntityField>
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="mb-8 flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#fff3e9]">
                <TruckIcon
                  className="h-6 w-6 text-[#bd7541]"
                  aria-hidden="true"
                />
              </div>

              <div>
                <h3 className="mb-2 text-lg font-bold text-[#25211e]">
                  <EntityField
                    displayName="Fast Delivery Title"
                    fieldId={aboutData.thirdFeatureTitle.field}
                    constantValueEnabled={aboutData.thirdFeatureTitle.constantValueEnabled}
                  >
                    {resolveText(aboutData.thirdFeatureTitle)}
                  </EntityField>
                </h3>

                <p className="leading-7 text-[#77716b]">
                  <EntityField
                    displayName="Fast Delivery Description"
                    fieldId={aboutData.thirdFeatureDescription.field}
                    constantValueEnabled={aboutData.thirdFeatureDescription.constantValueEnabled}
                  >
                    {resolveText(aboutData.thirdFeatureDescription)}
                  </EntityField>
                </p>
              </div>
            </div>

            {/* Menu CTA */}
            <EntityField
              displayName="Menu CTA URL"
              fieldId={aboutData.ctaUrl.field}
              constantValueEnabled={aboutData.ctaUrl.constantValueEnabled}
            >
              <a
                href={ctaUrl}
                className="inline-flex items-center gap-3 rounded-full bg-[#bd7541] px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-[#a96132]"
              >
                <EntityField
                  displayName="Menu CTA Label"
                  fieldId={aboutData.ctaLabel.field}
                  constantValueEnabled={aboutData.ctaLabel.constantValueEnabled}
                >
                  {resolveText(aboutData.ctaLabel)}
                </EntityField>

                <ArrowRightIcon
                  className="h-4 w-4"
                  aria-hidden="true"
                />
              </a>
            </EntityField>
          </div>
        </div>
      </div>
    </section>
  );
};

export const RestaurantAboutSection: YextComponentConfig<
  RestaurantAboutSectionProps
> = {
  label: msg(
    "components.restaurantAboutSection",
    "Restaurant About Section"
  ),

  fields: toPuckFields(aboutFields),

  defaultProps: {
    data: defaultRestaurantAboutData,
    analytics: {
      scope: "restaurantAboutSection",
    },
  },

  render: (props) => (
    <RestaurantAboutSectionComponent {...props} />
  ),
};

export default RestaurantAboutSection;
