import React from "react";

export const Button = ({
  cls,
  label,
  handleOnClick,
  handleOnMouseDown,
  isMouseDown,
}) => {
  return (
    <div
      className={"btn " + cls}
      onMouseDown={() => handleOnMouseDown(label)}
      onClick={() => {
        handleOnClick(label);
      }}
      style={
        isMouseDown === label
          ? {
              transform: isMouseDown ? "scale(0.9)" : "scale(1)",
              transition: "transform 0.2",
            }
          : null
      }
    >
      {label}
    </div>
  );
};
