import * as React from "react";

import {
  msg,
  EntityField,
  Image,
  resolveComponentData,
  useDocument,
  YextComponentConfig,
  YextFields,
  toPuckFields,
} from "@yext/visual-editor";

import type {
  YextEntityField,
  TranslatableString,
  TranslatableAssetImage,
} from "@yext/visual-editor";

import type {
  ImageType,
  ComplexImageType,
} from "@yext/pages-components";

import {
  PuckComponent,
  type DefaultComponentProps,
} from "@puckeditor/core";

import { useTranslation } from "react-i18next";

import {
  ArrowRightIcon,
  ClockIcon,
  TagIcon,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

type RestaurantOfferImage =
  | ImageType
  | ComplexImageType
  | TranslatableAssetImage;

type RestaurantSpecialOffersData = {
  eyebrow: YextEntityField<TranslatableString>;
  heading: YextEntityField<TranslatableString>;
  productName: YextEntityField<TranslatableString>;
  description: YextEntityField<TranslatableString>;

  discountLabel: YextEntityField<TranslatableString>;
  originalPrice: YextEntityField<TranslatableString>;
  offerPrice: YextEntityField<TranslatableString>;

  countdownEnd: YextEntityField<TranslatableString>;

  ctaLabel: YextEntityField<TranslatableString>;
  ctaUrl: YextEntityField<TranslatableString>;

  offerImage: YextEntityField<RestaurantOfferImage>;
};

export interface RestaurantSpecialOffersSectionProps
  extends DefaultComponentProps {
  data: RestaurantSpecialOffersData;
}

/* -------------------------------------------------------------------------- */
/* Default content                                                            */
/* -------------------------------------------------------------------------- */

export const defaultRestaurantSpecialOffersData: RestaurantSpecialOffersData = {
  eyebrow: {
    field: "",
    constantValue: { defaultValue: "Limited Time Offer" },
    constantValueEnabled: true,
  },

  heading: {
    field: "",
    constantValue: { defaultValue: "Get 30% Off" },
    constantValueEnabled: true,
  },

  productName: {
    field: "",
    constantValue: { defaultValue: "Our Signature Burger Meal" },
    constantValueEnabled: true,
  },

  description: {
    field: "",
    constantValue: {
      defaultValue:
        "Don't miss our weekend special - grab our award-winning signature burger combo with loaded fries and a premium shake at an unbeatable price.",
    },
    constantValueEnabled: true,
  },

  discountLabel: {
    field: "",
    constantValue: { defaultValue: "30% OFF" },
    constantValueEnabled: true,
  },

  originalPrice: {
    field: "",
    constantValue: { defaultValue: "$24.99" },
    constantValueEnabled: true,
  },

  offerPrice: {
    field: "",
    constantValue: { defaultValue: "$17.49" },
    constantValueEnabled: true,
  },

  countdownEnd: {
    field: "",
    constantValue: {
      defaultValue: "2027-01-31T23:59:59+05:30",
    },
    constantValueEnabled: true,
  },

  ctaLabel: {
    field: "",
    constantValue: { defaultValue: "Grab the Deal" },
    constantValueEnabled: true,
  },

  ctaUrl: {
    field: "",
    constantValue: { defaultValue: "#menu" },
    constantValueEnabled: true,
  },

  offerImage: {
    field: "",
    constantValue: {
      url: "https://preview.themewagon.com/sarab/img/off-img.jpg",
      width: 900,
      height: 900,
      alternateText: "Signature burger meal special offer",
    },
    constantValueEnabled: true,
  },
};

/* -------------------------------------------------------------------------- */
/* Yext Visual Editor fields                                                   */
/* -------------------------------------------------------------------------- */

const specialOffersFields: YextFields<
  RestaurantSpecialOffersSectionProps
> = {
  data: {
    type: "object",
    label: msg(
      "fields.specialOffersContent",
      "Special Offers Content"
    ),

    objectFields: {
      eyebrow: {
        type: "entityField",
        label: msg("fields.eyebrow", "Eyebrow"),
        filter: { types: ["type.string"] },
      },

      heading: {
        type: "entityField",
        label: msg("fields.heading", "Offer Heading"),
        filter: { types: ["type.string"] },
      },

      productName: {
        type: "entityField",
        label: msg("fields.productName", "Offer Product Name"),
        filter: { types: ["type.string"] },
      },

      description: {
        type: "entityField",
        label: msg("fields.description", "Offer Description"),
        filter: { types: ["type.string"] },
      },

      discountLabel: {
        type: "entityField",
        label: msg("fields.discountLabel", "Discount Label"),
        filter: { types: ["type.string"] },
      },

      originalPrice: {
        type: "entityField",
        label: msg("fields.originalPrice", "Original Price"),
        filter: { types: ["type.string"] },
      },

      offerPrice: {
        type: "entityField",
        label: msg("fields.offerPrice", "Offer Price"),
        filter: { types: ["type.string"] },
      },

      countdownEnd: {
        type: "entityField",
        label: msg("fields.countdownEnd", "Countdown End Date"),
        filter: { types: ["type.string"] },
      },

      ctaLabel: {
        type: "entityField",
        label: msg("fields.ctaLabel", "CTA Label"),
        filter: { types: ["type.string"] },
      },

      ctaUrl: {
        type: "entityField",
        label: msg("fields.ctaUrl", "CTA URL"),
        filter: { types: ["type.string"] },
      },

      offerImage: {
        type: "entityField",
        label: msg("fields.offerImage", "Offer Image"),
        filter: { types: ["type.image"] },
      },
    },
  },
};

/* -------------------------------------------------------------------------- */
/* Countdown                                                                  */
/* -------------------------------------------------------------------------- */

type CountdownValues = {
  hours: string;
  minutes: string;
  seconds: string;
};

const getCountdownValues = (endDate: string): CountdownValues => {
  const endTime = Date.parse(endDate);

  if (!Number.isFinite(endTime)) {
    return {
      hours: "00",
      minutes: "00",
      seconds: "00",
    };
  }

  const remainingSeconds = Math.max(
    0,
    Math.floor((endTime - Date.now()) / 1000)
  );

  return {
    hours: String(
      Math.floor(remainingSeconds / 3600) % 24
    ).padStart(2, "0"),

    minutes: String(
      Math.floor((remainingSeconds % 3600) / 60)
    ).padStart(2, "0"),

    seconds: String(
      remainingSeconds % 60
    ).padStart(2, "0"),
  };
};

/* -------------------------------------------------------------------------- */
/* Component renderer                                                         */
/* -------------------------------------------------------------------------- */

const RestaurantSpecialOffersSectionComponent: PuckComponent<
  RestaurantSpecialOffersSectionProps
> = ({ data, analytics }) => {
  const streamDocument = useDocument();
  const { i18n } = useTranslation();

  const offerData: RestaurantSpecialOffersData = {
    ...defaultRestaurantSpecialOffersData,
    ...(data ?? {}),
  };

  const resolveText = (
    field: YextEntityField<TranslatableString>
  ): string =>
    resolveComponentData(
      field,
      i18n.language,
      streamDocument,
      { output: "plainText" }
    );

  const eyebrow = resolveText(offerData.eyebrow);
  const heading = resolveText(offerData.heading);
  const productName = resolveText(offerData.productName);
  const description = resolveText(offerData.description);
  const discountLabel = resolveText(offerData.discountLabel);
  const originalPrice = resolveText(offerData.originalPrice);
  const offerPrice = resolveText(offerData.offerPrice);
  const countdownEnd = resolveText(offerData.countdownEnd);
  const ctaLabel = resolveText(offerData.ctaLabel);
  const ctaUrl = resolveText(offerData.ctaUrl);

  const offerImage = resolveComponentData(
    offerData.offerImage,
    i18n.language,
    streamDocument
  );

  const getRemainingTime = React.useCallback(
    () => getCountdownValues(countdownEnd),
    [countdownEnd]
  );

  const [countdown, setCountdown] = React.useState<CountdownValues>(
    getRemainingTime
  );

  React.useEffect(() => {
    setCountdown(getRemainingTime());

    const interval = setInterval(() => {
      setCountdown(getRemainingTime());
    }, 1000);

    return () => clearInterval(interval);
  }, [getRemainingTime]);

  const countdownEndTime = Date.parse(countdownEnd);

  const countdownEndLabel = Number.isFinite(countdownEndTime)
    ? new Date(countdownEndTime).toLocaleDateString(i18n.language, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : countdownEnd;

  return (
    <section
      className="w-full overflow-hidden bg-[#25211e] text-white"
      data-ya-scope={analytics?.scope}
    >
      <div className="mx-auto max-w-screen-xl px-6 md:px-12">
        <div className="relative overflow-hidden rounded-3xl bg-[#25211e] text-white shadow-xl">

          <div className="grid w-full grid-cols-1 lg:grid-cols-2">

            {/* Offer content */}
            <div className="flex flex-col justify-center px-6 py-14 sm:px-12 lg:px-16 xl:px-24">

              {/* Offer eyebrow */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#bd7541]/50 bg-[#bd7541]/15 px-4 py-2 text-sm font-bold uppercase tracking-wider text-[#e5a36f]">
                <TagIcon
                  className="h-4 w-4"
                  aria-hidden="true"
                />

                <EntityField
                  displayName="Offer Eyebrow"
                  fieldId={offerData.eyebrow.field}
                  constantValueEnabled={offerData.eyebrow.constantValueEnabled}
                >
                  {eyebrow}
                </EntityField>
              </div>

              {/* Main heading */}
              <h2 className="mb-3 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                <EntityField
                  displayName="Offer Heading"
                  fieldId={offerData.heading.field}
                  constantValueEnabled={offerData.heading.constantValueEnabled}
                >
                  {heading}
                </EntityField>
              </h2>

              <h3 className="mb-6 text-2xl font-bold leading-snug text-[#e5a36f] sm:text-3xl">
                <EntityField
                  displayName="Offer Product Name"
                  fieldId={offerData.productName.field}
                  constantValueEnabled={offerData.productName.constantValueEnabled}
                >
                  {productName}
                </EntityField>
              </h3>

              {/* Description */}
              <p className="mb-8 max-w-xl text-base leading-8 text-[#d0c7bf]">
                <EntityField
                  displayName="Offer Description"
                  fieldId={offerData.description.field}
                  constantValueEnabled={offerData.description.constantValueEnabled}
                >
                  {description}
                </EntityField>
              </p>

              {/* Countdown */}
              <div className="mb-8">
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#e5a36f]">
                  <ClockIcon
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                  Offer ends in
                </div>

                <div className="flex max-w-sm gap-3">
                  {(
                    [
                      ["hours", "Hours"],
                      ["minutes", "Minutes"],
                      ["seconds", "Seconds"],
                    ] as const
                  ).map(([unit, label]) => (
                    <div
                      key={unit}
                      className="flex min-w-0 flex-1 flex-col items-center rounded-xl border border-white/10 bg-white/5 px-3 py-4"
                    >
                      <span className="text-3xl font-extrabold tabular-nums sm:text-4xl">
                        {countdown[unit]}
                      </span>

                      <span className="mt-2 text-xs font-medium uppercase tracking-wider text-[#bdb3aa]">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-3 text-xs text-[#a99e94]">
                  Offer ends: {countdownEndLabel}
                </p>

                <div className="sr-only">
                  <EntityField
                    displayName="Countdown End Date"
                    fieldId={offerData.countdownEnd.field}
                    constantValueEnabled={offerData.countdownEnd.constantValueEnabled}
                  >
                    {countdownEnd}
                  </EntityField>
                </div>
              </div>

              {/* Price and discount */}
              <div className="mb-8 flex flex-wrap items-center gap-4">
                <span className="rounded-full bg-[#bd7541] px-4 py-2 text-sm font-extrabold tracking-wide text-white">
                  <EntityField
                    displayName="Discount Label"
                    fieldId={offerData.discountLabel.field}
                    constantValueEnabled={offerData.discountLabel.constantValueEnabled}
                  >
                    {discountLabel}
                  </EntityField>
                </span>

                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-[#e5a36f]">
                    <EntityField
                      displayName="Offer Price"
                      fieldId={offerData.offerPrice.field}
                      constantValueEnabled={offerData.offerPrice.constantValueEnabled}
                    >
                      {offerPrice}
                    </EntityField>
                  </span>

                  <span className="text-lg text-[#a99e94] line-through">
                    <EntityField
                      displayName="Original Price"
                      fieldId={offerData.originalPrice.field}
                      constantValueEnabled={offerData.originalPrice.constantValueEnabled}
                    >
                      {originalPrice}
                    </EntityField>
                  </span>
                </div>
              </div>

              {/* CTA */}
              <EntityField
                displayName="Offer CTA URL"
                fieldId={offerData.ctaUrl.field}
                constantValueEnabled={offerData.ctaUrl.constantValueEnabled}
              >
                <a
                  href={ctaUrl || "#"}
                  className="inline-flex items-center gap-3 rounded-full bg-[#bd7541] px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-[#a96132] focus:outline-none focus:ring-2 focus:ring-[#e5a36f] focus:ring-offset-2 focus:ring-offset-[#25211e]"
                >
                  <EntityField
                    displayName="Offer CTA Label"
                    fieldId={offerData.ctaLabel.field}
                    constantValueEnabled={offerData.ctaLabel.constantValueEnabled}
                  >
                    {ctaLabel}
                  </EntityField>

                  <ArrowRightIcon
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </a>
              </EntityField>
            </div>

            {/* Promotional image */}
            <div className="relative min-h-[360px] overflow-hidden sm:min-h-[480px] lg:min-h-[620px]">

              <div className="absolute inset-0 bg-gradient-to-r from-[#25211e] via-transparent to-transparent lg:z-10" />

              <EntityField
                displayName="Special Offer Image"
                fieldId={offerData.offerImage.field}
                constantValueEnabled={offerData.offerImage.constantValueEnabled}
              >
                {offerImage ? (
                  <Image
                    image={offerImage}
                    aspectRatio={1}
                    className="h-full w-full"
                    imageFillType="fill"
                  />
                ) : (
                  <div className="h-full min-h-[340px] w-full bg-[#3b3028]" />
                )}
              </EntityField>

              {/* Image discount badge */}
              <div className="absolute right-6 top-6 z-20 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#bd7541] text-center text-white shadow-xl sm:right-10 sm:top-10 sm:h-28 sm:w-28">
                <span className="text-3xl font-extrabold leading-none">
                  30%
                </span>
                <span className="mt-1 text-xs font-bold uppercase tracking-wider">
                  OFF
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* Yext Visual Editor component configuration                                 */
/* -------------------------------------------------------------------------- */

export const RestaurantSpecialOffersSection: YextComponentConfig<
  RestaurantSpecialOffersSectionProps
> = {
  label: msg(
    "components.restaurantSpecialOffersSection",
    "Restaurant Special Offers Section"
  ),

  fields: toPuckFields(specialOffersFields),

  defaultProps: {
    data: defaultRestaurantSpecialOffersData,
    analytics: {
      scope: "restaurantSpecialOffersSection",
    },
  },

  render: (props) => (
    <RestaurantSpecialOffersSectionComponent {...props} />
  ),
};

export default RestaurantSpecialOffersSection;