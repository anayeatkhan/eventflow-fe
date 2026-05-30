import { FieldMap, FormValues } from "./form.types";

// Every renderable field must exist in FieldMap.
// This will error at compile time if FormValues gains a field
// that is not accounted for in either FieldMap or NonRenderableFields.

// assertions.ts
// type DerivedFields = "templateId"; // set programmatically, not via a standalone field component
type DerivedFields = "templateId"; // set programmatically, not via a standalone field component

type RenderableFormKeys = Exclude<keyof FormValues, DerivedFields>;

type _AssertAllRenderableFieldsMapped =
  RenderableFormKeys extends keyof FieldMap ? true : never;

type _AssertNoExtraFieldsInMap = keyof FieldMap extends RenderableFormKeys
  ? true
  : never;

// These will show a red underline on 'true' if the assertions fail
export const _assertAllRenderableFieldsMapped: _AssertAllRenderableFieldsMapped = true;
export const _assertNoExtraFieldsInMap: _AssertNoExtraFieldsInMap = true;
