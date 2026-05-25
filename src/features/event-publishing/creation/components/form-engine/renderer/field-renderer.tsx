import { fieldRegistry } from "../registry/field-registry";
import { FieldMap, FormField } from "../types/form.types";

export function FieldRenderer<K extends keyof FieldMap>({
  field,
}: {
  field: FormField<K>;
}) {
  const Component = fieldRegistry[field.type] as React.ComponentType<{
    field: FormField<K>;
  }>;

  return <Component field={field} />;
}
