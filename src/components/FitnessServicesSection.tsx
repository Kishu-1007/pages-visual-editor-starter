
import * as React from "react";

import {
  msg,
  EntityField,
  resolveComponentData,
  toPuckFields,
  useDocument,
} from "@yext/visual-editor";

import type {
  YextComponentConfig,
  YextFields,
  YextEntityField,
  TranslatableString,
} from "@yext/visual-editor";

import type {
  PuckComponent,
  DefaultComponentProps,
} from "@puckeditor/core";

import { useTranslation } from "react-i18next";

import {
  ClipboardDocumentCheckIcon,
  BoltIcon,
  FireIcon,
} from "@heroicons/react/24/outline";

interface FitnessServicesSectionData {
  progressionTitle: YextEntityField<TranslatableString>;
  progressionDescription: YextEntityField<TranslatableString>;

  workoutTitle: YextEntityField<TranslatableString>;
  workoutDescription: YextEntityField<TranslatableString>;

  nutritionTitle: YextEntityField<TranslatableString>;
  nutritionDescription: YextEntityField<TranslatableString>;
}

export interface FitnessServicesSectionProps
  extends DefaultComponentProps {
  sideText?: string;
  data: FitnessServicesSectionData;
}

/**
 * Native Yext entityField defaults.
 *
 * All six fields initially use constant/static content.
 * Users can switch each field to KG mode independently.
 */
const defaultServiceData: FitnessServicesSectionData = {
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
        "Track your progress and build consistent habits toward your fitness goals.",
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
        "Build strength and improve performance with structured workouts.",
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
        "Support your fitness journey with balanced nutrition and healthy choices.",
    },
    constantValueEnabled: true,
  },
};

const servicesFields: YextFields<FitnessServicesSectionProps> = {
  sideText: {
    type: "text",
    label: msg("fields.sideText", "Side Text"),
  },

  data: {
    type: "object",
    label: msg("fields.data", "Service Content"),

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
        label: msg(
          "fields.progressionDescription",
          "Progression Description"
        ),
        filter: {
          types: ["type.string"],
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
        label: msg(
          "fields.workoutDescription",
          "Workout Description"
        ),
        filter: {
          types: ["type.string"],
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
        label: msg(
          "fields.nutritionDescription",
          "Nutrition Description"
        ),
        filter: {
          types: ["type.string"],
        },
      },
    },
  },
};

type ServiceDefinition = {
  id: string;
  title: string;
  description: string;
  titleField: YextEntityField<TranslatableString>;
  descriptionField: YextEntityField<TranslatableString>;
  icon: React.ReactNode;
  style: string;
};

const FitnessServicesSectionComponent: PuckComponent<
  FitnessServicesSectionProps
> = ({ data, sideText, analytics }) => {
  const streamDocument = useDocument();
  const { i18n } = useTranslation();

  /**
   * Protect against missing data and incomplete older saved instances.
   * Valid Yext field objects are retained without modifying their values.
   */
  const serviceData: FitnessServicesSectionData = {
    progressionTitle:
      data?.progressionTitle ??
      defaultServiceData.progressionTitle,

    progressionDescription:
      data?.progressionDescription ??
      defaultServiceData.progressionDescription,

    workoutTitle:
      data?.workoutTitle ??
      defaultServiceData.workoutTitle,

    workoutDescription:
      data?.workoutDescription ??
      defaultServiceData.workoutDescription,

    nutritionTitle:
      data?.nutritionTitle ??
      defaultServiceData.nutritionTitle,

    nutritionDescription:
      data?.nutritionDescription ??
      defaultServiceData.nutritionDescription,
  };

  const resolveText = (
    field: YextEntityField<TranslatableString>
  ): string => {
    return resolveComponentData(
      field,
      i18n.language,
      streamDocument,
      {
        output: "plainText",
      }
    );
  };

  const services: ServiceDefinition[] = [
    {
      id: "progression",
      title: resolveText(serviceData.progressionTitle),
      description: resolveText(
        serviceData.progressionDescription
      ),
      titleField: serviceData.progressionTitle,
      descriptionField: serviceData.progressionDescription,
      icon: (
        <ClipboardDocumentCheckIcon
          className="h-full w-full"
          aria-hidden="true"
        />
      ),
      style: "",
    },

    {
      id: "workout",
      title: resolveText(serviceData.workoutTitle),
      description: resolveText(
        serviceData.workoutDescription
      ),
      titleField: serviceData.workoutTitle,
      descriptionField: serviceData.workoutDescription,
      icon: (
        <BoltIcon
          className="h-full w-full"
          aria-hidden="true"
        />
      ),
      style: "style-two",
    },

    {
      id: "nutrition",
      title: resolveText(serviceData.nutritionTitle),
      description: resolveText(
        serviceData.nutritionDescription
      ),
      titleField: serviceData.nutritionTitle,
      descriptionField: serviceData.nutritionDescription,
      icon: (
        <FireIcon
          className="h-full w-full"
          aria-hidden="true"
        />
      ),
      style: "style-three",
    },
  ];

  return (
    <section
      className="services-section relative bg-white"
      data-ya-scope={analytics?.scope}
    >
      {sideText && (
        <div className="side-text">{sideText}</div>
      )}

      <div className="container relative z-10 mx-auto max-w-7xl lg:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className={`service-block inner-box ${service.style}`}
            >
              <div className="inner-box relative p-6 text-center transition-all duration-300">
                <div className="icon-box mb-4 flex items-center justify-center">
                  <span className="flex h-24 w-24 items-center justify-center">
                    {service.icon}
                  </span>
                </div>

                <h4 className="mb-2 text-xl font-semibold">
                  <EntityField
                    displayName={`${service.id} title`}
                    fieldId={service.titleField.field}
                    constantValueEnabled={
                      service.titleField.constantValueEnabled
                    }
                  >
                    {service.title}
                  </EntityField>
                </h4>

                <div className="text mb-4 text-sm text-gray-600">
                  <EntityField
                    displayName={`${service.id} description`}
                    fieldId={service.descriptionField.field}
                    constantValueEnabled={
                      service.descriptionField.constantValueEnabled
                    }
                  >
                    {service.description}
                  </EntityField>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const FitnessServicesSection: YextComponentConfig<
  FitnessServicesSectionProps
> = {
  label: msg(
    "components.fitnessServicesSection",
    "Fitness Services Section"
  ),

  fields: toPuckFields(servicesFields),

  defaultProps: {
    sideText: "GYM",
    data: defaultServiceData,

    analytics: {
      scope: "fitnessServices",
    },
  },

  render: (props) => (
    <FitnessServicesSectionComponent {...props} />
  ),
};

export default FitnessServicesSection;
