import {
  APPLICATIONS_API_PATH,
  type CreateApplicationRequest,
  type CreateApplicationResponse
} from "@job-decision/shared";
import { apiPath } from "../../../lib/apiClient";

export type CreateApplicationInput = CreateApplicationRequest;
export type CreateApplicationResult = CreateApplicationResponse;

export async function createApplication(
  input: CreateApplicationInput
): Promise<CreateApplicationResult> {
  apiPath(APPLICATIONS_API_PATH);

  await new Promise<void>((resolve: () => void): void => {
    window.setTimeout(resolve, 250);
  });

  return {
    applicationId: `mock-${input.companyName}`
  };
}
