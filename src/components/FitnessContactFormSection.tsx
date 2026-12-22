
import * as React from "react";

import {
  EntityField,
  msg,
  resolveComponentData,
  useDocument,
  YextComponentConfig,
  YextFields,
} from "@yext/visual-editor";

import type {
  YextEntityField,
  TranslatableString,
} from "@yext/visual-editor";

import {
  PuckComponent,
  type DefaultComponentProps,
} from "@puckeditor/core";

import { useTranslation } from "react-i18next";

type ContactFormSectionData = {
  eyebrow: YextEntityField<TranslatableString>;
  heading: YextEntityField<TranslatableString>;
  description: YextEntityField<TranslatableString>;
  namePlaceholder: YextEntityField<TranslatableString>;
  emailPlaceholder: YextEntityField<TranslatableString>;
  subjectPlaceholder: YextEntityField<TranslatableString>;
  messagePlaceholder: YextEntityField<TranslatableString>;
  submitLabel: YextEntityField<TranslatableString>;
  formAction: YextEntityField<TranslatableString>;
};

export interface FitnessContactFormSectionProps
  extends DefaultComponentProps {
  data: ContactFormSectionData;
}

export const defaultContactFormData: ContactFormSectionData = {
  eyebrow: {
    field: "",
    constantValue: { defaultValue: "Contact Now" },
    constantValueEnabled: true,
  },
  heading: {
    field: "",
    constantValue: { defaultValue: "Ask Us\nAnything" },
    constantValueEnabled: true,
  },
  description: {
    field: "",
    constantValue: {
      defaultValue:
        "Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups.",
    },
    constantValueEnabled: true,
  },
  namePlaceholder: {
    field: "",
    constantValue: { defaultValue: "Name" },
    constantValueEnabled: true,
  },
  emailPlaceholder: {
    field: "",
    constantValue: { defaultValue: "Email" },
    constantValueEnabled: true,
  },
  subjectPlaceholder: {
    field: "",
    constantValue: { defaultValue: "Subject" },
    constantValueEnabled: true,
  },
  messagePlaceholder: {
    field: "",
    constantValue: { defaultValue: "Your Message write here" },
    constantValueEnabled: true,
  },
  submitLabel: {
    field: "",
    constantValue: { defaultValue: "SEND MESSAGE" },
    constantValueEnabled: true,
  },
  formAction: {
    field: "",
    constantValue: { defaultValue: "" },
    constantValueEnabled: true,
  },
};

const contactFormFields: YextFields<FitnessContactFormSectionProps> = {
  data: {
    type: "object",
    label: msg("fields.data", "Contact Form Content"),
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
      namePlaceholder: {
        type: "entityField",
        label: msg("fields.namePlaceholder", "Name Placeholder"),
        filter: { types: ["type.string"] },
      },
      emailPlaceholder: {
        type: "entityField",
        label: msg("fields.emailPlaceholder", "Email Placeholder"),
        filter: { types: ["type.string"] },
      },
      subjectPlaceholder: {
        type: "entityField",
        label: msg("fields.subjectPlaceholder", "Subject Placeholder"),
        filter: { types: ["type.string"] },
      },
      messagePlaceholder: {
        type: "entityField",
        label: msg("fields.messagePlaceholder", "Message Placeholder"),
        filter: { types: ["type.string"] },
      },
      submitLabel: {
        type: "entityField",
        label: msg("fields.submitLabel", "Submit Button Text"),
        filter: { types: ["type.string"] },
      },
      formAction: {
        type: "entityField",
        label: msg("fields.formAction", "Form Submission URL"),
        filter: { types: ["type.string"] },
      },
    },
  },
};

const FitnessContactFormSectionComponent: PuckComponent<
  FitnessContactFormSectionProps
> = ({ data, analytics }) => {
  const document = useDocument();
  const { i18n } = useTranslation();

  const contactData: ContactFormSectionData = {
    ...defaultContactFormData,
    ...(data ?? {}),
  };

  const resolveText = (
    field: YextEntityField<TranslatableString>
  ): string =>
    resolveComponentData(
      field,
      i18n.language,
      document,
      { output: "plainText" }
    );

  const eyebrow = resolveText(contactData.eyebrow);
  const heading = resolveText(contactData.heading);
  const description = resolveText(contactData.description);
  const namePlaceholder = resolveText(contactData.namePlaceholder);
  const emailPlaceholder = resolveText(contactData.emailPlaceholder);
  const subjectPlaceholder = resolveText(contactData.subjectPlaceholder);
  const messagePlaceholder = resolveText(contactData.messagePlaceholder);
  const submitLabel = resolveText(contactData.submitLabel);
  const formAction = resolveText(contactData.formAction).trim();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    // No submission service is configured until a real endpoint is supplied.
    if (!formAction) {
      event.preventDefault();
    }
  };

  return (
    <section
      className="contact-form-section relative pt-12 pb-8"
      data-ya-scope={analytics?.scope}
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-12">
        <div className="flex flex-col gap-12 lg:flex-row">
          {/* Title Column */}
          <div className="title-column mb-10 w-full lg:w-1/3">
            <div className="inner-column space-y-6">
              <div className="sec-title mb-5">
                <p className="text-[#ff0000] font-medium uppercase tracking-wide">
                  <EntityField
                    displayName="Eyebrow"
                    fieldId={contactData.eyebrow.field}
                    constantValueEnabled={contactData.eyebrow.constantValueEnabled}
                  >
                    {eyebrow}
                  </EntityField>
                </p>

                <h2 className="whitespace-pre-line text-3xl font-bold leading-snug">
                  <EntityField
                    displayName="Heading"
                    fieldId={contactData.heading.field}
                    constantValueEnabled={contactData.heading.constantValueEnabled}
                  >
                    {heading}
                  </EntityField>
                </h2>
              </div>

              <p className="text-[17px] leading-[1.7] text-gray-600 font-roboto">
                <EntityField
                  displayName="Description"
                  fieldId={contactData.description.field}
                  constantValueEnabled={contactData.description.constantValueEnabled}
                >
                  {description}
                </EntityField>
              </p>
            </div>
          </div>

          {/* Form Column */}
          <div className="form-column mb-10 w-full lg:w-2/3">
            <div className="inner-column">
              <form
                method="post"
                action={formAction || undefined}
                onSubmit={handleSubmit}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <EntityField
                    displayName="Name Placeholder"
                    fieldId={contactData.namePlaceholder.field}
                    constantValueEnabled={contactData.namePlaceholder.constantValueEnabled}
                  >
                    <input
                      type="text"
                      name="username"
                      placeholder={namePlaceholder}
                      aria-label={namePlaceholder}
                      required
                      className="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </EntityField>

                  <EntityField
                    displayName="Email Placeholder"
                    fieldId={contactData.emailPlaceholder.field}
                    constantValueEnabled={contactData.emailPlaceholder.constantValueEnabled}
                  >
                    <input
                      type="email"
                      name="email"
                      placeholder={emailPlaceholder}
                      aria-label={emailPlaceholder}
                      required
                      className="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </EntityField>
                </div>

                <EntityField
                  displayName="Subject Placeholder"
                  fieldId={contactData.subjectPlaceholder.field}
                  constantValueEnabled={contactData.subjectPlaceholder.constantValueEnabled}
                >
                  <input
                    type="text"
                    name="subject"
                    placeholder={subjectPlaceholder}
                    aria-label={subjectPlaceholder}
                    required
                    className="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </EntityField>

                <EntityField
                  displayName="Message Placeholder"
                  fieldId={contactData.messagePlaceholder.field}
                  constantValueEnabled={contactData.messagePlaceholder.constantValueEnabled}
                >
                  <textarea
                    name="message"
                    placeholder={messagePlaceholder}
                    aria-label={messagePlaceholder}
                    rows={5}
                    className="w-full rounded-md border border-gray-300 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                  />
                </EntityField>

                <span className="btn-three-outer">
                  <button
                    type="submit"
                    name="submit-form"
                    className="btn-style-three"
                    disabled={!formAction}
                    aria-disabled={!formAction}
                    title={
                      formAction
                        ? undefined
                        : "Configure a form submission URL to enable submission"
                    }
                  >
                    <span className="txt">
                      <EntityField
                        displayName="Submit Button Text"
                        fieldId={contactData.submitLabel.field}
                        constantValueEnabled={contactData.submitLabel.constantValueEnabled}
                      >
                        {submitLabel}
                      </EntityField>
                    </span>
                  </button>
                </span>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const FitnessContactFormSection: YextComponentConfig<
  FitnessContactFormSectionProps
> = {
  label: msg("components.fitnessContactFormSection", "Contact Form Section"),
  fields: contactFormFields,
  defaultProps: {
    data: defaultContactFormData,
    analytics: {
      scope: "fitnessContactFormSection",
    },
  },
  render: (props) => (
    <FitnessContactFormSectionComponent {...props} />
  ),
};

export default FitnessContactFormSection;
