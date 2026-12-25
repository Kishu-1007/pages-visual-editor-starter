import * as React from "react";
import "../index.css";
import "@yext/visual-editor/style.css";
import { ErrorInfo, useEffect, useState } from "react";

import type {
  Template,
  TemplateConfig,
  TemplateProps,
  TemplateRenderProps,
  TransformProps,
  GetHeadConfig,
  HeadConfig,
  GetPath,
} from "@yext/pages";

import {
  applyTheme,
  VisualEditorProvider,
  Editor,
  resolveUrlTemplate,
  getPageMetadata,
  applyAnalytics,
  applyHeaderScript,
  applyCertifiedFacts,
  migrate,
  migrationRegistry,
  defaultThemeConfig,
  injectTranslations,
  getSchema,

  backgroundColors

} from "@yext/visual-editor";
import FitnessLandingPage from "../types/autogen";
import { Render, resolveAllData } from "@puckeditor/core";
import { FitnessPageConfig } from "../ve.config";
import { SchemaWrapper } from "@yext/pages-components";
import { defaultHeroData } from "../components/FitnessLandingHero";
import { FitnessTestimonialsSection, testimonialSource } from "../components/FitnessTestimonialsSection";
import { FitnessContactMapSection } from "../components/FitnessContactMapSection";
import { defaultContactFormData } from "../components/FitnessContactFormSection";

export const config: TemplateConfig = {
  name: "FitnessProgramPage",
  stream: {
    $id: "FitnessLandingPageStream",
    filter: {
      entityTypes: ["ce_fitnessPage"],
    },
    fields: [
      "id",
      "name",
      "headline",
      "title",
      "c_tagLine",
      "c_primaryCTA",
      "slug",
      "c_heroBackgroundImage",
      "c_serviceTitle",
      "c_serviceHeadline",
      "c_fitnessServicesInformation",
      "frequentlyAskedQuestions",
    ],
    localization: {
      locales: ["en_GB", "en"],
    },
    includeCertifiedFacts: true,
    // transform: {
    //   replaceOptionValuesWithDisplayNames: ["paymentOptions"],
    // },
  },
  additionalProperties: {
    isVETemplate: true,
  },
};

export const getPath: GetPath<TemplateRenderProps> = ({
  document, relativePrefixToRoot,
}) => {
  return resolveUrlTemplate(document, relativePrefixToRoot);
};

export const getHeadConfig: GetHeadConfig<TemplateRenderProps> = (data: TemplateRenderProps): HeadConfig => {
  const { document, relativePrefixToRoot } = data;
  const schema = getSchema(data);

  return {
    title: document.title || "Fitness Program",
    charset: "UTF-8",
    viewport: "width=device-width, initial-scale=1",

    other: [
      applyHeaderScript(document), // applies the Header script from Site Configuration
      applyTheme(document, relativePrefixToRoot, defaultThemeConfig), // applies the theme styles (include default component styling)
      SchemaWrapper(schema), // applies the JSON-LD schema to the page
      applyCertifiedFacts(document),
      // disableHmrForStackBlitz,

    ].join("\n"),
  };
};


export const transformProps: TransformProps<TemplateProps> = async (data) => {
  const { document } = data;

  if (document.__?.layout) {
    const migratedData = migrate(
      JSON.parse(document.__.layout),
      migrationRegistry,
      FitnessPageConfig,
      document
    );
    const resolvedPuckData = await resolveAllData(migratedData, FitnessPageConfig, {
      streamDocument: document,
    });

    document.__.layout = JSON.stringify(resolvedPuckData);

  }
  const translations = await injectTranslations(document);

  return { ...data, document, translations };
};



const FitnessProgramPage: Template<TemplateRenderProps> = (props) => {
  const { __meta, document } = props;
  const veDocument = document.__?.layout;

  // console.log("veDocument:", veDocument);

  let data: any = {
    "root": {
      "props": {

      },
    },

    content: [
      {
        "type": "HeroSectionEditor",
        "props": {
          id: "HeroSectionEditor-1",
          styles: {
            backgroundColor: backgroundColors.background1.value,
          },
          analytics: {
            scope: "hero",
          },
        },
      },
      // {
      //   type: "FitnessLandingHero",
      //   props: {
      //     id: "FitnessLandingHero-1",
      //     styles: {
      //       height: "large",
      //       overlayOpacity: "30",
      //       imagePosition: "bottom",
      //       showCarouselControls: false,
      //     },
      //     analytics: {
      //       scope: "fitnessLandingHero",
      //     },
      //   },
      // },

      {
        type: "FitnessAboutSection",
        props: {
          id: "FitnessAboutSection-1",

          data: {
            eyebrow: {
              field: "",
              constantValue: {
                defaultValue: "Fitness All About",
              },
              constantValueEnabled: true,
            },

            heading: {
              field: "",
              constantValue: {
                defaultValue: "What is Functional",
              },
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
              constantValue: {
                defaultValue: "About Gym",
              },
              constantValueEnabled: true,
            },
          },

          analytics: {
            scope: "fitnessAboutSection",
          },
        },
      },

      {
        type: "FitnessServicesSection",
        props: {
          id: "FitnessServicesSection-1",

          sideText: "GYM",

          data: {
            progressionTitle: {
              field: "",
              constantValue: {
                defaultValue: "Progression",
              },
              constantValueEnabled: true,
            },

            progressionDescription: {
              field: "",
              constantValue: {
                defaultValue:
                  "The point of using Lorem Ipsum is that it has pi motive re-or-less for normal distribution.",
              },
              constantValueEnabled: true,
            },

            workoutTitle: {
              field: "",
              constantValue: {
                defaultValue: "Workout",
              },
              constantValueEnabled: true,
            },

            workoutDescription: {
              field: "",
              constantValue: {
                defaultValue:
                  "The point of using Lorem Ipsum is that it has pi motive re-or-less for normal distribution.",
              },
              constantValueEnabled: true,
            },

            nutritionTitle: {
              field: "",
              constantValue: {
                defaultValue: "Nutrition",
              },
              constantValueEnabled: true,
            },

            nutritionDescription: {
              field: "",
              constantValue: {
                defaultValue:
                  "The point of using Lorem Ipsum is that it has pi motive re-or-less for normal distribution.",
              },
              constantValueEnabled: true,
            },
          },

          analytics: {
            scope: "fitnessServices",
          },
        },
      },

      {
        type: "FitnessLandingHero",
        props: {
          id: "FitnessLandingHero-1",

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
      },

      {
        type: "FitnessTestimonialsSection",
        props: {
          testimonials: testimonialSource.defaultValue,
        },
      },

      {
        type: "FitnessContactMapSection",
        props: {
          id: "FitnessContactMapSection-1",
          data: {
            mapEmbedUrl: "https://www.google.com/maps/embed?...",
            image: {
              url: "https://expert-themes.com/html/gym/images/resource/info.jpg"
            },
            location: "27 Division St, New York, USA",
            phone: "+1 (044) 123 456 789",
            email: "info@example.com"
          }
        }
      },

      {
        type: "FitnessContactFormSection",
        props: {
          id: "FitnessContactFormSection-1",
          data:
          {
            // Uses the component's default values.
            defaultContactFormData
          },
        },
      }

    ],
    zones: {},
  };

  if (veDocument) {
    try {
      data = JSON.parse(veDocument);
    } catch (e) {
      console.error("Failed to parse layout JSON:", e);
    }
  }




  return (
    <VisualEditorProvider
      templateProps={props}
    // tailwindConfig={defaultThemeConfig}
    >
      <div className="fitness-rendered-root" style={{
        fontFamily: "sans-serif",
        // padding: "40px"
      }}>
        <Render
          config={FitnessPageConfig}
          data={data}
          metadata={{ streamDocument: document }}
        />
      </div>
    </VisualEditorProvider>
  );
};

export default FitnessProgramPage;