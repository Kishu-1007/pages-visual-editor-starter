
import * as React from "react";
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
import {
  UserGroupIcon,
  FunnelIcon,
} from "@heroicons/react/24/outline";

export interface FitnessAboutSectionProps extends DefaultComponentProps {
  eyebrow: string;
  heading: string;
  highlightedText: string;
  description: string;
  firstFeatureTitle: string;
  firstFeatureDescription: string;
  secondFeatureTitle: string;
  secondFeatureDescription: string;
  imageUrl: string;
  imageAlt: string;
}

const aboutFields: YextFields<FitnessAboutSectionProps> = {
  eyebrow: {
    type: "text",
    label: msg("fields.eyebrow", "Eyebrow"),
  },
  heading: {
    type: "text",
    label: msg("fields.heading", "Heading"),
  },
  highlightedText: {
    type: "text",
    label: msg("fields.highlightedText", "Highlighted Text"),
  },
  description: {
    type: "text",
    label: msg("fields.description", "Description"),
  },
  firstFeatureTitle: {
    type: "text",
    label: msg("fields.firstFeatureTitle", "First Feature Title"),
  },
  firstFeatureDescription: {
    type: "text",
    label: msg("fields.firstFeatureDescription", "First Feature Description"),
  },
  secondFeatureTitle: {
    type: "text",
    label: msg("fields.secondFeatureTitle", "Second Feature Title"),
  },
  secondFeatureDescription: {
    type: "text",
    label: msg("fields.secondFeatureDescription", "Second Feature Description"),
  },
  imageUrl: {
    type: "text",
    label: msg("fields.imageUrl", "Image URL"),
  },
  imageAlt: {
    type: "text",
    label: msg("fields.imageAlt", "Image Alt Text"),
  },
};

const FitnessAboutSectionComponent: PuckComponent<
  FitnessAboutSectionProps
> = ({
  eyebrow,
  heading,
  highlightedText,
  description,
  firstFeatureTitle,
  firstFeatureDescription,
  secondFeatureTitle,
  secondFeatureDescription,
  imageUrl,
  imageAlt,
  analytics,
}) => {
  return (
    <main className="bg-white" data-ya-scope={analytics?.scope}>
      <section className="py-16">
        <div className="mx-auto max-w-screen-xl px-8 md:px-12">
          <div className="flex flex-col items-start gap-10 lg:flex-row">

            {/* Content Column */}
            <div className="w-full lg:w-1/2">
              <div className="mb-4">
                <div className="mb-2 text-lg font-semibold uppercase tracking-widest text-[#ff0000]">
                  {eyebrow}
                </div>

                <h2 className="text-4xl font-bold uppercase leading-tight tracking-widest text-gray-900 sm:text-4xl md:text-5xl">
                  {heading}
                </h2>
              </div>

              <p className="mb-4 whitespace-pre-line text-lg leading-relaxed text-[#ff0000]">
                {highlightedText}
              </p>

              <p className="mb-6 leading-relaxed text-gray-700">
                {description}
              </p>

              {/* First Feature */}
              <div className="mb-10 flex items-start gap-4">
                <UserGroupIcon
                  className="h-8 w-8 shrink-0 text-[#ff0000]"
                  aria-hidden="true"
                />
                <div>
                  <strong className="mb-1 block text-lg font-semibold text-gray-900">
                    {firstFeatureTitle}
                  </strong>
                  <p className="leading-relaxed text-gray-600">
                    {firstFeatureDescription}
                  </p>
                </div>
              </div>

              {/* Second Feature */}
              <div className="flex items-start gap-4">
                <FunnelIcon
                  className="h-8 w-8 shrink-0 text-[#ff0000]"
                  aria-hidden="true"
                />
                <div>
                  <strong className="mb-1 block text-lg font-semibold text-gray-900">
                    {secondFeatureTitle}
                  </strong>
                  <p className="leading-relaxed text-gray-600">
                    {secondFeatureDescription}
                  </p>
                </div>
              </div>
            </div>

            {/* Image Column */}
            <div className="w-full lg:w-1/2 relative animate-fade-in-right transition-opacity duration-700 animate-pulse">
              <div className="mb-6">
                {imageUrl && (
                  <img
                    src={imageUrl}
                    alt={imageAlt}
                    className="h-auto w-full rounded-lg shadow-lg"
                  />
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </main>
  );
};

export const FitnessAboutSection: YextComponentConfig<
  FitnessAboutSectionProps
> = {
  label: msg("components.fitnessAboutSection", "Fitness About Section"),

  fields: toPuckFields(aboutFields),

  defaultProps: {
    eyebrow: "Fitness All About",
    heading: "What is Functional",
    highlightedText:
      "Kick your feet up! With a gym designed around you,\nwe think you’ll love it here.",
    description:
      "Our state of the art gyms provide you with a great place to work out in, whether you are there to burn off some calories or are training for something more specific. Why not visit your nearest Gym Center and take a look? We’re here to help you!",
    firstFeatureTitle: "Free Fitness Training",
    firstFeatureDescription:
      "Train with the best experts in bodybuilding field.",
    secondFeatureTitle: "Cardio and Strength",
    secondFeatureDescription:
      "Our personal trainers will help you find a perfect workout.",
    imageUrl:
      "https://expert-themes.com/html/gym/images/resource/about-1.png",
    imageAlt: "About Gym",
    analytics: {
      scope: "fitnessAboutSection",
    },
  },

  render: (props) => (
    <FitnessAboutSectionComponent {...props} />
  ),
};

export default FitnessAboutSection;
