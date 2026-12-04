import { createServerFn } from "@tanstack/react-start";
import { applicationSubmissionSchema, newsletterSubmissionSchema } from "./members.schemas";

export const submitApplication = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => applicationSubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    const { saveApplication } = await import("./members.server");
    return saveApplication(data);
  });

export const subscribeNewsletter = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => newsletterSubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    const { saveNewsletterSubscription } = await import("./members.server");
    return saveNewsletterSubscription(data);
  });
