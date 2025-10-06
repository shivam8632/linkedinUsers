import React from "react";
import "./button.css";

export function PrimaryButton({
  buttonType,
  buttonLabel,
  buttonClasses,
  buttonIconVisible = false,
  buttonIcon,
  buttonClick,
}) {
  return (
    <button
      type={buttonType}
      className={`primaryButton customButton ${buttonClasses}`}
      onClick={buttonClick}
    >
      {buttonIconVisible && buttonIcon}
      {buttonLabel}
    </button>
  );
}

export function SecondaryButton({
  buttonType,
  buttonLabel,
  buttonClasses,
  buttonIconVisible = false,
  buttonIcon,
  buttonClick,
}) {
  return (
    <button
      type={buttonType}
      className={`secondaryButton customButton ${buttonClasses}`}
      onClick={buttonClick}
    >
      {buttonIconVisible && buttonIcon}
      {buttonLabel}
    </button>
  );
}
