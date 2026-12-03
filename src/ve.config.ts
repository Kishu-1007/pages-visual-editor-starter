// src/ve.config.tsx

import { type Config } from "@puckeditor/core";
// import "@yext/visual-editor/style.css";
// import "./index.css";
import {Directory, DirectoryCategoryProps, mainConfig, MainConfigProps, directoryConfig, locatorConfig} from "@yext/visual-editor";
import { HeroSectionEditor, HeroSectionEditorProps } from "./components/componentsEditor/LandingPageSections/HeroSectionEditor";

/**
 * Visual Editor runtime registry.
 * The key should match the template/page identifier used by the editor.
 */

console.log("VE CONFIG LOADED");

 interface FitnessPageConfigProps extends MainConfigProps, DirectoryCategoryProps {
 HeroSectionEditor: HeroSectionEditorProps;
}

 const components: Config<FitnessPageConfigProps>["components"] = {
    ...mainConfig.components,
    Directory,
    HeroSectionEditor,
  };

export const FitnessPageConfig: Config<FitnessPageConfigProps> = {
 components,
 categories: {
    ...mainConfig.categories,
    hero: {
      title: "Hero",
      components: ["HeroSectionEditor"],
    },
    // directory: {
    //   title: "Directory",
    //   components: ["Directory"],
    // },
  },
  root: mainConfig.root,

};

  
export const componentRegistry: Record<string, Config<any>> = {
  FitnessProgramResultsDetailPage: FitnessPageConfig,
  main: mainConfig,
   // main: FitnessPageConfig,
  directory: directoryConfig,
  // locator: locatorConfig,
};