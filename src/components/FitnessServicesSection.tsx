
import * as React from "react";

import {
  BoltIcon,
  ClipboardDocumentCheckIcon,
  FireIcon,
} from "@heroicons/react/24/outline";

import {
  msg,
  YextComponentConfig,
  YextFields,
  toPuckFields,
  YextEntityField,
  TranslatableString,
  TranslatableRichText,
  useDocument,
  resolveComponentData,
  getDefaultRTF,
  EntityField,
} from "@yext/visual-editor";

import { useTranslation } from "react-i18next";

import {
  PuckComponent,
  type DefaultComponentProps,
} from "@puckeditor/core";


interface FitnessServicesSectionData {
  progressionTitle: YextEntityField<TranslatableString>;
  progressionDescription: YextEntityField<TranslatableString>;
  workoutTitle: YextEntityField<TranslatableString>;
  workoutDescription: YextEntityField<TranslatableString>;
  nutritionTitle: YextEntityField<TranslatableString>;
  nutritionDescription: YextEntityField<TranslatableString>;
}

export interface FitnessServicesSectionProps extends DefaultComponentProps {
  sideText?: string;
  data?: FitnessServicesSectionData;
}

const servicesFields: YextFields<FitnessServicesSectionProps> = {
  sideText: {
    type: "text",
    label: msg("fields.sideText", "Side Text"),
  },
  data: {
    type: "object",
    label: msg("fields.data", "Data"),
    objectFields: {
      progressionTitle: {
        type: "entityField",
        label: msg("fields.progressionTitle", "Progression Title"),
        filter: {
          types: ["type.string"],
        },
      },
      progressionDescription: {
        type: "entityField",
        label: msg("fields.progressionDescription", "Progression Description"),
        filter: {
          types: ["type.rich_text_v2"],
        },
      },
      workoutTitle: {
        type: "entityField",
        label: msg("fields.workoutTitle", "Workout Title"),
        filter: {
          types: ["type.string"],
        },
      },
      workoutDescription: {
        type: "entityField",
        label: msg("fields.workoutDescription", "Workout Description"),
        filter: {
          types: ["type.rich_text_v2"],
        },
      },
      nutritionTitle: {
        type: "entityField",
        label: msg("fields.nutritionTitle", "Nutrition Title"),
        filter: {
          types: ["type.string"],
        },
      },
      nutritionDescription: {
        type: "entityField",
        label: msg("fields.nutritionDescription", "Nutrition Description"),
        filter: {
          types: ["type.rich_text_v2"],
        },
      },
    },
  },
};

const defaultServiceData: FitnessServicesSectionData = {
  progressionTitle: {
    field: "",
    constantValue: { defaultValue: "Progression" },
    constantValueEnabled: true,
  },
  progressionDescription: {
    field: "",
    constantValue: {
      defaultValue:
        "Track your progress and build consistent habits toward your fitness goals.",
    },
    constantValueEnabled: true,
  },
  workoutTitle: {
    field: "",
    constantValue: { defaultValue: "Workout" },
    constantValueEnabled: true,
  },
  workoutDescription: {
    field: "",
    constantValue: {
      defaultValue:
        "Build strength and improve performance with structured workouts.",
    },
    constantValueEnabled: true,
  },
  nutritionTitle: {
    field: "",
    constantValue: { defaultValue: "Nutrition" },
    constantValueEnabled: true,
  },
  nutritionDescription: {
    field: "",
    constantValue: {
      defaultValue:
        "Support your fitness journey with balanced nutrition and healthy choices.",
    },
    constantValueEnabled: true,
  },
};

const FitnessServicesSectionComponent: PuckComponent<
  FitnessServicesSectionProps
> = ({ data, sideText, analytics }) => {
  const streamDocument = useDocument();
  const { i18n } = useTranslation();

  const locale = i18n.language;

  const serviceData: FitnessServicesSectionData = {
    ...defaultServiceData,
    ...(data ?? {}),
  };

  // Resolve constant or KG-mapped content using Yext's resolver.
  // const progressionTitle = resolveComponentData(
  //   data.progressionTitle,
  //   locale,
  //   streamDocument
  // );

  // const progressionDescription = resolveComponentData(
  //   data.progressionDescription,
  //   locale,
  //   streamDocument
  // );

  // const workoutTitle = resolveComponentData(
  //   data.workoutTitle,
  //   locale,
  //   streamDocument
  // );

  // const workoutDescription = resolveComponentData(
  //   data.workoutDescription,
  //   locale,
  //   streamDocument
  // );

  // const nutritionTitle = resolveComponentData(
  //   data.nutritionTitle,
  //   locale,
  //   streamDocument
  // );

  // const nutritionDescription = resolveComponentData(
  //   data.nutritionDescription,
  //   locale,
  //   streamDocument
  // );

const services = [
    {
      id: "progression",
      title: resolveComponentData(
        serviceData.progressionTitle,
        locale,
        streamDocument
      ),
      description: resolveComponentData(
        serviceData.progressionDescription,
        locale,
        streamDocument
      ),
      icon: <ClipboardDocumentCheckIcon />,
      style: "",
    },
    {
      id: "workout",
      title: resolveComponentData(
        serviceData.workoutTitle,
        locale,
        streamDocument
      ),
      description: resolveComponentData(
        serviceData.workoutDescription,
        locale,
        streamDocument
      ),
      icon: <BoltIcon />,
      style: "style-two",
    },
    {
      id: "nutrition",
      title: resolveComponentData(
        serviceData.nutritionTitle,
        locale,
        streamDocument
      ),
      description: resolveComponentData(
        serviceData.nutritionDescription,
        locale,
        streamDocument
      ),
      icon: <FireIcon />,
      style: "style-three",
    },
  ];

  // const services = [
  //   {
  //     id: "progression",
  //     title: progressionTitle,
  //     description: progressionDescription,
  //     titleField: data.progressionTitle,
  //     descriptionField: data.progressionDescription,
  //     icon: ClipboardDocumentCheckIcon,
  //     variant: "",
  //     iconColor: "text-white",
  //     textColor: "text-white",
  //   },
  //   {
  //     id: "workout",
  //     title: workoutTitle,
  //     description: workoutDescription,
  //     titleField: data.workoutTitle,
  //     descriptionField: data.workoutDescription,
  //     icon: BoltIcon,
  //     variant: "style-two",
  //     iconColor: "text-white",
  //     textColor: "text-white",
  //   },
  //   {
  //     id: "nutrition",
  //     title: nutritionTitle,
  //     description: nutritionDescription,
  //     titleField: data.nutritionTitle,
  //     descriptionField: data.nutritionDescription,
  //     icon: FireIcon,
  //     variant: "style-three",
  //     iconColor: "text-[#222222]",
  //     textColor: "text-[#222222]",
  //   },
  // ];

  return (
    <section
      className="services-section relative bg-white"
      data-ya-scope={analytics?.scope}
    >
      {sideText && <div className="side-text">{sideText}</div>}

      <div className="container relative z-10 mx-auto max-w-7xl lg:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
          {services.map((service) => {
            const titleField =
              service.id === "progression"
                ? serviceData.progressionTitle
                : service.id === "workout"
                  ? serviceData.workoutTitle
                  : serviceData.nutritionTitle;

            const descriptionField =
              service.id === "progression"
                ? serviceData.progressionDescription
                : service.id === "workout"
                  ? serviceData.workoutDescription
                  : serviceData.nutritionDescription;

            return (
              <div
                key={service.id}
                className={`service-block inner-box ${service.style}`}
              >
                <div className="inner-box relative p-6 text-center transition-all duration-300">
                  <div className="icon-box mb-4 flex items-center justify-center">
                    <span className="flex h-24 w-24 items-center justify-center">
                      {React.cloneElement(service.icon, {
                        className: "h-full w-full",
                      })}
                    </span>
                  </div>

                  <h4 className="mb-2 text-xl font-semibold">
                    <EntityField
                      displayName={`${service.id} title`}
                      fieldId={titleField.field}
                      constantValueEnabled={titleField.constantValueEnabled}
                    >
                      {service.title}
                    </EntityField>
                  </h4>

                  <div className="text mb-4 text-sm text-gray-600">
                    <EntityField
                      displayName={`${service.id} description`}
                      fieldId={descriptionField.field}
                      constantValueEnabled={
                        descriptionField.constantValueEnabled
                      }
                    >
                      {service.description}
                    </EntityField>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const FitnessServicesSection: YextComponentConfig<
  FitnessServicesSectionProps
> = {
  label: msg("components.fitnessServicesSection", "Fitness Services Section"),
  fields: toPuckFields(servicesFields),
  defaultProps: {
    sideText: "GYM",
    data: defaultServiceData,
    analytics: {
      scope: "fitness-services",
    },
  },
  render: (props) => <FitnessServicesSectionComponent {...props} />,
};

export default FitnessServicesSection;
