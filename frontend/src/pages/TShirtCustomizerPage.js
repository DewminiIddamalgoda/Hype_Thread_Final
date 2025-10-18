
import React, { useRef, useState } from "react";
import TShirtEditor from "../components/TShirtEditor";
import TShirt360Viewer from "../components/TShirt360Viewer";
import PreDesignList from "../components/PreDesignList";
import Header from "../components/Header";
import Footer from "../components/Footer";
import api from "../api/api";
import "./TShirtCustomizerPage.css";


export default function TShirtCustomizerPage() {
  const editorRef = useRef(null);
  const [selectedDesign, setSelectedDesign] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const [viewerProps, setViewerProps] = useState({
    modelUrl: "/models/tshirt.glb", // make sure GLB is at public/models/tshirt.glb
    color: "#ffffff",
    frontUrl: null,
    backUrl: null,
    scale: 1,
  });

  // when Edit is clicked from list: load design into editor and set viewer textures
  const handleSelect = async (design) => {
    setSelectedDesign(design);
    if (editorRef.current && editorRef.current.loadDesign) {
      await editorRef.current.loadDesign(design);
    }
    setViewerProps({
      ...viewerProps,
      color: design.color || "#ffffff",
      frontUrl: design.frontTexturePath || null,
      backUrl: design.backTexturePath || null,
      scale: design.scale || 1,
    });
  };

  // Save (create or update)
  const handleSave = async () => {
    if (!editorRef.current) return alert("Editor not ready");

    const { color, frontUrl, backUrl, frontText, backText } =
      editorRef.current.exportDesign() || {};

    function dataURLtoFile(dataUrl, filename) {
      if (!dataUrl) return null;
      const arr = dataUrl.split(",");
      if (arr.length !== 2) return null;
      const mime = arr[0].match(/:(.*?);/)[1];
      const bstr = atob(arr[1]);
      let n = bstr.length;
      const u8arr = new Uint8Array(n);
      while (n--) u8arr[n] = bstr.charCodeAt(n);
      return new File([u8arr], filename, { type: mime });
    }

    const formData = new FormData();
    formData.append("name", selectedDesign?.name || "My Shirt");
    formData.append("color", color || "#ffffff");
    formData.append("sizeLabel", selectedDesign?.sizeLabel || "M");
    formData.append("scale", selectedDesign?.scale || 1);
    formData.append("frontText", frontText || "");
    formData.append("backText", backText || "");

    const frontFile = dataURLtoFile(frontUrl, "front.png");
    if (frontFile) formData.append("frontTexture", frontFile);

    const backFile = dataURLtoFile(backUrl, "back.png");
    if (backFile) formData.append("backTexture", backFile);

    for (let pair of formData.entries()) {
      console.log("FORM DATA:", pair[0], pair[1]);
    }

    try {
      let res;
      if (selectedDesign && selectedDesign._id) {
        // update existing
        res = await api.updateTShirt(selectedDesign._id, formData);
      } else {
        // create new
        res = await api.createTShirt(formData);
      }

      const saved = res?.item || res || res?.data?.item || res?.data || res;
      const result =
        saved && saved._id
          ? saved
          : saved?.item
          ? saved.item
          : saved?.data?.item || saved;

      alert("✅ Saved design!");
      console.log("Saved doc:", result);

      setSelectedDesign(result);
      setViewerProps((v) => ({
        ...v,
        color: result?.color || color || v.color,
        scale: result?.scale || v.scale,
        frontUrl: result?.frontTexturePath || frontUrl,
        backUrl: result?.backTexturePath || backUrl,
      }));

      setRefreshKey((k) => k + 1); // reload list
    } catch (err) {
      console.error("❌ Save error:", err.response?.data || err.message || err);
      alert("❌ Failed to save design");
    }
  };

  // preview update from editor
  const handleUpdatePreview = async () => {
    if (!editorRef.current) return;
    const { frontBlob, backBlob, meta } = await editorRef.current.getTextures();

    const frontUrl = frontBlob ? URL.createObjectURL(frontBlob) : null;
    const backUrl = backBlob ? URL.createObjectURL(backBlob) : null;
    setViewerProps((v) => ({
      ...v,
      color: meta.color,
      frontUrl,
      backUrl,
    }));

    setTimeout(() => {
      if (frontUrl) URL.revokeObjectURL(frontUrl);
      if (backUrl) URL.revokeObjectURL(backUrl);
    }, 60000);
  };

  return (
    <>
      <Header />
      <div className="customizer-page">
        <div className="customizer-header">
          <h1 className="customizer-title">Hype Thread — Customizer</h1>
        </div>

        <div className="customizer-grid">
          {/* Middle column: 360 Viewer */}
          <div className="viewer-section">
            <h2 className="section-title">🌀 360° Preview</h2>
            <TShirt360Viewer
              modelUrl={viewerProps.modelUrl}
              color={viewerProps.color}
              frontUrl={viewerProps.frontUrl}
              backUrl={viewerProps.backUrl}
              scale={viewerProps.scale}
            />
            <div className="viewer-controls">
              <button onClick={handleUpdatePreview} className="btn-update">
                Update Preview
              </button>
              <button onClick={handleSave} className="btn-save">
                Save Design
              </button>
            </div>
          </div>

          {/* Right column: Editor */}
          <div className="editor-section">
            <h2 className="section-title">✏️ Editor</h2>
            <TShirtEditor ref={editorRef} initial={selectedDesign || {}} />
          </div>
        </div>

        {/* Pre-Designs List */}
        <div className="predesigns-section">
          <h2 className="section-title">📦 Pre-Designs</h2>
          <PreDesignList
            onSelect={handleSelect}
            onDelete={(id) => {
              if (selectedDesign && selectedDesign._id === id) {
                setSelectedDesign(null);
              }
              setRefreshKey((k) => k + 1); // refresh list
            }}
            refreshSignal={refreshKey}
          />
        </div>
      </div>
      <Footer />
    </>
  );
}
