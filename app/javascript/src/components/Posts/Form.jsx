import React from "react";

import { Form as FormikForm, Formik } from "formik";
import { Button } from "neetoui";
import { Input, Textarea } from "neetoui/formik";
import { useTranslation } from "react-i18next";
import { useHistory } from "react-router-dom";

import {
  INITIAL_VALUES,
  MAX_DESCRIPTION_LENGTH,
  MAX_TITLE_LENGTH,
  VALIDATION_SCHEMA,
} from "./constants";

const Form = ({
  initialValues = INITIAL_VALUES,
  handleSubmit,
  isEdit = false,
}) => {
  const { t } = useTranslation();
  const history = useHistory();

  return (
    <Formik
      enableReinitialize
      initialValues={initialValues}
      validationSchema={VALIDATION_SCHEMA}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting, dirty }) => (
        <FormikForm className="flex min-h-[520px] w-full flex-col justify-between">
          <div className="flex w-full flex-col space-y-6">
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
              maxLength={MAX_DESCRIPTION_LENGTH}
              name="description"
              placeholder={t("posts.form.descriptionPlaceholder")}
              rows={6}
            />
          </div>
          <div className="flex items-center justify-end space-x-3 pt-8">
            <Button
              label={t("posts.form.cancel")}
              style="secondary"
              type="button"
              onClick={() => history.push("/home")}
            />
            <Button
              className="bg-black text-white hover:bg-gray-900"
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
