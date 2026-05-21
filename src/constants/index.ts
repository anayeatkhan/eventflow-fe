// This file holds app-wide constants. Most of them are style-related (eg. colors, font sizes, breakpoints), but also store public keys and other “app data” here.

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
} as const;

export const homePath = () => "/";
export const aboutPath = () => "/about";
export const loginPath = () => "/login";
export const registrationRequestPath = (id: string | number) =>
  `/requests/registration/${id}`;
