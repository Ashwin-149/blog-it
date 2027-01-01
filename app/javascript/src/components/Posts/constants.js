import i18n from "common/i18n";
import * as yup from "yup";

export const MAX_TITLE_LENGTH = 125;
export const MAX_DESCRIPTION_LENGTH = 10000;

export const INITIAL_VALUES = {
  title: "",
  description: "",
};

export const VALIDATION_SCHEMA = yup.object().shape({
  title: yup
    .string()
    .trim()
    .max(MAX_TITLE_LENGTH, i18n.t("posts.form.validations.titleMax"))
    .required(i18n.t("posts.form.validations.titleRequired")),
  description: yup
    .string()
    .trim()
    .required(i18n.t("posts.form.validations.descriptionRequired")),
});
