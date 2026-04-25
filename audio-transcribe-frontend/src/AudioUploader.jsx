import React, { useState } from "react";
import axios from "axios";

const AudioUploader = () => {
  const [file, setFile] = useState(null);
  const [transcription, setTrancription] = useState("");

  const handleFileChange = (e) => {
    if (!e.target.files || e.target.files.length === 0) return;

    setFile(e.target.files[0]);
  };

  const handlerUpload = async () => {
    if (!file) {
      console.error("No file selected");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const result = await axios.post(
        "http://localhost:8080/api/transcribe",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      setTrancription(result.data);
    } catch (error) {
      console.error("Error transcribing audio", error);
    }
  };

  return (
    <div className="max-w-1/2 text-black m-auto p-7 border border-[#dd] rounded-[10px] items-center font-serif bg-white ">
      <h1 className="text-3xl font-serif text-center font-semibold mb-5 text-black">
        Audio to Text Transcriber
      </h1>
      <div className="my-5 flex items-center text-center flex-col">
        <input
          type="file"
          accept="audio/*"
          onChange={handleFileChange}
          className="p-2.5 border bg-gray-200 border-[#ccc] rounded-[5px] cursor-pointer"
        />
      </div>
      <div className="flex-col justify-center items-center text-center">
        <button
          className="bg-blue-700  font-serif hover:bg-blue-800 transition text-white py-2.5 px-5 border-none rounded-[5px] cursor-pointer text-[16px] mt-2.5"
          onClick={handlerUpload}
        >
          Upload and Transcribe
        </button>
      </div>
      <div className="mt-7.5 text-center text-black">
        <h2 className="text-[20px] mb-2.5 text-blue-700 font-semibold font-serif">
          Transcription Result
        </h2>
        <p className="bg-[#f8f9fa] p-3.75 border border-[#ddd] rounded-md">
          {transcription}
        </p>
      </div>
    </div>
  );
};

export default AudioUploader;
