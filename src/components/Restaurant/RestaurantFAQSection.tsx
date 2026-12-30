import * as React from "react";

import {
  msg,
  EntityField,
  createSlottedItemSource,
  resolveComponentData,
  useDocument,
  YextComponentConfig,
  YextFields,
  toPuckFields,
} from "@yext/visual-editor";

import type {
  YextEntityField,
  TranslatableString,
  TranslatableRichText,
} from "@yext/visual-editor";

import {
  type PuckComponent,
  type DefaultComponentProps,
  type Slot,
} from "@puckeditor/core";

import { useTranslation } from "react-i18next";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

type RestaurantFAQMapping = {
  question: TranslatableString | TranslatableRichText;
  answer: TranslatableRichText;
};

export type RestaurantFAQCardProps = DefaultComponentProps & {
  data: {
    question: YextEntityField<TranslatableString | TranslatableRichText>;
    answer: YextEntityField<TranslatableRichText>;
  };
  question?: TranslatableString | TranslatableRichText;
  answer?: TranslatableRichText;
  field?: string;
  index?: number;
  styles: {
    questionColor: string;
    answerColor: string;
  };
  slots: Record<string, never>;
};

export type RestaurantFAQSectionProps = DefaultComponentProps & {
  data: typeof restaurantFAQsSource.value;
  heading: YextEntityField<TranslatableString>;
  styles: {
    background: "white" | "warm" | "dark";
    showHeading: boolean;
  };
  slots: {
    CardSlot: Slot;
  };
  analytics: {
    scope?: string;
  };
};

/* -------------------------------------------------------------------------- */
/* Default FAQ card values                                                    */
/* -------------------------------------------------------------------------- */

export const defaultRestaurantFAQCardData = () => ({
  type: "RestaurantFAQCard",
  props: {
    data: {
      question: {
        field: "",
        constantValue: {
          defaultValue: "What makes your restaurant special?",
        },
        constantValueEnabled: true,
      },
      answer: {
        field: "",
        constantValue: {
          defaultValue:
            "We prepare our dishes with carefully selected ingredients and a focus on quality, freshness and flavour.",
        },
        constantValueEnabled: true,
      },
    },
    styles: {
      questionColor: "#25211e",
      answerColor: "#77716b",
    },
    slots: {},
  },
});

/* -------------------------------------------------------------------------- */
/* Repeated FAQ item source                                                   */
/* -------------------------------------------------------------------------- */

export const restaurantFAQsSource = createSlottedItemSource<
  RestaurantFAQMapping,
  RestaurantFAQCardProps
>({
  label: msg("fields.restaurantFAQs", "Frequently Asked Questions"),
  itemLabel: "FAQ",
  cardName: "RestaurantFAQCard",
  defaultItemProps: defaultRestaurantFAQCardData().props,
  defaultItems: 4,

  mappingFields: {
    question: {
      type: "entityField",
      label: msg("fields.question", "Question"),
      filter: {
        types: ["type.string", "type.rich_text_v2"],
      },
    },

    answer: {
      type: "entityField",
      label: msg("fields.answer", "Answer"),
      filter: {
        types: ["type.string", "type.rich_text_v2"],
      },
    },
  },
});

/* -------------------------------------------------------------------------- */
/* FAQ card fields                                                            */
/* -------------------------------------------------------------------------- */

const restaurantFAQCardFields: YextFields<RestaurantFAQCardProps> = {
  data: {
    type: "object",
    label: msg("fields.faqContent", "FAQ Content"),
    objectFields: {
      question: {
        type: "entityField",
        label: msg("fields.question", "Question"),
        filter: {
          types: ["type.string", "type.rich_text_v2"],
        },
      },

      answer: {
        type: "entityField",
        label: msg("fields.answer", "Answer"),
        filter: {
          types: ["type.string", "type.rich_text_v2"],
        },
      },
    },
  },

  styles: {
    type: "object",
    label: msg("fields.styles", "Styles"),
    objectFields: {
      questionColor: {
        type: "text",
        label: msg("fields.questionColor", "Question Color"),
      },
      answerColor: {
        type: "text",
        label: msg("fields.answerColor", "Answer Color"),
      },
    },
  },

  slots: {
    type: "object",
    objectFields: {},
    visible: false,
  },
};

/* -------------------------------------------------------------------------- */
/* FAQ card component                                                         */
/* -------------------------------------------------------------------------- */

const RestaurantFAQCardComponent: PuckComponent<
  RestaurantFAQCardProps
> = (props) => {
  const { data, question, answer, styles, index } = props;

  const streamDocument = useDocument();
  const { i18n } = useTranslation();

  const sourceQuestion = question ?? data.question;
  const sourceAnswer = answer ?? data.answer;

  const resolvedQuestion = resolveComponentData(
    sourceQuestion,
    i18n.language,
    streamDocument,
    { output: "plainText" }
  );

  const resolvedAnswer = resolveComponentData(
    sourceAnswer,
    i18n.language,
    streamDocument,
    { output: "plainText" }
  );

  const isMappedQuestion = question !== undefined;
  const isMappedAnswer = answer !== undefined;

  return (
    <details
      key={index}
      className="group border-b border-[#e9e2dc] py-5"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-6">
        <span
          className="text-lg font-semibold leading-7 sm:text-xl"
          style={{ color: styles.questionColor }}
        >
          {isMappedQuestion ? (
            resolvedQuestion
          ) : (
            <EntityField
              displayName="FAQ Question"
              fieldId={data.question.field}
              constantValueEnabled={data.question.constantValueEnabled}
            >
              {resolvedQuestion}
            </EntityField>
          )}
        </span>

        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#bd7541] text-[#bd7541] transition-transform duration-300 group-open:rotate-45">
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
      </summary>

      <div
        className="max-w-4xl pt-4 text-base leading-8"
        style={{ color: styles.answerColor }}
      >
        {isMappedAnswer ? (
          resolvedAnswer
        ) : (
          <EntityField
            displayName="FAQ Answer"
            fieldId={data.answer.field}
            constantValueEnabled={data.answer.constantValueEnabled}
          >
            {resolvedAnswer}
          </EntityField>
        )}
      </div>
    </details>
  );
};

/* -------------------------------------------------------------------------- */
/* FAQ card configuration                                                     */
/* -------------------------------------------------------------------------- */

export const RestaurantFAQCard: YextComponentConfig<
  RestaurantFAQCardProps
> = {
  label: msg("components.restaurantFAQCard", "Restaurant FAQ Card"),

  fields: toPuckFields(restaurantFAQCardFields),

  defaultProps: defaultRestaurantFAQCardData().props,

  render: (props) => (
    <RestaurantFAQCardComponent {...props} />
  ),
};

/* -------------------------------------------------------------------------- */
/* FAQ section fields                                                         */
/* -------------------------------------------------------------------------- */

const restaurantFAQSectionFields: YextFields<RestaurantFAQSectionProps> = {
  data: restaurantFAQsSource.field as unknown as YextFields<
    RestaurantFAQSectionProps
  >["data"],

  heading: {
    type: "entityField",
    label: msg("fields.heading", "Heading"),
    filter: {
      types: ["type.string", "type.rich_text_v2"],
    },
  },

  styles: {
    type: "object",
    label: msg("fields.styles", "Styles"),
    objectFields: {
      background: {
        type: "select",
        label: msg("fields.background", "Background"),
        options: [
          { label: msg("fields.white", "White"), value: "white" },
          { label: msg("fields.warm", "Warm"), value: "warm" },
          { label: msg("fields.dark", "Dark"), value: "dark" },
        ],
      },
      showHeading: {
        type: "radio",
        label: msg("fields.showHeading", "Show Heading"),
        options: [
          { label: msg("fields.yes", "Yes"), value: true },
          { label: msg("fields.no", "No"), value: false },
        ],
      },
    },
  },

  slots: {
    type: "object",
    label: msg("fields.slots", "Slots"),
    objectFields: {
      CardSlot: {
        type: "slot",
        allow: ["RestaurantFAQCard"],
      },
    },
  },

  analytics: {
    type: "object",
    label: msg("fields.analytics", "Analytics"),
    objectFields: {
      scope: {
        type: "text",
        label: msg("fields.scope", "Scope"),
      },
    },
  },
};

/* -------------------------------------------------------------------------- */
/* Default section props                                                      */
/* -------------------------------------------------------------------------- */

export const defaultRestaurantFAQSectionProps = {
  ...restaurantFAQsSource.defaultWrapperProps,

  heading: {
    field: "",
    constantValue: {
      defaultValue: "Frequently Asked Questions",
    },
    constantValueEnabled: true,
  },

  styles: {
    background: "white" as const,
    showHeading: true,
  },

  analytics: {
    scope: "restaurantFAQSection",
  },
};

/* -------------------------------------------------------------------------- */
/* FAQ section component                                                      */
/* -------------------------------------------------------------------------- */

const RestaurantFAQSectionComponent: PuckComponent<
  RestaurantFAQSectionProps
> = ({ heading, styles, slots, analytics }) => {
  const streamDocument = useDocument();
  const { i18n } = useTranslation();

  const resolvedHeading = resolveComponentData(
    heading,
    i18n.language,
    streamDocument,
    { output: "plainText" }
  );

  const backgroundClasses = {
    white: "bg-white",
    warm: "bg-[#fff7ef]",
    dark: "bg-[#25211e]",
  };

  const headingColor =
    styles.background === "dark" ? "text-white" : "text-[#25211e]";

  return (
    <section
      className={`w-full overflow-hidden py-16 md:py-24 ${
        backgroundClasses[styles.background]
      }`}
      data-ya-scope={analytics?.scope}
    >
      <div className="mx-auto w-full max-w-screen-xl px-6 md:px-12">
        {styles.showHeading && (
          <div className="mb-10 text-center md:mb-14">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#bd7541]">
              Frequently Asked Questions
            </p>

            <h2
              className={`text-3xl font-bold leading-tight sm:text-4xl md:text-5xl ${headingColor}`}
            >
              <EntityField
                displayName="FAQ Section Heading"
                fieldId={heading.field}
                constantValueEnabled={heading.constantValueEnabled}
              >
                {resolvedHeading}
              </EntityField>
            </h2>
          </div>
        )}

        <div className="mx-auto max-w-4xl">
          <slots.CardSlot />
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* FAQ section configuration                                                  */
/* -------------------------------------------------------------------------- */

export const RestaurantFAQSection: YextComponentConfig<
  RestaurantFAQSectionProps
> = {
  label: msg(
    "components.restaurantFAQSection",
    "Restaurant FAQ Section"
  ),

  fields: toPuckFields(restaurantFAQSectionFields),

  defaultProps: defaultRestaurantFAQSectionProps,

  resolveData: (data, params) =>
    restaurantFAQsSource.populateSlots(
      data,
      params.metadata.streamDocument
    ),

  render: (props) => (
    <RestaurantFAQSectionComponent {...props} />
  ),
};

export default RestaurantFAQSection;