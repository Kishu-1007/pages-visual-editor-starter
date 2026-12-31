// src/ve.config.tsx

import { type Config } from "@puckeditor/core";
// import "@yext/visual-editor/style.css";
// import "./index.css";
import {Directory, DirectoryCategoryProps, mainConfig, MainConfigProps, directoryConfig, ExpandedHeader, ExpandedHeaderProps} from "@yext/visual-editor";
import { HeroSectionEditor, HeroSectionEditorProps } from "./components/componentsEditor/LandingPageSections/HeroSectionEditor";
import { FitnessLandingHero, FitnessLandingHeroProps } from "./components/FitnessLandingHero";
import { FitnessAboutSection, FitnessAboutSectionProps } from "./components/FitnessAboutSection";
import { FitnessServicesSection, FitnessServicesSectionProps } from "./components/FitnessServicesSection";
import { FitnessTestimonialsSection, FitnessTestimonialsSectionProps } from "./components/FitnessTestimonialsSection";
import { FitnessContactMapSection, FitnessContactMapSectionProps } from "./components/FitnessContactMapSection";
import { FitnessContactFormSection, FitnessContactFormSectionProps } from "./components/FitnessContactFormSection";
import { RestaurantHeroSection, RestaurantHeroSectionProps } from "./components/Restaurant/RestaurantHeroSection";
import {RestaurantCoreLocationInformation, RestaurantCoreLocationInformationProps}  from "./components/Restaurant/RestaurantCoreLocationInformation";
import { RestaurantAboutSection, RestaurantAboutSectionProps } from "./components/Restaurant/RestaurantAboutSection";
import { RestaurantMenuSection, RestaurantMenuSectionProps } from "./components/Restaurant/RestaurantMenuSection";
import { RestaurantSpecialOffersSection, RestaurantSpecialOffersSectionProps } from "./components/Restaurant/RestaurantSpecialOffersSection";
import { RestaurantFAQSection, RestaurantFAQSectionProps, RestaurantFAQCardProps, RestaurantFAQCard } from "./components/Restaurant/RestaurantFAQSection";



/**
 * Visual Editor runtime registry.
 * The key should match the template/page identifier used by the editor.
 */

console.log("VE CONFIG LOADED");

 interface FitnessPageConfigProps extends MainConfigProps {
 HeroSectionEditor: HeroSectionEditorProps;
 FitnessLandingHero: FitnessLandingHeroProps;
 FitnessAboutSection: FitnessAboutSectionProps;
 FitnessServicesSection: FitnessServicesSectionProps;
 FitnessTestimonialsSection: FitnessTestimonialsSectionProps;
 FitnessContactMapSection: FitnessContactMapSectionProps;
 FitnessContactFormSection: FitnessContactFormSectionProps;
}

interface RestaurantPageConfigProps extends MainConfigProps {
  ExpandedHeader: ExpandedHeaderProps;
  RestaurantHeroSection: RestaurantHeroSectionProps;
  RestaurantCoreLocationInformation: RestaurantCoreLocationInformationProps;
  RestaurantAboutSection: RestaurantAboutSectionProps;
  RestaurantMenuSection: RestaurantMenuSectionProps;
  RestaurantSpecialOffersSection: RestaurantSpecialOffersSectionProps;
  RestaurantFAQSection: RestaurantFAQSectionProps;
  RestaurantFAQCard: RestaurantFAQCardProps;

}

 const components: Config<FitnessPageConfigProps>["components"] = {
    ...mainConfig.components,
    // Directory,
    HeroSectionEditor,
    FitnessLandingHero,
    FitnessAboutSection,
    FitnessServicesSection,
    FitnessTestimonialsSection,
    FitnessContactMapSection,
    FitnessContactFormSection,
  };

export const FitnessPageConfig: Config<FitnessPageConfigProps> = {
 components,
 categories: {
    ...mainConfig.categories,
    pageSections: {
      ...mainConfig.categories?.pageSections,
      components: [
        ...(mainConfig.categories?.pageSections?.components || []),
        "HeroSectionEditor",
        "FitnessLandingHero",
        "FitnessAboutSection",
        "FitnessServicesSection",
        "FitnessTestimonialsSection",
        "FitnessContactMapSection",
        "FitnessContactFormSection",
      ],
    },
  },
  root: mainConfig.root,
};

const restaurantComponents: Config<RestaurantPageConfigProps>["components"] = {
  ...mainConfig.components,
  ExpandedHeader,
  RestaurantHeroSection,
  RestaurantCoreLocationInformation,
  RestaurantAboutSection,
  RestaurantMenuSection,
  RestaurantSpecialOffersSection,
  RestaurantFAQSection,
  RestaurantFAQCard
};

export const RestaurantPageConfig: Config<RestaurantPageConfigProps> = {
 components: restaurantComponents,
 categories: {
    ...mainConfig.categories,
    pageSections: {
      ...mainConfig.categories?.pageSections,
      components: [
        ...(mainConfig.categories?.pageSections?.components || []),
        "ExpandedHeader",
        "RestaurantHeroSection",
        "RestaurantCoreLocationInformation",
        "RestaurantAboutSection",
        "RestaurantMenuSection",
        "RestaurantSpecialOffersSection",
        "RestaurantFAQSection",
        "StaticMapSection",
        "NearbyLocationsSection",
        
      ],
    },
  },
  root: mainConfig.root,
};
  

export const componentRegistry: Record<string, Config<any>> = {
  main: FitnessPageConfig,
  FitnessProgramPage: FitnessPageConfig,
  directory: directoryConfig,
  RestaurantPage: RestaurantPageConfig,
   // main: FitnessPageConfig,
  // locator: locatorConfig,
};