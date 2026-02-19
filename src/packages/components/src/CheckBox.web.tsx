import React, { CSSProperties, Key } from "react";
import Tick1 from "../../blocks/analytics/src/components/Tick1.web";

type CheckboxProps = {
    id: Key | undefined;
    isChecked: boolean;
    onChange: (id: any) => void;
    label?: string;
    variant?: string;
    style: CSSProperties
  };

type PositionStyle = "relative";

const webStyle = {
  checkBox: {
    display: "flex",
    gap: "10px",
    margin: "5px",
    alignItems: "center",
  },
  checkBoxContainer: {
    maxWidth: "20px",
    maxHeight: "20px",
    cursor: "pointer",
    position: "relative" as PositionStyle,
    display: "flex",
  },
  checkBoxContainerInner: {
    width: "20px",
    height: "20px",
    background:
      "linear-gradient(133deg, #2B3D7D 31.28%, #39C6B3 181.36%), linear-gradient(180deg, #68008C 0%, #A63F8D 100%), #FE575A",
    borderRadius: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  checkBoxContainerGreen: {
    width: "20px",
    height: "20px",
    border: "1px solid rgb(185, 177, 177)",
    borderRadius: "4px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  checkBoxContainerGreenChecked: {
    width: "20px",
    height: "20px",
    border: "1px solid #00e6e6",
    background: "#00e6e6",
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
};

const Checkbox = ({ id, isChecked, onChange, label, variant, style }: CheckboxProps) => {
    const handleClick = () => {
        onChange(id); 
      };      
  return (
    <div style={{...webStyle.checkBox , ...style}}>
      <div style={webStyle.checkBoxContainer} onClick={handleClick}>
        {isChecked ? (
          <div
            style={
              variant === "green"
                ? webStyle.checkBoxContainerGreenChecked
                : webStyle.checkBoxContainerInner
            }
          >
            {isChecked && <Tick1/>}
          </div>
        ) : (
          <div
            style={
              webStyle.checkBoxContainerGreen
            }
          />
        )}
      </div>
      {label && <div>{label}</div>}
    </div>
  );
};

export default Checkbox;
