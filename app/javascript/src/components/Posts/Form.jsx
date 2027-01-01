import React from "react";

import { Form as FormikForm, Formik } from "formik";
import { Button } from "neetoui";
import { Input, Textarea } from "neetoui/formik";
import { useTranslation } from "react-i18next";

import {
  INITIAL_VALUES,
  MAX_TITLE_LENGTH,
  VALIDATION_SCHEMA,
} from "./constants";

const Form = ({
  initialValues = INITIAL_VALUES,
  handleSubmit,
  isEdit = false,
}) => {
  const { t } = useTranslation();

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={VALIDATION_SCHEMA}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting, dirty }) => (
        <FormikForm className="flex w-full max-w-2xl flex-col space-y-6">
          <Input
            required
            label={t("posts.form.titleLabel")}
            maxLength={MAX_TITLE_LENGTH}
            name="title"
            placeholder={t("posts.form.titlePlaceholder")}
          />
          <Textarea
            required
            label={t("posts.form.descriptionLabel")}
            name="description"
            placeholder={t("posts.form.descriptionPlaceholder")}
            rows={8}
          />
          <div className="flex items-center space-x-3 pt-2">
            <Button
              disabled={isSubmitting || !dirty}
              label={isEdit ? t("posts.form.update") : t("posts.form.submit")}
              loading={isSubmitting}
              style="primary"
              type="submit"
            />
          </div>
        </FormikForm>
      )}
    </Formik>
  );
};

export default Form;
