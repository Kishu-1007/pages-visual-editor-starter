
import * as React from "react";
import { useEffect, useState } from "react";
import { PuckComponent, type DefaultComponentProps } from "@puckeditor/core";
import {
  createItemSource,
  msg,
  resolveComponentData,
  toPuckFields,
  useDocument,
  type YextEntityField,
  type TranslatableString,
  type YextComponentConfig,
  type YextFieldMap,
} from "@yext/visual-editor";
import { Image, type ImageType } from "@yext/pages-components";
import { useTranslation } from "react-i18next";
import {
  StarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChatBubbleLeftEllipsisIcon,
} from "@heroicons/react/24/solid";

type TestimonialItem = {
  name: YextEntityField<TranslatableString>;
  title: YextEntityField<TranslatableString>;
  text: YextEntityField<TranslatableString>;
  image: YextEntityField<ImageType>;
  rating: YextEntityField<number>;
};

export const testimonialSource = createItemSource<TestimonialItem>({
  label: "Testimonials",
  mappingFields: {
    name: {
      type: "entityField",
      label: "Name",
      filter: { types: ["type.string"] },
    },
    title: {
      type: "entityField",
      label: "Title",
      filter: { types: ["type.string"] },
    },
    text: {
      type: "entityField",
      label: "Testimonial",
      filter: { types: ["type.string"] },
    },
    image: {
      type: "entityField",
      label: "Image",
      filter: { types: ["type.image"] },
    },
    rating: {
      type: "entityField",
      label: "Rating",
      filter: { types: ["type.integer"] },
    },
  },
  defaultValues: [
    {
      name: { field: "", constantValue: "Mellisa Martinez", constantValueEnabled: true },
      title: { field: "", constantValue: "Nutritionist", constantValueEnabled: true },
      text: {
        field: "",
        constantValue: "Omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis...",
        constantValueEnabled: true,
      },
      image: {
        field: "",
        constantValue: {
          url: "https://expert-themes.com/html/gym/images/resource/author-1.jpg",
          width: 300,
          height: 300,
        },
        constantValueEnabled: true,
      },
      rating: { field: "", constantValue: 5, constantValueEnabled: true },
    },
    {
      name: { field: "", constantValue: "John Doe", constantValueEnabled: true },
      title: { field: "", constantValue: "Personal Trainer", constantValueEnabled: true },
      text: {
        field: "",
        constantValue: "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet...",
        constantValueEnabled: true,
      },
      image: {
        field: "",
        constantValue: {
          url: "https://expert-themes.com/html/gym/images/resource/author-3.jpg",
          width: 300,
          height: 300,
        },
        constantValueEnabled: true,
      },
      rating: { field: "", constantValue: 4, constantValueEnabled: true },
    },
    {
      name: { field: "", constantValue: "Sarah Lee", constantValueEnabled: true },
      title: { field: "", constantValue: "Fitness Coach", constantValueEnabled: true },
      text: {
        field: "",
        constantValue: "Et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur...",
        constantValueEnabled: true,
      },
      image: {
        field: "",
        constantValue: {
          url: "https://expert-themes.com/html/gym/images/resource/author-2.jpg",
          width: 300,
          height: 300,
        },
        constantValueEnabled: true,
      },
      rating: { field: "", constantValue: 5, constantValueEnabled: true },
    },
    {
      name: { field: "", constantValue: "Alex Smith", constantValueEnabled: true },
      title: { field: "", constantValue: "Wellness Expert", constantValueEnabled: true },
      text: {
        field: "",
        constantValue: "Repellendus temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus...",
        constantValueEnabled: true,
      },
      image: {
        field: "",
        constantValue: {
          url: "https://expert-themes.com/html/gym/images/resource/author-4.jpg",
          width: 300,
          height: 300,
        },
        constantValueEnabled: true,
      },
      rating: { field: "", constantValue: 3, constantValueEnabled: true },
    },
  ],
});

export interface FitnessTestimonialsSectionProps
  extends DefaultComponentProps {
  testimonials: typeof testimonialSource.value;
}

const testimonialFields = {
  testimonials: testimonialSource.field,
};

const FitnessTestimonialsSectionComponent: PuckComponent<
  FitnessTestimonialsSectionProps
> = ({ testimonials, analytics }) => {
  const document = useDocument();
  const { i18n } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  const items = testimonialSource.resolveItems(testimonials, document);

  useEffect(() => {
    if (items.length < 2) return;

    const interval = setInterval(() => {
      setCurrentIndex((index) => (index + 1) % items.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [items.length]);

  if (!items.length) return <></>;

  const activeIndex = currentIndex % items.length;
  const active = items[activeIndex];

  const previous = () =>
    setCurrentIndex((index) => (index - 1 + items.length) % items.length);

  const next = () =>
    setCurrentIndex((index) => (index + 1) % items.length);

  const text = (value: TranslatableString | undefined) =>
    resolveComponentData(value, i18n.language, document, {
      output: "plainText",
    });

  const positions = [
    "left-0 top-[110px]",
    "left-[190px] top-[-20px]",
    "left-[120px] bottom-[-100px]",
    "left-[340px] bottom-[20px]",
  ];

  return (
    <section
      className="bg-white py-16 sm:py-24 md:py-32 xl:py-40"
      data-ya-scope={analytics?.scope}
    >
      <div className="container mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-12">
        <div className="mb-12 text-center xl:hidden">
          <p className="text-sm uppercase tracking-wide text-gray-500">
            Testimonial
          </p>
          <h2 className="text-4xl font-extrabold leading-snug text-gray-900">
            Reviews From You
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="relative h-[300px] w-full lg:h-[505px]">
            <ol className="relative hidden h-full w-full xl:block">
              {items.map((item, index) => (
                <li
                  key={index}
                  className={`absolute h-[300px] w-[270px] transition-all duration-500 ${
                    positions[index % positions.length]
                  } ${activeIndex === index ? "z-10" : "z-0"}`}
                >
                  <button
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    className="block h-full w-full"
                    aria-label={`View testimonial from ${text(item.name)}`}
                  >
                    {item.image && (
                      <Image
                        image={item.image}
                        className={`h-full w-full object-cover transition duration-300 ${
                          activeIndex === index ? "grayscale-0" : "grayscale hover:grayscale-0"
                        }`}
                      />
                    )}
                    <span
                      className={`pointer-events-none absolute -bottom-5 -left-5 h-[82px] w-[82px] border-b-2 border-l-2 border-red-600 transition-opacity ${
                        activeIndex === index ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ol>

            <div className="h-full w-full xl:hidden">
              {active.image && (
                <Image
                  image={active.image}
                  className="h-full w-full rounded-lg object-cover shadow"
                />
              )}
            </div>
          </div>

          <div className="flex h-full flex-col">
            <div className="mb-12 mt-4 hidden text-left xl:block">
              <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                Testimonial
              </p>
              <h2 className="text-3xl font-bold leading-snug text-gray-900 sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                Reviews From You
              </h2>
            </div>

            <div className="relative mt-auto rounded-lg border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-8 shadow-lg">
              <ChatBubbleLeftEllipsisIcon className="absolute right-6 top-6 h-10 w-10 text-gray-200" />

              <div className="mb-4">
                <div className="text-sm font-semibold uppercase tracking-wide text-[#ff0000]">
                  {text(active.title)}
                </div>
                <h3 className="text-xl font-bold text-gray-800">
                  {text(active.name)}
                </h3>
              </div>

              <div className="mb-4 flex items-center">
                {Array.from({ length: Math.max(0, Math.min(5, active.rating ?? 0)) }).map(
                  (_, index) => (
                    <StarIcon
                      key={index}
                      className="h-5 w-5 text-yellow-400"
                    />
                  )
                )}
              </div>

              <p className="text-base leading-relaxed text-gray-600">
                {text(active.text)}
              </p>

              <div className="mt-4 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={previous}
                  aria-label="Previous testimonial"
                  className="rounded-full border border-gray-300 bg-white p-2 shadow hover:bg-gray-100"
                >
                  <ChevronLeftIcon className="h-5 w-5 text-gray-700" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next testimonial"
                  className="rounded-full border border-gray-300 bg-white p-2 shadow hover:bg-gray-100"
                >
                  <ChevronRightIcon className="h-5 w-5 text-gray-700" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const FitnessTestimonialsSection: YextComponentConfig<
  FitnessTestimonialsSectionProps
> = {
  label: "Testimonials",

  fields: toPuckFields<FitnessTestimonialsSectionProps>(
    testimonialFields as unknown as YextFieldMap<FitnessTestimonialsSectionProps>
  ),
  defaultProps: {
    testimonials: testimonialSource.defaultValue,
    analytics: {
      scope: "fitnessTestimonialsSection",
    },
  },
  render: (props) => (
    <FitnessTestimonialsSectionComponent {...props} />
  ),
};

export default FitnessTestimonialsSection;
