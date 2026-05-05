export const APPLICATIONS_API_PATH: "/applications" = "/applications";

export type CreateApplicationRequest = {
  companyName: string;
};

export type CreateApplicationResponse = {
  applicationId: string;
};
