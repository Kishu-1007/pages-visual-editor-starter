
import * as React from "react";

import {
    EntityField,
    Image,
    msg,
    resolveComponentData,
    toPuckFields,
    useDocument,
} from "@yext/visual-editor";

import type {
    YextComponentConfig,
    YextEntityField,
    YextFields,
    TranslatableString,
    TranslatableAssetImage,
} from "@yext/visual-editor";

import type {
    ImageType,
    ComplexImageType,
} from "@yext/pages-components";

import type {
    PuckComponent,
    DefaultComponentProps,
} from "@puckeditor/core";

import { useTranslation } from "react-i18next";

type HeroImage =
    | ImageType
    | ComplexImageType
    | TranslatableAssetImage;

interface RestaurantHeroData {
    eyebrow: YextEntityField<TranslatableString>;
    heading: YextEntityField<TranslatableString>;
    description: YextEntityField<TranslatableString>;
    primaryCTA: YextEntityField<TranslatableString>;
    primaryLink: YextEntityField<TranslatableString>;
    secondaryCTA: YextEntityField<TranslatableString>;
    secondaryLink: YextEntityField<TranslatableString>;
    image: YextEntityField<HeroImage>;
    imageAlt: YextEntityField<TranslatableString>;
}

export interface RestaurantHeroSectionProps
    extends DefaultComponentProps {
    data: RestaurantHeroData;
}

const defaultHeroData: RestaurantHeroData = {
    eyebrow: {
        field: "",
        constantValue: { defaultValue: "WELCOME TO OUR RESTAURANT" },
        constantValueEnabled: true,
    },
    heading: {
        field: "",
        constantValue: {
            defaultValue: "Delicious Food, Made With Passion",
        },
        constantValueEnabled: true,
    },
    description: {
        field: "",
        constantValue: {
            defaultValue:
                "Discover delicious flavors, freshly prepared ingredients and memorable dining experiences. Join us for food that brings people together.",
        },
        constantValueEnabled: true,
    },
    primaryCTA: {
        field: "",
        constantValue: { defaultValue: "Explore Our Menu" },
        constantValueEnabled: true,
    },
    primaryLink: {
        field: "",
        constantValue: { defaultValue: "#menu" },
        constantValueEnabled: true,
    },
    secondaryCTA: {
        field: "",
        constantValue: { defaultValue: "Book a Table" },
        constantValueEnabled: true,
    },
    secondaryLink: {
        field: "",
        constantValue: { defaultValue: "#reservation" },
        constantValueEnabled: true,
    },
    image: {
        field: "",
        constantValue: {
            url: "https://preview.themewagon.com/sarab/img/banner-img.jpg",
            width: 900,
            height: 900,
        },
        constantValueEnabled: true,
    },
    imageAlt: {
        field: "",
        constantValue: {
            defaultValue: "Restaurant food",
        },
        constantValueEnabled: true,
    },
};

const heroFields: YextFields<RestaurantHeroSectionProps> = {
    data: {
        type: "object",
        label: msg("fields.data", "Hero Content"),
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
            primaryCTA: {
                type: "entityField",
                label: msg("fields.primaryCTA", "Primary Button Text"),
                filter: { types: ["type.string"] },
            },
            primaryLink: {
                type: "entityField",
                label: msg("fields.primaryLink", "Primary Button Link"),
                filter: { types: ["type.string"] },
            },
            secondaryCTA: {
                type: "entityField",
                label: msg("fields.secondaryCTA", "Secondary Button Text"),
                filter: { types: ["type.string"] },
            },
            secondaryLink: {
                type: "entityField",
                label: msg("fields.secondaryLink", "Secondary Button Link"),
                filter: { types: ["type.string"] },
            },
            image: {
                type: "entityField",
                label: msg("fields.image", "Hero Image"),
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


const RestaurantHeroComponent: PuckComponent<
    RestaurantHeroSectionProps
> = ({ data, analytics }) => {
    const document = useDocument();
    const { i18n } = useTranslation();

    const hero = {
        ...defaultHeroData,
        ...(data ?? {}),
    };

    const resolveText = (
        field: YextEntityField<TranslatableString>
    ) =>
        resolveComponentData(
            field,
            i18n.language,
            document,
            { output: "plainText" }
        );

    const image = resolveComponentData(
        hero.image,
        i18n.language,
        document
    );

    return (
        <section
            className="overflow-hidden bg-[#fffaf4] py-16 lg:py-24"
            data-ya-scope={analytics?.scope}
        >
            <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">

                {/* Hero content */}
                <div>
                    <div className="mb-5 inline-flex rounded-full bg-[#fff0e5] px-4 py-2 text-sm font-semibold uppercase tracking-widest text-[#e85d24]">
                        <EntityField
                            displayName="Eyebrow"
                            fieldId={hero.eyebrow.field}
                            constantValueEnabled={hero.eyebrow.constantValueEnabled}
                        >
                            {resolveText(hero.eyebrow)}
                        </EntityField>
                    </div>

                    <h1 className="mb-6 whitespace-pre-line text-4xl font-extrabold leading-tight text-[#242424] sm:text-5xl lg:text-6xl">
                        <EntityField
                            displayName="Heading"
                            fieldId={hero.heading.field}
                            constantValueEnabled={hero.heading.constantValueEnabled}
                        >
                            {resolveText(hero.heading)}
                        </EntityField>
                    </h1>

                    <p className="mb-8 max-w-xl text-base leading-8 text-[#77716c] sm:text-lg">
                        <EntityField
                            displayName="Description"
                            fieldId={hero.description.field}
                            constantValueEnabled={hero.description.constantValueEnabled}
                        >
                            {resolveText(hero.description)}
                        </EntityField>
                    </p>

                    <div className="flex flex-wrap gap-4">
                        <EntityField
                            displayName="Primary Button Link"
                            fieldId={hero.primaryLink.field}
                            constantValueEnabled={hero.primaryLink.constantValueEnabled}
                        >
                            <a
                                href={resolveText(hero.primaryLink) || "#"}
                                className="inline-flex items-center justify-center rounded-full bg-[#e85d24] px-7 py-4 font-semibold text-white transition hover:bg-[#c94818]"
                            >
                                <EntityField
                                    displayName="Primary Button Text"
                                    fieldId={hero.primaryCTA.field}
                                    constantValueEnabled={hero.primaryCTA.constantValueEnabled}
                                >
                                    {resolveText(hero.primaryCTA)}
                                </EntityField>
                            </a>
                        </EntityField>

                        <EntityField
                            displayName="Secondary Button Link"
                            fieldId={hero.secondaryLink.field}
                            constantValueEnabled={hero.secondaryLink.constantValueEnabled}
                        >
                            <a
                                href={resolveText(hero.secondaryLink) || "#"}
                                className="inline-flex items-center justify-center rounded-full border border-[#d9d1ca] px-7 py-4 font-semibold text-[#292929] transition hover:border-[#e85d24] hover:text-[#e85d24]"
                            >
                                <EntityField
                                    displayName="Secondary Button Text"
                                    fieldId={hero.secondaryCTA.field}
                                    constantValueEnabled={hero.secondaryCTA.constantValueEnabled}
                                >
                                    {resolveText(hero.secondaryCTA)}
                                </EntityField>
                            </a>
                        </EntityField>
                    </div>
                </div>

                {/* Hero image */}
                <div className="relative mx-auto w-full max-w-xl">
                    <div className="absolute -right-5 -top-5 h-36 w-36 rounded-full bg-[#ffe2c9]" />

                    <div className="relative z-10 overflow-hidden rounded-[2rem] shadow-xl">

                        <EntityField
                            displayName="Hero Image"
                            fieldId={hero.image.field}
                            constantValueEnabled={hero.image.constantValueEnabled}
                        >
                            {image !== undefined && (
                                <Image
                                    image={image}
                                    aspectRatio={1}
                                    className="w-full rounded-[2rem] shadow-xl"
                                    imageFillType="fill"
                                />
                            )}
                        </EntityField>

                    </div>

                    {/* Animated floating information boxes */}
                    <div className="restaurant-hero-float restaurant-hero-float--top">
                        <span className="restaurant-hero-float__icon">✦</span>
                        <div>
                            <p className="text-sm font-bold text-[#242424]">Chef's Special</p>
                            <p className="text-xs text-gray-500">Made fresh every day</p>
                        </div>
                    </div>

                    <div className="restaurant-hero-float restaurant-hero-float--right">
                        <span className="restaurant-hero-float__icon">★</span>
                        <div>
                            <p className="text-sm font-bold text-[#242424]">Guest Favourite</p>
                            <p className="text-xs text-gray-500">A memorable dining experience</p>
                        </div>
                    </div>

                    <div className="restaurant-hero-float restaurant-hero-float--bottom">
                        <span className="restaurant-hero-float__icon">♡</span>
                        <div>
                            <p className="text-sm font-bold text-[#242424]">Fresh Ingredients</p>
                            <p className="text-xs text-gray-500">Prepared with care</p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export const RestaurantHeroSection: YextComponentConfig<
    RestaurantHeroSectionProps
> = {
    label: msg(
        "components.restaurantHeroSection",
        "Restaurant Hero Section"
    ),

    fields: toPuckFields(heroFields),

    defaultProps: {
        data: defaultHeroData,
        analytics: {
            scope: "restaurantHeroSection",
        },
    },

    render: (props) => (
        <RestaurantHeroComponent {...props} />
    ),
};

export default RestaurantHeroSection;
