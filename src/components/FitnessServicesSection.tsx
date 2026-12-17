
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
} from "@yext/visual-editor";

import {
  PuckComponent,
  type DefaultComponentProps,
} from "@puckeditor/core";

export interface FitnessServicesSectionProps extends DefaultComponentProps {
  sideText: string;

  progressionTitle: string;
  progressionDescription: string;

  workoutTitle: string;
  workoutDescription: string;

  nutritionTitle: string;
  nutritionDescription: string;
}

const servicesFields: YextFields<FitnessServicesSectionProps> = {
  sideText: {
    type: "text",
    label: msg("fields.sideText", "Side Text"),
  },
  progressionTitle: {
    type: "text",
    label: msg("fields.progressionTitle", "Progression Title"),
  },
  progressionDescription: {
    type: "text",
    label: msg("fields.progressionDescription", "Progression Description"),
  },
  workoutTitle: {
    type: "text",
    label: msg("fields.workoutTitle", "Workout Title"),
  },
  workoutDescription: {
    type: "text",
    label: msg("fields.workoutDescription", "Workout Description"),
  },
  nutritionTitle: {
    type: "text",
    label: msg("fields.nutritionTitle", "Nutrition Title"),
  },
  nutritionDescription: {
    type: "text",
    label: msg("fields.nutritionDescription", "Nutrition Description"),
  },
};

const defaultProps: FitnessServicesSectionProps = {
  sideText: "GYM",

  progressionTitle: "Progression",
  progressionDescription:
    "The point of using Lorem Ipsum is that it has pi motive re-or-less for normal distribution.",

  workoutTitle: "Workout",
  workoutDescription:
    "The point of using Lorem Ipsum is that it has pi motive re-or-less for normal distribution.",

  nutritionTitle: "Nutrition",
  nutritionDescription:
    "The point of using Lorem Ipsum is that it has pi motive re-or-less for normal distribution.",

  analytics: {
    scope: "fitnessServices",
  },
};

const FitnessServicesSectionComponent: PuckComponent<
  FitnessServicesSectionProps
> = ({
  sideText,
  progressionTitle,
  progressionDescription,
  workoutTitle,
  workoutDescription,
  nutritionTitle,
  nutritionDescription,
  analytics,
}) => {
  const services = [
    {
      title: progressionTitle,
      description: progressionDescription,
      icon: ClipboardDocumentCheckIcon,
      variant: "",
      iconColor: "text-white",
      textColor: "text-white",
    },
    {
      title: workoutTitle,
      description: workoutDescription,
      icon: BoltIcon,
      variant: "style-two",
      iconColor: "text-white",
      textColor: "text-white",
    },
    {
      title: nutritionTitle,
      description: nutritionDescription,
      icon: FireIcon,
      variant: "style-three",
      iconColor: "text-[#222222]",
      textColor: "text-[#222222]",
    },
  ];

  return (
    <section
      className="services-section relative bg-white"
      data-ya-scope={analytics?.scope}
    >
      {sideText && (
        <div className="side-text" aria-hidden="true">
          {sideText}
        </div>
      )}

      <div className="container relative z-10 mx-auto max-w-7xl lg:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:gap-8">
          {services.map((service, index) => {
            const ServiceIcon = service.icon;

            return (
              <div
                key={index}
                className={`service-block inner-box ${service.variant}`}
              >
                <div className="inner-box relative p-6 text-center transition-all duration-300">
                  <div className="icon-box mb-4 flex items-center justify-center">
                    <span className={`flex h-24 w-24 items-center justify-center ${service.iconColor}`}>
                      <ServiceIcon
                        className="h-full w-full"
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <h4 className={`mb-2 text-xl font-semibold ${service.textColor}`}>
                    <a
                      href="/classes-detail"
                      className="hover:text-red-600"
                    >
                      {service.title}
                    </a>
                  </h4>

                  <div className="text mb-4 text-sm text-gray-600">
                    {service.description}
                  </div>

                  <ServiceIcon
                    className={`pointer-events-none absolute bottom-2 right-2 h-24 w-24 opacity-10 ${service.textColor}`}
                    aria-hidden="true"
                  />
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

  defaultProps,

  render: (props) => (
    <FitnessServicesSectionComponent {...props} />
  ),
};

export default FitnessServicesSection;
