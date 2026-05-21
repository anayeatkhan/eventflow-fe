import {
  cloneElement,
  type InputHTMLAttributes,
  type ReactElement,
  type ReactNode,
  TextareaHTMLAttributes,
} from "react";

type InputOrTextarea =
  | ReactElement<InputHTMLAttributes<HTMLElement>, "input">
  | ReactElement<TextareaHTMLAttributes<HTMLElement>, "textarea">;

type FormRowProps = {
  children: InputOrTextarea;
  labelText?: string;
  errorMsg?: string;
  className?: string;
  icon?: ReactNode;
  iconRight?: ReactNode;
  onIconRightClick?: () => void;
  isRequired?: boolean;
};

export default function FormRow({
  labelText,
  errorMsg,
  className = "",
  children,
  icon,
  iconRight,
  onIconRightClick,
  isRequired,
}: FormRowProps) {
  const hasIcon = Boolean(icon);

  const isTextarea = children.type === "textarea";

  const enhancedChild = cloneElement(children, {
    className: `
      w-full py-3 px-4 pr-4
      text-sm rounded-md border transition-all resize-none
      ${isTextarea ? "min-h-[100px]" : ""}
      focus:outline-none focus:ring-2
      ${
        errorMsg
          ? "border-red-500 focus:ring-red-400"
          : "border-gray-300 focus:ring-indigo-400"
      }
      placeholder:text-gray-400
      ${children.props.className || ""}
    `,
    style: {
      ...(hasIcon ? { paddingLeft: "34px" } : {}),

      ...children.props.style,
    },
  });

  return (
    <div className={`${className}`}>
      {labelText && (
        <label
          className={`mb-1 block text-sm font-medium transition-colors ${className} ${
            errorMsg ? "text-red-500" : "text-gray-700"
          }`}
          htmlFor={children.props.id}
        >
          {labelText}
          {isRequired && !children?.props?.disabled && (
            <span className="text-red-500" aria-required="true">
              *
            </span>
          )}
        </label>
      )}

      <div className="relative">
        {icon && (
          <div
            className="absolute left-3 z-10 text-gray-400 pointer-events-none"
            style={{
              top: isTextarea ? "17px" : "50%",
              transform: isTextarea ? "translateY(0)" : "translateY(-50%)",
            }}
          >
            <div className="w-4 h-4 flex items-center justify-center">
              {icon}
            </div>
          </div>
        )}
        {enhancedChild}

        {iconRight && (
          <button
            type="button"
            aria-label="Toggle password visibility"
            className="absolute right-3 z-10 text-gray-400 pointer-cursor"
            style={{
              top: isTextarea ? "17px" : "50%",
              transform: isTextarea ? "translateY(0)" : "translateY(-50%)",
            }}
            onClick={onIconRightClick}
          >
            <div className="w-4 h-4 flex items-center justify-center">
              {iconRight}
            </div>
          </button>
        )}
      </div>

      {errorMsg && (
        <p className="text-red-500 text-xs font-medium mt-1 italic">
          {errorMsg}
        </p>
      )}
    </div>
  );
}
