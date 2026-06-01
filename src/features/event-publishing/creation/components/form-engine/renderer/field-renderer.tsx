import { fieldRegistry } from "../registry/field-registry";
import { FieldMap, FormField } from "../types/form.types";

interface FieldRendererProps<K extends keyof FieldMap> {
  field: FormField<K>;
}

export function FieldRenderer<K extends keyof FieldMap>({
  field,
}: FieldRendererProps<K>) {
  const Component = fieldRegistry[
    field.type
  ] as unknown as React.ComponentType<{
    field: FormField<K>;
  }>;

  if (!Component) {
    console.error(
      `Field type "${field.type}" is not registered in fieldRegistry.`,
    );
    return null;
  }

  return <Component field={field} />;
}
