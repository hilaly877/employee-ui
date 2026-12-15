import React from "react";

// Props accepted by the AlertBox component
interface AlertBoxProps {
  /** Content displayed inside the alert (text or JSX) */
  children: React.ReactNode;
  /** Bootstrap color variant; defaults to "warning" */
  type?: "success" | "warning" | "danger" | "info";
  /** Optional callback triggered when the user clicks the close ("X") button */
  onClose?: () => void;
}

/**
 * Reusable dismissible Bootstrap alert banner.
 */
const AlertBox: React.FC<AlertBoxProps> = ({
  children,
  type = "warning",
  onClose,
}) => {
  return (
    <div
      className={`alert alert-${type} alert-dismissible fade show`}
      role="alert"
    >
      {children}

      {/* Close button calls onClose so the parent component can hide the alert */}
      <button
        type="button"
        className="btn-close"
        aria-label="close"
        onClick={onClose}
      ></button>
    </div>
  );
};

export default AlertBox;
