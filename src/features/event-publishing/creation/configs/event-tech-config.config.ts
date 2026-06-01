// configs/event-tech-config.config.ts
import { FormConfig } from "../components/form-engine/types/form.types";

export const eventTechConfigConfig = [
  {
    fields: [
      {
        name: "techConfig",
        type: "tech-config",
      },
    ],
  },
] as const satisfies FormConfig;
