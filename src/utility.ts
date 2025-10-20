import { phone } from "phone";

export const isValidPhoneNum = (num: string) => {
  const number = phone(num, { country: "UA" });
  return number.isValid ? number.phoneNumber : "";
};