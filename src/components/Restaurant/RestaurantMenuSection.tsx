import * as React from "react";

import {
  msg,
  EntityField,
  Image,
  createItemSource,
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
  type PuckComponent,
  type DefaultComponentProps,
} from "@puckeditor/core";

import { useTranslation } from "react-i18next";
import { ArrowRightIcon, StarIcon } from "lucide-react";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

type MenuItemImage =
  | ImageType
  | ComplexImageType
  | TranslatableAssetImage;

/**
 * This is the field-value structure expected by createItemSource.
 * Keep the shape aligned with Yext's createItemSource tests.
 */
type MenuItemField<T> = {
  field: string;
  constantValueEnabled?: boolean;
  constantValue: T;
};

type RestaurantMenuItemFields = {
  name: MenuItemField<TranslatableString>;
  description: MenuItemField<TranslatableString>;
  image: MenuItemField<MenuItemImage>;
  category: MenuItemField<TranslatableString>;
  badge: MenuItemField<TranslatableString>;
  price: MenuItemField<TranslatableString>;
  originalPrice: MenuItemField<TranslatableString>;
  reviewCount: MenuItemField<TranslatableString>;
};

type RestaurantMenuHeaderData = {
  eyebrow: YextEntityField<TranslatableString>;
  heading: YextEntityField<TranslatableString>;
  description: YextEntityField<TranslatableString>;
  viewAllLabel: YextEntityField<TranslatableString>;
  viewAllUrl: YextEntityField<TranslatableString>;
};

/* -------------------------------------------------------------------------- */
/* Item source                                                                */
/* -------------------------------------------------------------------------- */

const constantText = (value: string): MenuItemField<TranslatableString> => ({
  field: "",
  constantValueEnabled: true,
  constantValue: { defaultValue: value },
});

const constantImage = (
  url: string,
  alternateText: string
): MenuItemField<MenuItemImage> => ({
  field: "",
  constantValueEnabled: true,
  constantValue: {
    url,
    width: 900,
    height: 700,
    alternateText,
  },
});

const defaultMenuItems: RestaurantMenuItemFields[] = [
  {
    name: constantText("Classic Smash Burger"),
    description: constantText(
      "Double smashed patty, cheddar, caramelized onions, pickles & special sauce."
    ),
    image: constantImage(
      "https://preview.themewagon.com/sarab/img/menu/1.jpg",
      "Classic Smash Burger"
    ),
    category: constantText("Burgers"),
    badge: constantText("Hot"),
    price: constantText("$14.99"),
    originalPrice: constantText("$18.99"),
    reviewCount: constantText("128"),
  },
  {
    name: constantText("Margherita Royale"),
    description: constantText(
      "San Marzano tomatoes, buffalo mozzarella, basil & truffle oil on sourdough."
    ),
    image: constantImage(
      "https://preview.themewagon.com/sarab/img/menu/2.jpg",
      "Margherita Royale Pizza"
    ),
    category: constantText("Pizza"),
    badge: constantText("New"),
    price: constantText("$19.99"),
    originalPrice: constantText("$24.99"),
    reviewCount: constantText("95"),
  },
  {
    name: constantText("Nashville Hot Chicken"),
    description: constantText(
      "Crispy fried chicken in fiery Nashville spice blend with honey drizzle."
    ),
    image: constantImage(
      "https://preview.themewagon.com/sarab/img/menu/3.jpg",
      "Nashville Hot Chicken"
    ),
    category: constantText("Chicken"),
    badge: constantText("Best Seller"),
    price: constantText("$12.99"),
    originalPrice: constantText("$16.99"),
    reviewCount: constantText("210"),
  },
  {
    name: constantText("Loaded Fajita Wrap"),
    description: constantText(
      "Grilled chicken, peppers, sour cream & guacamole in a warm tortilla."
    ),
    image: constantImage(
      "https://preview.themewagon.com/sarab/img/menu/4.jpg",
      "Loaded Fajita Wrap"
    ),
    category: constantText("Wraps"),
    badge: constantText(""),
    price: constantText("$10.99"),
    originalPrice: constantText(""),
    reviewCount: constantText("74"),
  },
  {
    name: constantText("Nutella Lava Cake"),
    description: constantText(
      "Molten chocolate cake with Nutella center, vanilla ice cream & caramel."
    ),
    image: constantImage(
      "https://preview.themewagon.com/sarab/img/menu/5.jpg",
      "Nutella Lava Cake"
    ),
    category: constantText("Desserts"),
    badge: constantText("New"),
    price: constantText("$8.99"),
    originalPrice: constantText("$11.99"),
    reviewCount: constantText("56"),
  },
  {
    name: constantText("Truffle Mushroom Pasta"),
    description: constantText(
      "Al dente tagliatelle, wild mushrooms, black truffle, parmesan & thyme."
    ),
    image: constantImage(
      "https://preview.themewagon.com/sarab/img/menu/6.jpg",
      "Truffle Mushroom Pasta"
    ),
    category: constantText("Pasta"),
    badge: constantText("Chef's Pick"),
    price: constantText("$16.99"),
    originalPrice: constantText("$19.99"),
    reviewCount: constantText("88"),
  },
];

/**
 * The item source owns the repeated KG field definition, its defaults,
 * and the resolution of manual or linked entity items.
 */
const menuItemSource = createItemSource<RestaurantMenuItemFields>({
  label: msg("fields.menuItems", "Menu Items"),

  mappingFields: {
    name: {
      type: "entityField",
      label: msg("fields.menuItemName", "Menu Item Name"),
      filter: { types: ["type.string"] },
    },

    description: {
      type: "entityField",
      label: msg("fields.menuItemDescription", "Description"),
      filter: { types: ["type.string"] },
    },

    image: {
      type: "entityField",
      label: msg("fields.menuItemImage", "Menu Item Image"),
      filter: { types: ["type.image"] },
    },

    category: {
      type: "entityField",
      label: msg("fields.menuItemCategory", "Category"),
      filter: { types: ["type.string"] },
    },

    badge: {
      type: "entityField",
      label: msg("fields.menuItemBadge", "Badge"),
      filter: { types: ["type.string"] },
    },

    price: {
      type: "entityField",
      label: msg("fields.menuItemPrice", "Price"),
      filter: { types: ["type.string"] },
    },

    originalPrice: {
      type: "entityField",
      label: msg("fields.menuItemOriginalPrice", "Original Price"),
      filter: { types: ["type.string"] },
    },

    reviewCount: {
      type: "entityField",
      label: msg("fields.menuItemReviewCount", "Review Count"),
      filter: { types: ["type.string"] },
    },
  },

  defaultValues: defaultMenuItems,
});

/* -------------------------------------------------------------------------- */
/* Component props                                                            */
/* -------------------------------------------------------------------------- */

export interface RestaurantMenuSectionProps extends DefaultComponentProps {
  data: RestaurantMenuHeaderData;
  items: typeof menuItemSource.value;
}

export const defaultRestaurantMenuData: RestaurantMenuHeaderData = {
  eyebrow: {
    field: "",
    constantValue: { defaultValue: "What's Cooking" },
    constantValueEnabled: true,
  },

  heading: {
    field: "",
    constantValue: { defaultValue: "Our Delicious Menu" },
    constantValueEnabled: true,
  },

  description: {
    field: "",
    constantValue: {
      defaultValue:
        "Discover our chef-crafted favourites, made with fresh ingredients and served with passion.",
    },
    constantValueEnabled: true,
  },

  viewAllLabel: {
    field: "",
    constantValue: { defaultValue: "View Full Menu" },
    constantValueEnabled: true,
  },

  viewAllUrl: {
    field: "",
    constantValue: { defaultValue: "#" },
    constantValueEnabled: true,
  },
};

export const defaultRestaurantMenuItems = menuItemSource.defaultValue;

/* -------------------------------------------------------------------------- */
/* Visual Editor fields                                                       */
/* -------------------------------------------------------------------------- */

const menuFields = {
  data: {
    type: "object",
    label: msg("fields.menuContent", "Menu Section Content"),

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

      viewAllLabel: {
        type: "entityField",
        label: msg("fields.viewAllLabel", "View All Label"),
        filter: { types: ["type.string"] },
      },

      viewAllUrl: {
        type: "entityField",
        label: msg("fields.viewAllUrl", "View All URL"),
        filter: { types: ["type.string"] },
      },
    },
  },

  items: menuItemSource.field,
} as unknown as YextFields<RestaurantMenuSectionProps>;

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

const RestaurantMenuSectionComponent: PuckComponent<
  RestaurantMenuSectionProps
> = ({ data, items, analytics }) => {
  const streamDocument = useDocument();
  const { i18n } = useTranslation();

  const [activeCategory, setActiveCategory] = React.useState("All");

  const menuData: RestaurantMenuHeaderData = {
    ...defaultRestaurantMenuData,
    ...(data ?? {}),
  };

  const resolveHeaderText = (
    field: YextEntityField<TranslatableString>
  ): string =>
    resolveComponentData(
      field,
      i18n.language,
      streamDocument,
      { output: "plainText" }
    );

  /**
   * Item-source resolution returns localized values for the current
   * stream document. This helper also safely handles the declared
   * TranslatableString union.
   */
  const getItemText = (
    value: TranslatableString | undefined
  ): string => {
    if (typeof value === "string") {
      return value;
    }

    if (!value) {
      return "";
    }

    return value[i18n.language] ?? value.defaultValue ?? "";
  };

  const eyebrow = resolveHeaderText(menuData.eyebrow);
  const heading = resolveHeaderText(menuData.heading);
  const description = resolveHeaderText(menuData.description);
  const viewAllLabel = resolveHeaderText(menuData.viewAllLabel);
  const viewAllUrl = resolveHeaderText(menuData.viewAllUrl);

  const resolvedItems = menuItemSource.resolveItems(
    items,
    streamDocument
  );

  const categories = [
    "All",
    ...Array.from(
      new Set(
        resolvedItems
          .map((item) => getItemText(item.category))
          .filter(Boolean)
      )
    ),
  ];

  const visibleItems =
    activeCategory === "All"
      ? resolvedItems
      : resolvedItems.filter(
          (item) => getItemText(item.category) === activeCategory
        );

  return (
    <section
      className="overflow-hidden bg-[#fffaf5] py-16 md:py-24"
      data-ya-scope={analytics?.scope}
    >
      <div className="mx-auto max-w-screen-xl px-6 md:px-12">

        {/* Section heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-[#bd7541]">
            <EntityField
              displayName="Menu Eyebrow"
              fieldId={menuData.eyebrow.field}
              constantValueEnabled={menuData.eyebrow.constantValueEnabled}
            >
              {eyebrow}
            </EntityField>
          </p>

          <h2 className="mb-5 text-3xl font-bold leading-tight text-[#25211e] sm:text-4xl lg:text-5xl">
            <EntityField
              displayName="Menu Heading"
              fieldId={menuData.heading.field}
              constantValueEnabled={menuData.heading.constantValueEnabled}
            >
              {heading}
            </EntityField>
          </h2>

          <p className="text-base leading-8 text-[#77716b]">
            <EntityField
              displayName="Menu Description"
              fieldId={menuData.description.field}
              constantValueEnabled={menuData.description.constantValueEnabled}
            >
              {description}
            </EntityField>
          </p>
        </div>

        {/* Category filters */}
        <div className="mb-10 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                activeCategory === category
                  ? "bg-[#bd7541] text-white"
                  : "bg-white text-[#62584f] hover:bg-[#f5e7da]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu cards */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, index) => {
            const name = getItemText(item.name);
            const itemDescription = getItemText(item.description);
            const badge = getItemText(item.badge);
            const price = getItemText(item.price);
            const originalPrice = getItemText(item.originalPrice);
            const reviewCount = getItemText(item.reviewCount);

            return (
              <article
                key={`${name}-${index}`}
                className="group overflow-hidden rounded-2xl bg-white shadow-[0_8px_30px_rgba(50,35,20,0.06)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_18px_40px_rgba(50,35,20,0.12)]"
              >
                {/* Food image */}
                <div className="relative overflow-hidden">
                  {item.image ? (
                    <Image
                      image={item.image}
                      aspectRatio={1.45}
                      className="w-full transition-transform duration-500 group-hover:scale-105"
                      imageFillType="fill"
                    />
                  ) : (
                    <div className="aspect-[1.45] w-full bg-[#f3e9df]" />
                  )}

                  {badge && (
                    <span className="absolute left-4 top-4 rounded-full bg-[#bd7541] px-4 py-2 text-xs font-bold text-white shadow-md">
                      {badge}
                    </span>
                  )}
                </div>

                {/* Card content */}
                <div className="p-6">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h3 className="text-xl font-bold leading-snug text-[#25211e] transition-colors group-hover:text-[#bd7541]">
                      {name}
                    </h3>

                    <span className="shrink-0 rounded-full bg-[#fff3e9] px-3 py-1 text-xs font-semibold text-[#a96132]">
                      {getItemText(item.category)}
                    </span>
                  </div>

                  <p className="mb-5 min-h-[3.5rem] text-sm leading-7 text-[#77716b]">
                    {itemDescription}
                  </p>

                  <div className="flex items-center justify-between gap-3 border-t border-[#f0e8e1] pt-5">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-xl font-bold text-[#bd7541]">
                        {price}
                      </span>

                      {originalPrice && (
                        <span className="text-sm text-[#aaa19a] line-through">
                          {originalPrice}
                        </span>
                      )}
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5 text-sm text-[#77716b]">
                      <StarIcon
                        className="h-4 w-4 fill-[#e6a23c] text-[#e6a23c]"
                        aria-hidden="true"
                      />
                      <span>{reviewCount} Reviews</span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* View all menu CTA */}
        <div className="mt-12 text-center">
          <EntityField
            displayName="View Full Menu URL"
            fieldId={menuData.viewAllUrl.field}
            constantValueEnabled={menuData.viewAllUrl.constantValueEnabled}
          >
            <a
              href={viewAllUrl || "#"}
              className="inline-flex items-center gap-3 rounded-full bg-[#bd7541] px-8 py-4 text-sm font-bold text-white transition-colors hover:bg-[#a96132]"
            >
              <EntityField
                displayName="View Full Menu Label"
                fieldId={menuData.viewAllLabel.field}
                constantValueEnabled={menuData.viewAllLabel.constantValueEnabled}
              >
                {viewAllLabel}
              </EntityField>

              <ArrowRightIcon
                className="h-4 w-4"
                aria-hidden="true"
              />
            </a>
          </EntityField>
        </div>

      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/* Yext Visual Editor component configuration                                 */
/* -------------------------------------------------------------------------- */

export const RestaurantMenuSection: YextComponentConfig<
  RestaurantMenuSectionProps
> = {
  label: msg(
    "components.restaurantMenuSection",
    "Restaurant Menu Section"
  ),

  fields: toPuckFields(menuFields),

  defaultProps: {
    data: defaultRestaurantMenuData,
    items: defaultRestaurantMenuItems,
    analytics: {
      scope: "restaurantMenuSection",
    },
  },

  render: (props) => (
    <RestaurantMenuSectionComponent {...props} />
  ),
};

export default RestaurantMenuSection;