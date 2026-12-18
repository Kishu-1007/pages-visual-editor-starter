
import * as React from "react";
import {
  msg,
  YextComponentConfig,
  YextFields,
  YextEntityField,
  TranslatableString,
  toPuckFields,
  useDocument,
  resolveComponentData,
  EntityField,
} from "@yext/visual-editor";
import {
  PuckComponent,
  type DefaultComponentProps,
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
 * All service fields start in constant-value mode.
 * The user can switch each field to KG mode in Visual Editor.
 */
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

/**
 * Normalize a saved field value into the complete YextEntityField shape.
 *
 * This protects rendering against older or incomplete saved component props.
 * It does not replace repairing malformed values in the editor's stored data.
 */
const normalizeEntityField = (
  value: unknown,
  fallback: YextEntityField<TranslatableString>
): YextEntityField<TranslatableString> => {
  if (!value || typeof value !== "object") {
    return fallback;
  }

  const candidate = value as Partial<
    YextEntityField<TranslatableString>
  >;

  const constantValue =
    candidate.constantValue &&
    typeof candidate.constantValue === "object" &&
    "defaultValue" in candidate.constantValue
      ? candidate.constantValue
      : fallback.constantValue;

  return {
    field:
      typeof candidate.field === "string"
        ? candidate.field
        : "",
    constantValue,
    constantValueEnabled:
      typeof candidate.constantValueEnabled === "boolean"
        ? candidate.constantValueEnabled
        : true,
    ...(candidate.mappings
      ? { mappings: candidate.mappings }
      : {}),
  };
};

/**
 * Normalize each nested field independently.
 * This is important when older saved layouts contain partial field values.
 */
const normalizeServiceData = (
  data?: Partial<FitnessServicesSectionData>
): FitnessServicesSectionData => ({
  progressionTitle: normalizeEntityField(
    data?.progressionTitle,
    defaultServiceData.progressionTitle
  ),
  progressionDescription: normalizeEntityField(
    data?.progressionDescription,
    defaultServiceData.progressionDescription
  ),
  workoutTitle: normalizeEntityField(
    data?.workoutTitle,
    defaultServiceData.workoutTitle
  ),
  workoutDescription: normalizeEntityField(
    data?.workoutDescription,
    defaultServiceData.workoutDescription
  ),
  nutritionTitle: normalizeEntityField(
    data?.nutritionTitle,
    defaultServiceData.nutritionTitle
  ),
  nutritionDescription: normalizeEntityField(
    data?.nutritionDescription,
    defaultServiceData.nutritionDescription
  ),
});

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

  const serviceData = normalizeServiceData(data);

  /**
   * Resolve a Yext entity field to plain text.
   *
   * In KG mode, an empty field selection must remain empty.
   * It must not silently display the constant fallback.
   */
  const resolveText = (
    entityField: YextEntityField<TranslatableString>
  ): string => {
    if (
      entityField.constantValueEnabled === false &&
      !entityField.field
    ) {
      return "";
    }

    const result = resolveComponentData(
      entityField,
      i18n.language,
      streamDocument,
      {
        output: "plainText",
      }
    );

    return typeof result === "string" ? result : "";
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

  // Convert nested Yext entityField definitions for Puck.
  fields: toPuckFields(servicesFields),

  defaultProps: {
    sideText: "GYM",
    data: defaultServiceData,
    analytics: {
      scope: "fitness-services",
    },
  },

  render: (props) => (
    <FitnessServicesSectionComponent {...props} />
  ),
};

export default FitnessServicesSection;
