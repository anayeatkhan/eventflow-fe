import { FieldMap, FormValues } from "./form.types";

type DerivedFields = "templateId";

type RenderableFormKeys = Exclude<keyof FormValues, DerivedFields>;

type _AssertAllRenderableFieldsMapped =
  RenderableFormKeys extends keyof FieldMap ? true : never;

type _AssertNoExtraFieldsInMap = keyof FieldMap extends RenderableFormKeys
  ? true
  : never;

// These will show a red underline on 'true' if the assertions fail
export const _assertAllRenderableFieldsMapped: _AssertAllRenderableFieldsMapped = true;
export const _assertNoExtraFieldsInMap: _AssertNoExtraFieldsInMap = true;
