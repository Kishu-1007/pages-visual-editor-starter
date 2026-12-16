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
             {
    type: "FitnessLandingHero",
    props: {
      id: "FitnessLandingHero-1",
      styles: {
        height: "large",
        overlayOpacity: "30",
        imagePosition: "bottom",
        showCarouselControls: false,
      },
      analytics: {
        scope: "fitnessLandingHero",
      },
    },
  },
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
      <div className="fitness-rendered-root" style={{ fontFamily: "sans-serif", padding: "40px" }}>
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