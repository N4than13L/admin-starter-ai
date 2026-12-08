export type CurrentUser = {
  name: string;
  email: string;
  role: string;
  company: string;
  initials: string;
};

/**
 * Demo record for the signed-in user. Replace it with the profile returned by
 * your authentication API when you connect a backend.
 */
export const currentUser: CurrentUser = {
  name: "José Bonilla",
  email: "jose@example.com",
  role: "Owner",
  company: "Northwind Studio",
  initials: "JB",
};
