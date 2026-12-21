
import * as React from "react";
import { PuckComponent, type DefaultComponentProps } from "@puckeditor/core";
import {
  EntityField,
  msg,
  resolveComponentData,
  useDocument,
  type YextComponentConfig,
  type YextEntityField,
  type YextFields,
  type TranslatableString,
} from "@yext/visual-editor";
import { Image, type ImageType } from "@yext/pages-components";
import { useTranslation } from "react-i18next";
import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeOpenIcon,
} from "@heroicons/react/24/outline";

type ContactMapData = {
  mapEmbedUrl: YextEntityField<TranslatableString>;
  image: YextEntityField<ImageType>;
  location: YextEntityField<TranslatableString>;
  phone: YextEntityField<TranslatableString>;
  email: YextEntityField<TranslatableString>;
};

export interface FitnessContactMapSectionProps
  extends DefaultComponentProps {
  data: ContactMapData;
}

const defaultContactMapData: ContactMapData = {
  mapEmbedUrl: {
    field: "",
    constantValue: {
      defaultValue:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25216.765666144616!2d144.9456413371385!3d-37.8112271492458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642b8c21cb29b%3A0x1c045678462e3510!2sMelbourne%20VIC%203000%2C%20Australia!5e0!3m2!1sen!2s!4v1598513355690!5m2!1sen!2s",
    },
    constantValueEnabled: true,
  },

  image: {
    field: "",
    constantValue: {
      url: "https://expert-themes.com/html/gym/images/resource/info.jpg",
      width: 600,
      height: 600,
    },
    constantValueEnabled: true,
  },

  location: {
    field: "",
    constantValue: {
      defaultValue: "27 Division St, New York, USA",
    },
    constantValueEnabled: true,
  },

  phone: {
    field: "",
    constantValue: {
      defaultValue: "+1 (044) 123 456 789",
    },
    constantValueEnabled: true,
  },

  email: {
    field: "",
    constantValue: {
      defaultValue: "info@example.com",
    },
    constantValueEnabled: true,
  },
};

const contactMapFields: YextFields<FitnessContactMapSectionProps> = {
  data: {
    type: "object",
    label: msg("fields.data", "Contact & Map Content"),
    objectFields: {
      mapEmbedUrl: {
        type: "entityField",
        label: msg("fields.mapEmbedUrl", "Google Maps Embed URL"),
        filter: { types: ["type.string"] },
      },
      image: {
        type: "entityField",
        label: msg("fields.image", "Contact Image"),
        filter: { types: ["type.image"] },
      },
      location: {
        type: "entityField",
        label: msg("fields.location", "Location"),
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
    },
  },
};

const FitnessContactMapSectionComponent: PuckComponent<
  FitnessContactMapSectionProps
> = ({ data, analytics }) => {
  const document = useDocument();
  const { i18n } = useTranslation();

  const contactData: ContactMapData = {
    ...defaultContactMapData,
    ...(data ?? {}),
  };

  const resolveText = (
    field: YextEntityField<TranslatableString>
  ): string =>
    resolveComponentData(field, i18n.language, document, {
      output: "plainText",
    });

  const mapEmbedUrl = resolveText(contactData.mapEmbedUrl);
  const location = resolveText(contactData.location);
  const phone = resolveText(contactData.phone);
  const email = resolveText(contactData.email);

  const resolvedImage = resolveComponentData(
    contactData.image,
    i18n.language,
    document
  );

  const phoneHref = phone.replace(/[^\d+]/g, "");

  return (
    <section
      className="relative"
      data-ya-scope={analytics?.scope}
    >
      {/* Google Maps */}
      <div className="relative h-[480px] w-full">
        {mapEmbedUrl && (
          <EntityField
            displayName="Google Maps Embed URL"
            fieldId={contactData.mapEmbedUrl.field}
            constantValueEnabled={
              contactData.mapEmbedUrl.constantValueEnabled
            }
          >
            <iframe
              src={mapEmbedUrl}
              title="Business location map"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </EntityField>
        )}
      </div>

      {/* Contact Information Overlay */}
      <div className="relative z-10 mx-auto -mt-[230px] w-full max-w-4xl px-4 pb-12">
        <div className="flex flex-col overflow-hidden rounded-lg bg-white shadow-lg lg:flex-row">

          {/* Image */}
          <div className="hidden w-full lg:block lg:w-5/12">
            {resolvedImage && (
              <EntityField
                displayName="Contact Image"
                fieldId={contactData.image.field}
                constantValueEnabled={
                  contactData.image.constantValueEnabled
                }
              >
                <Image
                  image={resolvedImage}
                  className="h-full min-h-[360px] w-full object-cover"
                />
              </EntityField>
            )}
          </div>

          {/* Contact Details */}
          <div className="w-full p-8 lg:w-7/12">
            <ul className="space-y-6">

              <li className="relative mb-5 border-b border-gray-200 pb-5 pl-20">
                <MapPinIcon
                  className="absolute left-0 top-2 h-12 w-12 text-[#ff0000]"
                  aria-hidden="true"
                />
                <strong className="mb-2 block text-lg font-semibold text-[#ff0000]">
                  Location
                </strong>
                <p className="text-base text-gray-600">
                  <EntityField
                    displayName="Location"
                    fieldId={contactData.location.field}
                    constantValueEnabled={
                      contactData.location.constantValueEnabled
                    }
                  >
                    {location}
                  </EntityField>
                </p>
              </li>

              <li className="relative mb-5 border-b border-gray-200 pb-5 pl-20">
                <PhoneIcon
                  className="absolute left-0 top-2 h-12 w-12 text-[#ff0000]"
                  aria-hidden="true"
                />
                <strong className="mb-2 block text-lg font-semibold text-[#ff0000]">
                  Contact
                </strong>
                {phone && (
                  <EntityField
                    displayName="Phone"
                    fieldId={contactData.phone.field}
                    constantValueEnabled={
                      contactData.phone.constantValueEnabled
                    }
                  >
                    <a
                      href={`tel:${phoneHref}`}
                      className="text-base text-gray-600 hover:underline"
                    >
                      {phone}
                    </a>
                  </EntityField>
                )}
              </li>

              <li className="relative pl-20">
                <EnvelopeOpenIcon
                  className="absolute left-0 top-2 h-12 w-12 text-[#ff0000]"
                  aria-hidden="true"
                />
                <strong className="mb-2 block text-lg font-semibold text-[#ff0000]">
                  Email
                </strong>
                {email && (
                  <EntityField
                    displayName="Email"
                    fieldId={contactData.email.field}
                    constantValueEnabled={
                      contactData.email.constantValueEnabled
                    }
                  >
                    <a
                      href={`mailto:${email}`}
                      className="text-base text-gray-600 hover:underline"
                    >
                      {email}
                    </a>
                  </EntityField>
                )}
              </li>

            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export const FitnessContactMapSection: YextComponentConfig<
  FitnessContactMapSectionProps
> = {
  label: msg(
    "components.fitnessContactMapSection",
    "Fitness Contact & Map Section"
  ),

  fields: contactMapFields,

  defaultProps: {
    data: defaultContactMapData,
    analytics: {
      scope: "fitnessContactMapSection",
    },
  },

  render: (props) => (
    <FitnessContactMapSectionComponent {...props} />
  ),
};

export default FitnessContactMapSection;
