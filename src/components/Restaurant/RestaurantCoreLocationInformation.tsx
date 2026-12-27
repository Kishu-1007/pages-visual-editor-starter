
import {
    msg,
    EntityField,
    resolveComponentData,
    useDocument,
    YextComponentConfig,
    YextFields,
    toPuckFields,
    HoursTableAtom,
} from "@yext/visual-editor";

import type {
    YextEntityField,
    TranslatableString,
} from "@yext/visual-editor";

import type { HoursType } from "@yext/pages-components";

import {
    PuckComponent,
    type DefaultComponentProps,
} from "@puckeditor/core";

import { useTranslation } from "react-i18next";
import { Clock, ShoppingBag, MapPin, Phone, Mail, ArrowRight } from "lucide-react";



type RestaurantCoreLocationInformationData = {
    eyebrow: YextEntityField<TranslatableString>;
    heading: YextEntityField<TranslatableString>;
    orderOnlineHeading: YextEntityField<TranslatableString>;
    deliveryDescription: YextEntityField<TranslatableString>;
    orderButtonLabel: YextEntityField<TranslatableString>;
    orderButtonUrl: YextEntityField<TranslatableString>;
    findUsHeading: YextEntityField<TranslatableString>;
    address: YextEntityField<TranslatableString>;
    phone: YextEntityField<TranslatableString>;
    email: YextEntityField<TranslatableString>;
    hours: YextEntityField<HoursType>;
};

export interface RestaurantCoreLocationInformationProps
    extends DefaultComponentProps {
    data: RestaurantCoreLocationInformationData;
}

export const defaultCoreLocationInformationData: RestaurantCoreLocationInformationData = {
    eyebrow: {
        field: "",
        constantValue: { defaultValue: "Opening Hours" },
        constantValueEnabled: true,
    },
    heading: {
        field: "",
        constantValue: { defaultValue: "We're Open For You" },
        constantValueEnabled: true,
    },
    orderOnlineHeading: {
        field: "",
        constantValue: { defaultValue: "Order Online" },
        constantValueEnabled: true,
    },
    deliveryDescription: {
        field: "",
        constantValue: {
            defaultValue: "Get hot food delivered in 25 minutes",
        },
        constantValueEnabled: true,
    },
    orderButtonLabel: {
        field: "",
        constantValue: { defaultValue: "Order Now" },
        constantValueEnabled: true,
    },
    orderButtonUrl: {
        field: "",
        constantValue: { defaultValue: "#" },
        constantValueEnabled: true,
    },
    findUsHeading: {
        field: "",
        constantValue: { defaultValue: "Find Us" },
        constantValueEnabled: true,
    },
    address: {
        field: "",
        constantValue: {
            defaultValue: "42 Flavor Street, NY",
        },
        constantValueEnabled: true,
    },
    phone: {
        field: "",
        constantValue: {
            defaultValue: "+1 (800) 123-4567",
        },
        constantValueEnabled: true,
    },
    email: {
        field: "",
        constantValue: {
            defaultValue: "hello@sarabfood.com",
        },
        constantValueEnabled: true,
    },
    hours: {
        field: "hours",
        constantValue: {},
        constantValueEnabled: false,
    },
};

const locationFields: YextFields<
    RestaurantCoreLocationInformationProps
> = {
    data: {
        type: "object",
        label: msg("fields.data", "Opening Hours & Location"),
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
            orderOnlineHeading: {
                type: "entityField",
                label: msg("fields.orderOnlineHeading", "Order Online Heading"),
                filter: { types: ["type.string"] },
            },
            deliveryDescription: {
                type: "entityField",
                label: msg("fields.deliveryDescription", "Delivery Description"),
                filter: { types: ["type.string"] },
            },
            orderButtonLabel: {
                type: "entityField",
                label: msg("fields.orderButtonLabel", "Order Button Label"),
                filter: { types: ["type.string"] },
            },
            orderButtonUrl: {
                type: "entityField",
                label: msg("fields.orderButtonUrl", "Order Button URL"),
                filter: { types: ["type.string"] },
            },
            findUsHeading: {
                type: "entityField",
                label: msg("fields.findUsHeading", "Find Us Heading"),
                filter: { types: ["type.string"] },
            },
            address: {
                type: "entityField",
                label: msg("fields.address", "Address"),
                filter: { types: ["type.string"] },
            },
            phone: {
                type: "entityField",
                label: msg("fields.phone", "Phone"),
                filter: { types: ["type.string"] },
            },
            email: {
                type: "entityField",
                label: msg("fields.email", "Email"),
                filter: { types: ["type.string"] },
            },
            hours: {
                type: "entityField",
                label: msg("fields.hours", "Opening Hours"),
                filter: { types: ["type.hours"] },
            },
        },
    },
};

const RestaurantCoreLocationInformationComponent: PuckComponent<
    RestaurantCoreLocationInformationProps
> = ({ data, analytics }) => {
    const streamDocument = useDocument();
    const { i18n } = useTranslation();

    const locationData = {
        ...defaultCoreLocationInformationData,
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

    const hours = resolveComponentData(
        locationData.hours,
        i18n.language,
        streamDocument
    );

    const phone = resolveText(locationData.phone);
    const email = resolveText(locationData.email);

    return (
        <section
            className="bg-[#fffaf5] py-20 md:py-24"
            data-ya-scope={analytics?.scope}
        >
            <div className="mx-auto max-w-screen-xl px-6 md:px-12">

                {/* Section heading */}
                <header className="mb-12 text-center">
                    <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#bd7541]">
                        <EntityField
                            displayName="Opening Hours"
                            fieldId={locationData.eyebrow.field}
                            constantValueEnabled={locationData.eyebrow.constantValueEnabled}
                        >
                            {resolveText(locationData.eyebrow)}
                        </EntityField>
                    </p>

                    <h2 className="text-3xl font-bold tracking-tight text-[#25211e] md:text-5xl">
                        <EntityField
                            displayName="Heading"
                            fieldId={locationData.heading.field}
                            constantValueEnabled={locationData.heading.constantValueEnabled}
                        >
                            {resolveText(locationData.heading)}
                        </EntityField>
                    </h2>
                </header>

                {/* Opening hours and restaurant information */}

                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">

                    {/* Opening Hours - Column 1 */}
                    <div className="h-full rounded-2xl border border-[#eee5dc] bg-white p-6 shadow-sm md:p-8">
                        <div className="mb-7 flex items-center gap-3">
                            <span className="h-px flex-1 bg-[#eee5dc]" />
                            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#bd7541]">
                                Our Schedule
                            </span>
                            <span className="h-px flex-1 bg-[#eee5dc]" />
                        </div>

                        <EntityField
                            displayName="Opening Hours"
                            fieldId={locationData.hours.field}
                            constantValueEnabled={locationData.hours.constantValueEnabled}
                        >
                            <HoursTableAtom
                                hours={hours ?? {}}
                                startOfWeek="monday"
                                collapseDays={false}
                                className="w-full"
                            />
                        </EntityField>
                    </div>

                    {/* Order Online - Column 2 */}
                    <div className="h-full rounded-2xl bg-[#29231f] p-8 text-white md:p-10">
                        <ShoppingBag className="h-6 w-6 text-[#bd7541]" />
                        <h3 className="mb-4 text-2xl font-bold">
                            <EntityField
                                displayName="Order Online Heading"
                                fieldId={locationData.orderOnlineHeading.field}
                                constantValueEnabled={locationData.orderOnlineHeading.constantValueEnabled}
                            >
                                {resolveText(locationData.orderOnlineHeading)}
                            </EntityField>
                        </h3>

                        <p className="mb-7 leading-7 text-white/75">
                            <EntityField
                                displayName="Delivery Description"
                                fieldId={locationData.deliveryDescription.field}
                                constantValueEnabled={locationData.deliveryDescription.constantValueEnabled}
                            >
                                {resolveText(locationData.deliveryDescription)}
                            </EntityField>
                        </p>

                        <EntityField
                            displayName="Order Button URL"
                            fieldId={locationData.orderButtonUrl.field}
                            constantValueEnabled={locationData.orderButtonUrl.constantValueEnabled}
                        >
                            <a
                                href={resolveText(locationData.orderButtonUrl)}
                                className="inline-flex items-center rounded-full bg-[#bd7541] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#a96132]"
                            >
                                <EntityField
                                    displayName="Order Button Label"
                                    fieldId={locationData.orderButtonLabel.field}
                                    constantValueEnabled={locationData.orderButtonLabel.constantValueEnabled}
                                >
                                    {resolveText(locationData.orderButtonLabel)}
                                </EntityField>
                            </a>
                        </EntityField>
                    </div>

                    {/* Find Us - Column 3 */}
                    <div className="h-full rounded-2xl border border-[#eee5dc] bg-white p-8 shadow-sm md:p-10">
                        <h3 className="mb-6 text-2xl font-bold text-[#25211e]">
                            <EntityField
                                displayName="Find Us Heading"
                                fieldId={locationData.findUsHeading.field}
                                constantValueEnabled={locationData.findUsHeading.constantValueEnabled}
                            >
                                {resolveText(locationData.findUsHeading)}
                            </EntityField>
                        </h3>

                        <div className="space-y-6 text-[#77716b]">

  <div className="flex items-start gap-3">
    <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#bd7541]" />
    <div>
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#bd7541]">
        Address
      </p>
      <EntityField
                                    displayName="Address"
                                    fieldId={locationData.address.field}
                                    constantValueEnabled={locationData.address.constantValueEnabled}
                                >
                                    {resolveText(locationData.address)}
                                </EntityField>
    </div>
  </div>

  <div className="flex items-start gap-3">
    <Phone className="mt-1 h-5 w-5 shrink-0 text-[#bd7541]" />
    <div>
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#bd7541]">
        Phone
      </p>
      <EntityField
                                    displayName="Phone"
                                    fieldId={locationData.phone.field}
                                    constantValueEnabled={locationData.phone.constantValueEnabled}
                                >
                                    <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>
                                        {phone}
                                    </a>
                                </EntityField>
    </div>
  </div>

  <div className="flex items-start gap-3">
    <Mail className="mt-1 h-5 w-5 shrink-0 text-[#bd7541]" />
    <div>
      <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#bd7541]">
        Email
      </p>
        <EntityField
                                    displayName="Email"
                                    fieldId={locationData.email.field}
                                    constantValueEnabled={locationData.email.constantValueEnabled}
                                >
                                    <a href={`mailto:${email}`}>
                                        {email}
                                    </a>
                                </EntityField>
    </div>
  </div>

</div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export const RestaurantCoreLocationInformation: YextComponentConfig<
    RestaurantCoreLocationInformationProps
> = {
    label: msg(
        "components.restaurantCoreLocationInformation",
        "Restaurant Core Location Information"
    ),

    fields: toPuckFields(locationFields),

    defaultProps: {
        data: defaultCoreLocationInformationData,
        analytics: {
            scope: "restaurantCoreLocationInformation",
        },
    },

    render: (props) => (
        <RestaurantCoreLocationInformationComponent {...props} />
    ),
};

export default RestaurantCoreLocationInformation;
