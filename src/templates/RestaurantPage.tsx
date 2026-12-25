import * as React from "react";
import "../index.css";
import "@yext/visual-editor/style.css";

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
  mainConfig,
  VisualEditorProvider,
  resolveUrlTemplate,
  getPageMetadata,
  applyTheme,
  applyHeaderScript,
  applyCertifiedFacts,
  migrate,
  migrationRegistry,
  defaultThemeConfig,
  injectTranslations,
} from "@yext/visual-editor";

import { Render, resolveAllData } from "@puckeditor/core";
import { SchemaWrapper } from "@yext/pages-components";
import { getSchema } from "@yext/visual-editor";
import { SiteHeaderComponent } from "../components/Restaurant/SiteHeader";
// import { SiteHeader } from "../components/SiteHeader";

export const config: TemplateConfig = {
  name: "RestaurantPage",
  stream: {
    $id: "RestaurantPageStream",
    filter: {
      entityTypes: ["restaurant"],
    },
    fields: [
      "id",
      "name",
      "slug",
      "title",
    ],
    localization: {
      locales: ["en"],
    },
    includeCertifiedFacts: true,
  },
  additionalProperties: {
    isVETemplate: true,
  },
};

export const getPath: GetPath<TemplateRenderProps> = ({
  document,
  relativePrefixToRoot,
}) => resolveUrlTemplate(document, relativePrefixToRoot);

export const getHeadConfig: GetHeadConfig<TemplateRenderProps> = (
  data
): HeadConfig => {
  const { document, relativePrefixToRoot } = data;
  const { title, description } = getPageMetadata(document);

  return {
    title: title || document.name || "Restaurant",
    charset: "UTF-8",
    viewport: "width=device-width, initial-scale=1",
    tags: description
      ? [{
          type: "meta",
          attributes: {
            name: "description",
            content: description,
          },
        }]
      : [],
    other: [
      applyHeaderScript(document),
      applyTheme(document, relativePrefixToRoot, defaultThemeConfig),
      SchemaWrapper(getSchema(data)),
      applyCertifiedFacts(document),
    ].join("\n"),
  };
};

export const transformProps: TransformProps<TemplateProps> = async (
  props
) => {
  const { document } = props;

  if (document.__?.layout) {
    const migratedData = migrate(
      JSON.parse(document.__.layout),
      migrationRegistry,
      mainConfig,
      document
    );

    const resolvedData = await resolveAllData(
      migratedData,
      mainConfig,
      { streamDocument: document }
    );

    document.__.layout = JSON.stringify(resolvedData);
  }

  const translations = await injectTranslations(document);

  return { ...props, document, translations };
};

const RestaurantPage: Template<TemplateRenderProps> = ({document}) => {
  const site = document._site;

  let data: any = {
    root: { props: {} },
    content: [],
    zones: {},
  };

  if (document.__?.layout) {
    try {
      data = JSON.parse(document.__.layout);
    } catch (error) {
      console.error("Unable to parse RestaurantPage layout:", error);
    }
  }

  return (
    <VisualEditorProvider templateProps={document}>
      <div className="restaurant-page">
        {/* <SiteHeaderComponent/> */}

        <Render
          config={mainConfig}
          data={data}
          metadata={{ streamDocument: document }}
        />
      </div>
    </VisualEditorProvider>
  );
};

export default RestaurantPage;