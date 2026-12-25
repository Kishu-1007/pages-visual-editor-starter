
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

interface SiteHeaderData {
  brandName: YextEntityField<TranslatableString>;
  homeLabel: string;
  homeUrl: string;
  menuLabel: string;
  menuUrl: string;
  locationLabel: string;
  locationUrl: string;
  bookingLabel: string;
  bookingUrl: string;
}

export interface SiteHeaderProps extends DefaultComponentProps {
  data: SiteHeaderData;
}

const defaultSiteHeaderData: SiteHeaderData = {
  brandName: {
    field: "",
    constantValue: { defaultValue: "Restaurant" },
    constantValueEnabled: true,
  },
  homeLabel: "Home",
  homeUrl: "/",
  menuLabel: "Menu",
  menuUrl: "/menu",
  locationLabel: "Find a Location",
  locationUrl: "/locations",
  bookingLabel: "Book a Table",
  bookingUrl: "/reservations",
};

const siteHeaderFields: YextFields<SiteHeaderProps> = {
  data: {
    type: "object",
    label: msg("fields.data", "Header Content"),
    objectFields: {
      brandName: {
        type: "entityField",
        label: msg("fields.brandName", "Brand Name"),
        filter: { types: ["type.string"] },
      },
      homeLabel: {
        type: "text",
        label: msg("fields.homeLabel", "Home Label"),
      },
      homeUrl: {
        type: "text",
        label: msg("fields.homeUrl", "Home URL"),
      },
      menuLabel: {
        type: "text",
        label: msg("fields.menuLabel", "Menu Label"),
      },
      menuUrl: {
        type: "text",
        label: msg("fields.menuUrl", "Menu URL"),
      },
      locationLabel: {
        type: "text",
        label: msg("fields.locationLabel", "Location Button Label"),
      },
      locationUrl: {
        type: "text",
        label: msg("fields.locationUrl", "Location Button URL"),
      },
      bookingLabel: {
        type: "text",
        label: msg("fields.bookingLabel", "Booking Button Label"),
      },
      bookingUrl: {
        type: "text",
        label: msg("fields.bookingUrl", "Booking Button URL"),
      },
    },
  },
};

export const SiteHeaderComponent: PuckComponent<SiteHeaderProps> = ({
  data,
  analytics,
}) => {
  const document = useDocument();
  const { i18n } = useTranslation();

  const headerData: SiteHeaderData = {
    ...defaultSiteHeaderData,
    ...(data ?? {}),
  };

  // Resolve the brand name against the Site entity, not the
  // current page entity.
  const siteDocument = document?._site ?? document;

  const brandName = resolveComponentData(
    headerData.brandName,
    i18n.language,
    siteDocument,
    { output: "plainText" }
  );

  return (
    <header
      className="w-full border-b border-gray-200 bg-white"
      data-ya-scope={analytics?.scope}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <div className="shrink-0 text-xl font-bold">
          <EntityField
            displayName="Site Brand Name"
            fieldId={headerData.brandName.field}
            constantValueEnabled={
              headerData.brandName.constantValueEnabled
            }
          >
            {brandName}
          </EntityField>
        </div>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          <a href={headerData.homeUrl}>
            {headerData.homeLabel}
          </a>
          <a href={headerData.menuUrl}>
            {headerData.menuLabel}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={headerData.locationUrl}
            className="hidden rounded-md border border-gray-300 px-4 py-2 text-sm font-medium sm:inline-flex"
          >
            {headerData.locationLabel}
          </a>

          <a
            href={headerData.bookingUrl}
            className="rounded-md bg-black px-5 py-2 text-sm font-semibold text-white"
          >
            {headerData.bookingLabel}
          </a>
        </div>
      </div>
    </header>
  );
};

export const SiteHeader: YextComponentConfig<SiteHeaderProps> = {
  label: msg("components.siteHeader", "Site Header"),

  fields: toPuckFields(siteHeaderFields),

  defaultProps: {
    data: defaultSiteHeaderData,
    analytics: {
      scope: "siteHeader",
    },
  },

  render: (props) => <SiteHeaderComponent {...props} />,
};

export default SiteHeader;
