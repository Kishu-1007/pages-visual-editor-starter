
import * as React from "react";

import {
  msg,
  EntityField,
  resolveComponentData,
  useDocument,
  YextComponentConfig,
  YextFields,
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

import {
  UserGroupIcon,
  FunnelIcon,
} from "@heroicons/react/24/outline";

type FitnessAboutSectionData = {
  eyebrow: YextEntityField<TranslatableString>;
  heading: YextEntityField<TranslatableString>;
  highlightedText: YextEntityField<TranslatableString>;
  description: YextEntityField<TranslatableString>;

  firstFeatureTitle: YextEntityField<TranslatableString>;
  firstFeatureDescription: YextEntityField<TranslatableString>;

  secondFeatureTitle: YextEntityField<TranslatableString>;
  secondFeatureDescription: YextEntityField<TranslatableString>;

  image: YextEntityField<
    ImageType | ComplexImageType | TranslatableAssetImage
  >;

  imageAlt: YextEntityField<TranslatableString>;
};

export interface FitnessAboutSectionProps
  extends DefaultComponentProps {
  data: FitnessAboutSectionData;
}

const defaultAboutData: FitnessAboutSectionData = {
  eyebrow: {
    field: "",
    constantValue: { defaultValue: "Fitness All About" },
    constantValueEnabled: true,
  },

  heading: {
    field: "",
    constantValue: { defaultValue: "What is Functional" },
    constantValueEnabled: true,
  },

  highlightedText: {
    field: "",
    constantValue: {
      defaultValue:
        "Kick your feet up! With a gym designed around you,\nwe think you’ll love it here.",
    },
    constantValueEnabled: true,
  },

  description: {
    field: "",
    constantValue: {
      defaultValue:
        "Our state of the art gyms provide you with a great place to work out in, whether you are there to burn off some calories or are training for something more specific. Why not visit your nearest Gym Center and take a look? We’re here to help you!",
    },
    constantValueEnabled: true,
  },

  firstFeatureTitle: {
    field: "",
    constantValue: {
      defaultValue: "Free Fitness Training",
    },
    constantValueEnabled: true,
  },

  firstFeatureDescription: {
    field: "",
    constantValue: {
      defaultValue:
        "Train with the best experts in bodybuilding field.",
    },
    constantValueEnabled: true,
  },

  secondFeatureTitle: {
    field: "",
    constantValue: {
      defaultValue: "Cardio and Strength",
    },
    constantValueEnabled: true,
  },

  secondFeatureDescription: {
    field: "",
    constantValue: {
      defaultValue:
        "Our personal trainers will help you find a perfect workout.",
    },
    constantValueEnabled: true,
  },

  image: {
    field: "",
    constantValue: {
      url: "https://expert-themes.com/html/gym/images/resource/about-1.png",
      height: 640,
      width: 640,
    },
    constantValueEnabled: true,
  },

  imageAlt: {
    field: "",
    constantValue: { defaultValue: "About Gym" },
    constantValueEnabled: true,
  },
};

const aboutFields: YextFields<FitnessAboutSectionProps> = {
  data: {
    type: "object",
    label: msg("fields.data", "About Content"),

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

      highlightedText: {
        type: "entityField",
        label: msg("fields.highlightedText", "Highlighted Text"),
        filter: { types: ["type.string"] },
      },

      description: {
        type: "entityField",
        label: msg("fields.description", "Description"),
        filter: { types: ["type.string"] },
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

      image: {
        type: "entityField",
        label: msg("fields.image", "Image"),
        filter: { types: ["type.image"] },
      },

      imageAlt: {
        type: "entityField",
        label: msg("fields.imageAlt", "Image Alt Text"),
        filter: { types: ["type.string"] },
      },
    },
  },
};

type ResolvedImage =
  | ImageType
  | ComplexImageType
  | TranslatableAssetImage
  | undefined;

const getImageUrl = (
  image: ResolvedImage,
  locale: string
): string | undefined => {
  if (!image) return undefined;

  if ("image" in image) {
    return image.image?.url;
  }

  if ("url" in image) {
    return image.url;
  }

  return undefined;
};

const FitnessAboutSectionComponent: PuckComponent<
  FitnessAboutSectionProps
> = ({ data, analytics }) => {
  const streamDocument = useDocument();
  const { i18n } = useTranslation();

  const aboutData: FitnessAboutSectionData = {
    ...defaultAboutData,
    ...(data ?? {}),
  };

  const resolveText = (
    field: YextEntityField<TranslatableString>
  ): string => {
    return resolveComponentData(
      field,
      i18n.language,
      streamDocument,
      { output: "plainText" }
    );
  };

  const resolvedImage = resolveComponentData(
    aboutData.image,
    i18n.language,
    streamDocument
  );

  const imageUrl = getImageUrl(
    resolvedImage,
    i18n.language
  );

  const imageAlt = resolveText(aboutData.imageAlt);

  return (
    <main
      className="bg-white"
      data-ya-scope={analytics?.scope}
    >
      <section className="py-16">
        <div className="mx-auto max-w-screen-xl px-8 md:px-12">
          <div className="flex flex-col items-start gap-10 lg:flex-row">

            <div className="w-full lg:w-1/2">
              <div className="mb-4">
                <div className="mb-2 text-lg font-semibold uppercase tracking-widest text-[#ff0000]">
                  <EntityField
                    displayName="Eyebrow"
                    fieldId={aboutData.eyebrow.field}
                    constantValueEnabled={
                      aboutData.eyebrow.constantValueEnabled
                    }
                  >
                    {resolveText(aboutData.eyebrow)}
                  </EntityField>
                </div>

                <h2 className="text-4xl font-bold uppercase leading-tight tracking-widest text-gray-900 sm:text-4xl md:text-5xl">
                  <EntityField
                    displayName="Heading"
                    fieldId={aboutData.heading.field}
                    constantValueEnabled={
                      aboutData.heading.constantValueEnabled
                    }
                  >
                    {resolveText(aboutData.heading)}
                  </EntityField>
                </h2>
              </div>

              <p className="mb-4 whitespace-pre-line text-lg leading-relaxed text-[#ff0000]">
                <EntityField
                  displayName="Highlighted Text"
                  fieldId={aboutData.highlightedText.field}
                  constantValueEnabled={
                    aboutData.highlightedText.constantValueEnabled
                  }
                >
                  {resolveText(aboutData.highlightedText)}
                </EntityField>
              </p>

              <p className="mb-6 leading-relaxed text-gray-700">
                <EntityField
                  displayName="Description"
                  fieldId={aboutData.description.field}
                  constantValueEnabled={
                    aboutData.description.constantValueEnabled
                  }
                >
                  {resolveText(aboutData.description)}
                </EntityField>
              </p>

              <div className="mb-10 flex items-start gap-4">
                <UserGroupIcon
                  className="h-8 w-8 shrink-0 text-[#ff0000]"
                  aria-hidden="true"
                />

                <div>
                  <strong className="mb-1 block text-lg font-semibold text-gray-900">
                    <EntityField
                      displayName="First Feature Title"
                      fieldId={aboutData.firstFeatureTitle.field}
                      constantValueEnabled={
                        aboutData.firstFeatureTitle.constantValueEnabled
                      }
                    >
                      {resolveText(aboutData.firstFeatureTitle)}
                    </EntityField>
                  </strong>

                  <p className="leading-relaxed text-gray-600">
                    <EntityField
                      displayName="First Feature Description"
                      fieldId={aboutData.firstFeatureDescription.field}
                      constantValueEnabled={
                        aboutData.firstFeatureDescription.constantValueEnabled
                      }
                    >
                      {resolveText(aboutData.firstFeatureDescription)}
                    </EntityField>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <FunnelIcon
                  className="h-8 w-8 shrink-0 text-[#ff0000]"
                  aria-hidden="true"
                />

                <div>
                  <strong className="mb-1 block text-lg font-semibold text-gray-900">
                    <EntityField
                      displayName="Second Feature Title"
                      fieldId={aboutData.secondFeatureTitle.field}
                      constantValueEnabled={
                        aboutData.secondFeatureTitle.constantValueEnabled
                      }
                    >
                      {resolveText(aboutData.secondFeatureTitle)}
                    </EntityField>
                  </strong>

                  <p className="leading-relaxed text-gray-600">
                    <EntityField
                      displayName="Second Feature Description"
                      fieldId={aboutData.secondFeatureDescription.field}
                      constantValueEnabled={
                        aboutData.secondFeatureDescription.constantValueEnabled
                      }
                    >
                      {resolveText(aboutData.secondFeatureDescription)}
                    </EntityField>
                  </p>
                </div>
              </div>
            </div>

            <div className="relative w-full animate-fade-in-right transition-opacity duration-700 animate-pulse lg:w-1/2">
              <div className="mb-6">
                {imageUrl && (
                  <EntityField
                    displayName="About Image"
                    fieldId={aboutData.image.field}
                    constantValueEnabled={
                      aboutData.image.constantValueEnabled
                    }
                  >
                    <img
                      src={imageUrl}
                      alt={imageAlt}
                      className="h-auto w-full rounded-lg shadow-lg"
                    />
                  </EntityField>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export const FitnessAboutSection: YextComponentConfig<
  FitnessAboutSectionProps
> = {
  label: msg(
    "components.fitnessAboutSection",
    "Fitness About Section"
  ),

  fields: aboutFields,

  defaultProps: {
    data: defaultAboutData,

    analytics: {
      scope: "fitnessAboutSection",
    },
  },

  render: (props) => (
    <FitnessAboutSectionComponent {...props} />
  ),
};

export default FitnessAboutSection;
