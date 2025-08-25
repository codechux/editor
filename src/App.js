import React, { useEffect, useRef, useState } from "react";
import { Canvas, Circle, FabricImage, FabricText, Rect } from "fabric";
import "./style.css";
import { CircleAlert, ImageIcon, Square, Type } from "lucide-react";
import Setting from "./settings";

function CanvasApp() {
  const canvasRef = useRef(null);
  const [canvas, setCanvas] = useState(null);

  useEffect(() => {
    if (canvasRef.current) {
      const initCanvas = new Canvas(canvasRef.current, {
        // backgroundColor: "#000",
        width: 1000,
        height: 600,
      });

      initCanvas.backgroundColor = "#fff";
      initCanvas.renderAll();
      setCanvas(initCanvas);

      return () => {
        initCanvas?.dispose();
      };
    }
  }, []);

  const addRectangle = () => {
    if (canvas) {
      const rect = new Rect({
        left: 100,
        top: 50,
        fill: "red",
        width: 100,
        height: 60,
      });
      canvas.add(rect);
      console.log("canvas", rect);
    }
  };
  const addCircle = () => {
    if (canvas) {
      const circle = new Circle({
        left: 100,
        top: 50,
        radius: 50,
        fill: "yellow",
      });
      canvas.add(circle);
      console.log("canvas", circle);
    }
  };

  const addText = () => {
    if (canvas) {
      const text = new FabricText("Hello world", {
        left: 150,
        top: 150,
        fontSize: 24,
        fill: "black",
      });
      canvas.add(text);
      canvas.renderAll();
    }
  };

  const addImage = () => {
    if (!canvas) return;
    FabricImage.fromURL(
      "https://picsum.photos/200",
      { crossOrigin: "anonymous" },
      {
        left: 300,
        top: 200,
        scaleX: 0.5,
        scaleY: 0.5,
      }
    ).then((img) => {
      canvas.add(img);
      canvas.renderAll();
    });
  };
  return (
    <div className="App">
      <div className="shapes">
        <button onClick={addRectangle}>
          <Square fill="true" />
        </button>
        <button onClick={addCircle}>
          <CircleAlert fill="true" />
        </button>
        <button onClick={addText}>
          <Type />
        </button>
        <button onClick={addImage}>
          <ImageIcon />
        </button>
      </div>

      <canvas id="canvas" ref={canvasRef}></canvas>
      <Setting canvas={canvas} />
    </div>
  );
}

export default CanvasApp;
