import { createContext, useState } from "react";
import runChat from "../../config/gemini";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");
  const [img, setImg] = useState(null); // base64
  const [inputImage, setInputImage] = useState(null);
  const [resultImage, setResultImage] = useState(null);

  const newChat = () => {
    setShowResult(false);
    setResultData("");
    setInput("");

    if (inputImage) URL.revokeObjectURL(inputImage);
    if (resultImage) URL.revokeObjectURL(resultImage);

    setImg(null);
    setInputImage(null);
    setResultImage(null);
  };

  const handleImageUpload = (e) => {
    console.log(e.target.files);
    const file = e.target.files[0];
    if (!file) return;

    if (inputImage) URL.revokeObjectURL(inputImage);

    // preview
    const previewUrl = URL.createObjectURL(file);
    setInputImage(previewUrl);

    // convert to base64 (for Gemini)
    const reader = new FileReader();
    reader.onloadend = () => {
      setImg(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const onSent = async (prompt) => {
    const finalInput = prompt ?? input;
    if (!finalInput.trim() && !img) return;

    setLoading(true);
    setShowResult(true);
    setResultData("");

    // move img from input to result(content section)
    if (inputImage) {
      setResultImage(inputImage);
      setInputImage(null);
    } else {
      setResultImage(null);
    }

    try {
      setPrevPrompts((prev) => [...prev, finalInput]);
      setRecentPrompt(finalInput);

      const result = await runChat({
        text: finalInput,
        image: img,
      });

      setResultData(result);
    } catch (error) {
      console.error(error);
      setResultData("Something went wrong. Please try again.");
    }

    setLoading(false);
    setInput("");
    setImg(null);
    // DO NOT clear imagePreview here
    // Gemini shows image + result together
  };

  const contextValue = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    setRecentPrompt,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    newChat,
    img,
    setImg,
    inputImage,
    setInputImage,
    resultImage,
    setResultImage,
    handleImageUpload,
  };

  return (
    <Context.Provider value={contextValue}>{props.children}</Context.Provider>
  );
};

export default ContextProvider;
