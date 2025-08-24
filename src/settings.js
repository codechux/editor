import React, { useEffect, useState } from "react";

const Setting = ({ canvas }) => {
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [bgColor, setBgColor] = useState("");
  const [diameter, setDiameter] = useState("");
  const [fontSize, setFontSize] = useState("");
  const [textValue, setTextValue] = useState("");
  const [selectedObject, setSelectedObject] = useState(null);

  useEffect(() => {
    if (canvas) {
      canvas.on("selection:created", (ev) => {
        handleObjectSelection(ev.selected[0]);
      });

      canvas.on("selection:updated", (ev) => {
        handleObjectSelection(ev.selected[0]);
      });
      canvas.on("selection:cleared", () => {
        setSelectedObject(null);
        clearSelection();
      });

      canvas.on("object:modified", (ev) => {
        handleObjectSelection(ev.target);
      });

      canvas.on("object:scaling", (ev) => {
        handleObjectSelection(ev.target);
      });
    }
  }, [canvas]);

  const handleObjectSelection = (obj) => {
    if (!obj) return;

    setSelectedObject(obj);

    if (obj.type === "rect") {
      setWidth(obj.width * obj.scaleX);
      setHeight(obj.height * obj.scaleY);
      setBgColor(obj.fill);
      setDiameter("");
    } else if (obj.type === "circle") {
      setDiameter(obj.radius * 2 * obj.scaleX);
      setBgColor(obj.fill);
      setWidth("");
      setHeight("");
    } else if (obj.type === "text") {
      setTextValue(obj.text);
      setFontSize(obj.fontSize);
      setBgColor(obj.fill || "#000");
      setWidth("");
      setHeight("");
      setDiameter("");
    }
  };

  const clearSelection = () => {
    setSelectedObject(null);
    setWidth("");
    setHeight("");
    setBgColor("");
    setDiameter("");
  };

  const handleWidthChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    const int = parseInt(value, 10);

    setWidth(int);
    if (selectedObject && selectedObject.type === "rect") {
      selectedObject.set({ scaleX: int / selectedObject.width });
      canvas.renderAll();
    }
  };

  const handleHeightChange = (e) => {
    const value = e.target.value.replace(/\D/g, "");
    const int = parseInt(value, 10);
    setHeight(int);
    if (selectedObject && selectedObject.type === "rect") {
      selectedObject.set({ scaleY: int / selectedObject.height });
      canvas.renderAll();
    }
  };

  const handleTextChange = (e) => {
    const value = e.target.value;
    setTextValue(value);
    if (selectedObject && selectedObject.type === "text") {
      selectedObject.set({ text: value });
      canvas.renderAll();
    }
  };

  const handleFontSizeChange = (e) => {
    const value = parseInt(e.target.value, 10);
    setFontSize(value);
    if (selectedObject && selectedObject.type === "text") {
      selectedObject.set({ fontSize: value });
      canvas.renderAll();
    }
  };

  //   const handleDiameterChange = (e) => {
  //     const value = e.target.value.replace(/./g, "");
  //     const int = parseInt(value, 10);
  //     setDiameter(int);
  //     if (selectedObject && selectedObject.type === "circle") {
  //       selectedObject.set({ scaleX: int / (selectedObject.radius * 2) });
  //       canvas.renderAll();
  //     }
  //   };

  const handleColorChange = (e) => {
    const newColor = e.target.value;
    setBgColor(newColor);
    if (selectedObject) {
      selectedObject.set({ fill: newColor });
      canvas.renderAll();
    }
  };

  return (
    <div className="settings">
      {selectedObject && selectedObject.type === "rect" && (
        <div className="setting-group">
          <label>Width:</label>
          <input type="number" value={width} onChange={handleWidthChange} />
          <label>Height:</label>
          <input type="number" value={height} onChange={handleHeightChange} />

          <label>Background Color:</label>
          <input type="color" value={bgColor} onChange={handleColorChange} />
        </div>
      )}

      {selectedObject?.type === "text" && (
        <div className="setting-group">
          <label>Text:</label>
          <input type="text" value={textValue} onChange={handleTextChange} />
          <label>Font Size:</label>
          <input
            type="number"
            value={fontSize}
            onChange={handleFontSizeChange}
          />
          <label>Color:</label>
          <input type="color" value={bgColor} onChange={handleColorChange} />
        </div>
      )}
    </div>
  );
};

export default Setting;
