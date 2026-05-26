import { FormConfig } from "../components/form-engine/types/form.types";
import {
  ACCEPTED_IMAGE_TYPES,
  MAX_IMAGE_BYTES,
} from "../schemas/shared/image.schema";

export const eventDetailsConfig = [
  {
    fields: [
      {
        name: "eventName",
        type: "text-input",
        label: "Event name",
        hint: "This is the headline on your event page.",
        required: true,
      },
    ],
  },
  {
    fields: [
      {
        name: "startDate",
        type: "date-input",
        label: "Start date",
        subtype: "date",
        required: true,
      },
      {
        name: "startTime",
        type: "time-input",
        label: "Start time",
        subtype: "time",
        required: true,
      },
      {
        name: "endDate",
        type: "date-input",
        label: "End date",
        subtype: "date",
        required: true,
      },
      {
        name: "endTime",
        type: "time-input",
        label: "End time",
        subtype: "time",
        required: true,
      },
      {
        name: "timezone",
        type: "timezone-select",
        required: true,
      },
    ],
  },

  {
    fields: [
      {
        name: "banner",
        type: "image-upload",
        label: "Event banner",
        required: true,
        recommendedSize: { width: 1600, height: 900 },
        aspectRatio: 16 / 9,
        accept: ACCEPTED_IMAGE_TYPES,
        maxSize: MAX_IMAGE_BYTES,
      },
    ],
  },

  {
    fields: [
      {
        name: "location",
        type: "location-input",
        label: "Location",
        required: true,
      },
    ],
  },
  {
    fields: [
      {
        name: "shortDescription",
        type: "text-input",
        label: "Short Description",
        required: true,
        hint: "One sentence — appears in listings and previews.",
      },

      {
        name: "capacity",
        type: "number-input",
        label: "Maximum Capacity",
        hint: "How many tickets or spots are available in total?",
        min: 1,
        max: 10000,
      },
    ],
  },

  {
    fields: [
      {
        name: "description",
        type: "rich-text",
        label: "Full description",
        required: true,
      },
    ],
  },
  {
    fields: [
      {
        name: "tags",
        type: "tag-selector",
        label: "Tags",
        hint: "Pick up to five — helps attendees find your event.",
        required: true,
        options: [
          "Live",
          "Indoor",
          "21+",
          "All ages",
          "Outdoor",
          "Tech",
          "Workshop",
          "Free",
          "VIP",
        ],
      },
    ],
  },
] as const satisfies FormConfig;
