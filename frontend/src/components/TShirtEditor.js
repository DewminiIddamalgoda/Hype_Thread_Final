// export default TShirtEditor;
import React, {
  useEffect,
  useRef,
  useState,
  forwardRef,
  useImperativeHandle,
} from "react";
import "./TShirtEditor.css";

const CANVAS_SIZE = 1024; // resolution for shirt textures

function createOffscreenCanvas() {
  const c = document.createElement("canvas");
  c.width = CANVAS_SIZE;
  c.height = CANVAS_SIZE;
  return c;
}

const TShirtEditor = forwardRef(({ initial = {} }, ref) => {
  // offscreen canvases (front & back)
  const frontCanvas = useRef(createOffscreenCanvas());
  const backCanvas = useRef(createOffscreenCanvas());

  // visible canvas for live editing
  const previewRef = useRef(null);

  const [side, setSide] = useState("front"); // 'front' | 'back'
  const [shirtColor, setShirtColor] = useState(initial.color || "#ffffff");

  const [textProps, setTextProps] = useState({
    front: {
      text: initial.frontText || "",
      font: "48px Arial",
      color: "#000000",
      x: 0.5,
      y: 0.25,
    },
    back: {
      text: initial.backText || "",
      font: "48px Arial",
      color: "#000000",
      x: 0.5,
      y: 0.25,
    },
  });

  const [imgProps, setImgProps] = useState({
    front: { img: null, x: 0.5, y: 0.6, scale: 0.4 },
    back: { img: null, x: 0.5, y: 0.6, scale: 0.4 },
  });

  const dragState = useRef({ dragging: false, type: null, startX: 0, startY: 0 });

  // draw canvas helper
  const drawToCanvas = (canvasEl, sideKey) => {
    const ctx = canvasEl.getContext("2d");
    ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);

    // base shirt color
    ctx.fillStyle = shirtColor;
    ctx.fillRect(0, 0, canvasEl.width, canvasEl.height);

    // image
    const imgP = imgProps[sideKey];
    if (imgP && imgP.img) {
      const img = imgP.img;
      const imgW = canvasEl.width * imgP.scale;
      const imgH = (img.height / img.width) * imgW;
      ctx.drawImage(
        img,
        imgP.x * canvasEl.width - imgW / 2,
        imgP.y * canvasEl.height - imgH / 2,
        imgW,
        imgH
      );
    }

    // text
    const t = textProps[sideKey];
    if (t && t.text) {
      ctx.fillStyle = t.color;
      ctx.font = t.font;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(t.text, t.x * canvasEl.width, t.y * canvasEl.height);
    }
  };

  const updatePreview = () => {
    const preview = previewRef.current;
    if (!preview) return;
    const ctx = preview.getContext("2d");
    const source = side === "front" ? frontCanvas.current : backCanvas.current;
    ctx.clearRect(0, 0, preview.width, preview.height);
    ctx.drawImage(source, 0, 0, preview.width, preview.height);
  };

  useEffect(() => {
    drawToCanvas(frontCanvas.current, "front");
    drawToCanvas(backCanvas.current, "back");
    updatePreview();
  }, [shirtColor, textProps, imgProps, side]);

  // expose methods for parent (save/load/export)
  useImperativeHandle(ref, () => ({
    async getTextures() {
      const frontBlob = await new Promise((res) =>
        frontCanvas.current.toBlob(res, "image/png")
      );
      const backBlob = await new Promise((res) =>
        backCanvas.current.toBlob(res, "image/png")
      );
      return {
        frontBlob,
        backBlob,
        meta: {
          color: shirtColor,
          frontText: textProps.front.text,
          backText: textProps.back.text,
        },
      };
    },
    async loadDesign(design) {
      if (!design) return;
      setShirtColor(design.color || "#ffffff");
      setTextProps({
        front: {
          text: design.frontText || "",
          font: "48px Arial",
          color: "#000000",
          x: 0.5,
          y: 0.25,
        },
        back: {
          text: design.backText || "",
          font: "48px Arial",
          color: "#000000",
          x: 0.5,
          y: 0.25,
        },
      });
    },
    // added for compatibility with parent
    exportDesign: () => {
      return {
        color: shirtColor,
        frontUrl: frontCanvas.current.toDataURL("image/png"),
        backUrl: backCanvas.current.toDataURL("image/png"),
        frontText: textProps.front.text,
        backText: textProps.back.text,
      };
    },
  }));

  // image upload
  const onImageFile = (sideKey, file) => {
    if (!file) return;
    const img = new Image();
    img.src = URL.createObjectURL(file);
    img.onload = () => {
      setImgProps((prev) => ({
        ...prev,
        [sideKey]: { ...prev[sideKey], img },
      }));
    };
  };

  // drag events
  useEffect(() => {
    const canvas = previewRef.current;
    if (!canvas) return;

    const rect = () => canvas.getBoundingClientRect();

    const toNormalized = (clientX, clientY) => {
      const r = rect();
      return {
        x: (clientX - r.left) / r.width,
        y: (clientY - r.top) / r.height,
      };
    };

    const mdown = (e) => {
      const p = toNormalized(e.clientX, e.clientY);
      dragState.current = {
        dragging: true,
        type: "text",
        startX: p.x,
        startY: p.y,
      };
    };

    const mmove = (e) => {
      if (!dragState.current.dragging) return;
      const p = toNormalized(e.clientX, e.clientY);
      const dx = p.x - dragState.current.startX;
      const dy = p.y - dragState.current.startY;

      setTextProps((prev) => ({
        ...prev,
        [side]: {
          ...prev[side],
          x: Math.min(Math.max(prev[side].x + dx, 0), 1),
          y: Math.min(Math.max(prev[side].y + dy, 0), 1),
        },
      }));

      dragState.current.startX = p.x;
      dragState.current.startY = p.y;
    };

    const mup = () => {
      dragState.current.dragging = false;
    };

    canvas.addEventListener("mousedown", mdown);
    window.addEventListener("mousemove", mmove);
    window.addEventListener("mouseup", mup);

    return () => {
      canvas.removeEventListener("mousedown", mdown);
      window.removeEventListener("mousemove", mmove);
      window.removeEventListener("mouseup", mup);
    };
  }, [side]);

  return (
    <div className="tshirt-editor-container">
      <div className="editor-top-controls">
        <button
          onClick={() => setSide("front")}
          className={`side-button ${side === "front" ? "active" : ""}`}
        >
          Front
        </button>
        <button
          onClick={() => setSide("back")}
          className={`side-button ${side === "back" ? "active" : ""}`}
        >
          Back
        </button>
        <label className="color-picker-label">
          Shirt Color
          <input
            type="color"
            value={shirtColor}
            onChange={(e) => setShirtColor(e.target.value)}
            className="color-picker-input"
          />
        </label>
      </div>

      <canvas
        ref={previewRef}
        width={512}
        height={512}
        className="editor-canvas"
      />

      <div className="editor-bottom-controls">
        <div className="control-group">
          <h4>✏️ Text ({side})</h4>
          <input
            value={textProps[side].text}
            onChange={(e) =>
              setTextProps((p) => ({
                ...p,
                [side]: { ...p[side], text: e.target.value },
              }))
            }
            placeholder="Enter text"
            className="text-input"
          />
          <input
            type="color"
            value={textProps[side].color}
            onChange={(e) =>
              setTextProps((p) => ({
                ...p,
                [side]: { ...p[side], color: e.target.value },
              }))
            }
            className="color-input-small"
          />
        </div>
        <div className="control-group">
          <h4>🖼️ Image ({side})</h4>
          <div className="file-input-wrapper">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => onImageFile(side, e.target.files[0])}
              className="file-input"
            />
          </div>
          <div className="scale-control">
            <label className="scale-label">Scale</label>
            <input
              type="range"
              min="0.05"
              max="1.2"
              step="0.01"
              value={imgProps[side].scale}
              onChange={(e) =>
                setImgProps((p) => ({
                  ...p,
                  [side]: { ...p[side], scale: parseFloat(e.target.value) },
                }))
              }
              className="scale-slider"
            />
          </div>
        </div>
      </div>
    </div>
  );
});

export default TShirtEditor;