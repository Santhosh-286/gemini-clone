import React, { useContext, useRef } from "react";
import ReactMarkdown from "react-markdown";
import "./Main.css";
import { assets } from "../../assets/assets";
import { Context } from "../../context/Context";
import startVoiceInput from "./voiceInput";
import remarkGfm from "remark-gfm";

const Main = () => {
  const {
    onSent,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    img,
    setImg,
    inputImage,
    setInputImage,
    resultImage,
    handleImageUpload,
  } = useContext(Context);

  const imageRef = useRef(null);

  // const handleImageUpload = (e) => {
  //   const file = e.target.files[0];
  //   if (!file) return;
  //   setImg(file);
  // };

  return (
    <div className="main">
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon_1} alt="" />
      </div>

      <div className="main-container">
        {!showResult ? (
          <>
            <div className="greet">
              <p>
                <span>Hello, Sandy</span>
              </p>
              <p>How can I help you today?</p>
            </div>
            <div className="cards">
              <div className="card">
                <p>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Doloremque, at.
                </p>
                <img src={assets.compass_icon} alt="" />
              </div>
              <div className="card">
                <p>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Doloremque, at.
                </p>
                <img src={assets.bulb_icon} alt="" />
              </div>
              <div className="card">
                <p>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Doloremque, at.
                </p>
                <img src={assets.message_icon} alt="" />
              </div>
              <div className="card">
                <p>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Doloremque, at.
                </p>
                <img src={assets.code_icon} alt="" />
              </div>
            </div>
          </>
        ) : (
          <div className="result">
            <div className="result-title">
              {/* <img src={assets.user_icon_1} alt="" /> */}
              <p>{recentPrompt}</p>
            </div>

            <div className="result-data">
              {resultImage && (
                <div className="result-image">
                  <img src={resultImage} alt="Uploaded" />
                </div>
              )}

              {loading ? (
                <div className="loader">
                  <img src={assets.gemini_icon} alt="" />

                  <hr />
                  <hr />
                  <hr />
                </div>
              ) : (
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    a: ({ ...props }) => (
                      <a
                        {...props}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="md-link"
                      />
                    ),
                  }}
                >
                  {resultData}
                </ReactMarkdown>
              )}
            </div>
          </div>
        )}

        <div className="main-bottom">
          <div className="search-box">
            {inputImage && (
              <div className="image-preview">
                <img src={inputImage} alt="Preview" />
                <span
                  onClick={() => {
                    if (inputImage) URL.revokeObjectURL(inputImage);
                    setImg(null);
                    setInputImage(null);
                    imageRef.current.value = "";
                  }}
                >
                  ×
                </span>
              </div>
            )}

            <input
              type="text"
              value={input}
              placeholder="Enter prompt here"
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !loading && (input.trim() || img)) {
                  onSent();

                  if (imageRef.current) {
                    imageRef.current.value = "";
                  }
                }
              }}
            />

            <input
              type="file"
              accept="image/*"
              ref={imageRef}
              onChange={handleImageUpload}
              hidden
            />

            <div>
              {input || img ? (
                <img
                  src={assets.send_icon}
                  onClick={() => {
                    if (!loading) {
                      onSent();
                      if (imageRef.current) imageRef.current.value = "";
                    }
                  }}
                />
              ) : (
                <>
                  <img
                    src={assets.gallery_icon}
                    onClick={() => imageRef.current.click()}
                  />
                  <img
                    src={assets.mic_icon}
                    alt="Mic"
                    onClick={() => startVoiceInput(setInput)}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
