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
    StaticMapSection,
    NearbyLocationsSection,
} from "@yext/visual-editor";

import { Render, resolveAllData } from "@puckeditor/core";
import { SchemaWrapper } from "@yext/pages-components";
import { getSchema } from "@yext/visual-editor";
import { RestaurantPageConfig } from "../ve.config";
import { defaultCoreLocationInformationData } from "../components/Restaurant/RestaurantCoreLocationInformation";
import { defaultRestaurantAboutData } from "../components/Restaurant/RestaurantAboutSection";
// import { SiteHeader } from "../components/SiteHeader";
import { defaultRestaurantMenuData, defaultRestaurantMenuItems } from "../components/Restaurant/RestaurantMenuSection";
import { defaultRestaurantSpecialOffersData } from "../components/Restaurant/RestaurantSpecialOffersSection";
import { defaultRestaurantFAQSectionProps } from "../components/Restaurant/RestaurantFAQSection";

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
            "yextDisplayCoordinate",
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

const RestaurantPage: Template<TemplateRenderProps> = (props) => {
    const { __meta, document } = props;

    let data: any = {
        root: { props: {} },
        content: [
            {
                type: "RestaurantHeroSection",
                props: {
                    id: "RestaurantHeroSection-1",
                    data: {
                        eyebrow: {
                            constantValueEnabled: true,
                            constantValue: "WELCOME TO OUR RESTAURANT",
                        },
                        heading: {
                            constantValueEnabled: true,
                            constantValue: "Discover the Taste of Excellence",
                        },
                        description: {
                            constantValueEnabled: true,
                            constantValue:
                                "Experience exceptional food, fresh ingredients and memorable moments.",
                        },
                        primaryCTA: {
                            constantValueEnabled: true,
                            constantValue: "Explore Menu",
                        },
                        primaryLink: {
                            constantValueEnabled: true,
                            constantValue: "#menu",
                        },
                        secondaryCTA: {
                            constantValueEnabled: true,
                            constantValue: "Book a Table",
                        },
                        secondaryLink: {
                            constantValueEnabled: true,
                            constantValue: "#reservation",
                        },
                        image: {
                            constantValueEnabled: true,
                            constantValue: {
                                url: "https://preview.themewagon.com/sarab/img/banner-img.jpg",
                                height: 900,
                                width: 900,
                                alternateText: "Restaurant dining experience",
                            },
                        },
                        imageAlt: {
                            constantValueEnabled: true,
                            constantValue: "Restaurant dining experience",
                        },
                    },
                },
            },
            {
                type: "RestaurantCoreLocationInformation",
                props: {
                    id: "RestaurantCoreLocationInformation-1",
                    data: defaultCoreLocationInformationData,
                    analytics: {
                        scope: "restaurantCoreLocationInformation",
                    },
                },
            },
            {
                type: "RestaurantAboutSection",
                props: {
                    id: "RestaurantAboutSection-1",
                    data: defaultRestaurantAboutData,
                    analytics: {
                        scope: "restaurantAboutSection",
                    },
                },
            },
            {
                type: "RestaurantMenuSection",
                props: {
                    id: "RestaurantMenuSection-1",
                    data: defaultRestaurantMenuData,
                    items: defaultRestaurantMenuItems,
                    analytics: {
                        scope: "restaurantMenuSection",
                    },
                },
            },
            {
                type: "RestaurantSpecialOffersSection",
                props: {
                    id: "RestaurantSpecialOffersSection-1",
                    data: defaultRestaurantSpecialOffersData,
                    // items: defaultRestaurantSpecialOffers,
                    analytics: {
                        scope: "restaurantSpecialOffersSection",
                    },
                },
            },
            {
                type: "RestaurantFAQSection",
                props: {
                    id: "RestaurantFAQSection-1",
                    ...defaultRestaurantFAQSectionProps,
                },
            },
            {
    type: "StaticMapSection",
    props: {
        ...StaticMapSection.defaultProps,
        id: "StaticMapSection-1",
    },
},
{
    type: "NearbyLocationsSection",
    props: {
        ...NearbyLocationsSection.defaultProps,
        id: "NearbyLocationsSection-1",
    },
},
        ],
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
        <VisualEditorProvider templateProps={props}>
            <div className="restaurant-page">
                {/* <SiteHeaderComponent/> */}

                <Render
                    config={RestaurantPageConfig}
                    data={data}
                    metadata={{ streamDocument: document }}
                />
            </div>
        </VisualEditorProvider>
    );
};

export default RestaurantPage;