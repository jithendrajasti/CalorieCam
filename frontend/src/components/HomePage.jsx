import React, { useState, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { Camera } from "lucide-react";

const HomePage = () => {
  const { isAuthenticated } = useAuth();
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [foodData, setFoodData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreviewImage(URL.createObjectURL(file));
      setFoodData(null);
      setError("");
    }
  };

  const handleImageUpload = async () => {
    if (!isAuthenticated) {
      setError("Please log in to upload an image.");
      return;
    }
    if (!selectedFile) {
      setError("Please select an image first.");
      return;
    }

    setIsLoading(true);
    setError("");
    setFoodData(null);

    // Simulated API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    try {
      const mockData = {
        foodName: "Apple",
        calories: 95,
      };
      setFoodData(mockData);
    } catch (err) {
      setError("Failed to analyze the image. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCameraClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="p-4 mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-2 text-center">
        Food Calorie Analyzer
      </h2>
      <p className="text-gray-600 mb-6 text-center">
        Upload a picture of your food to get its name and calorie information.
      </p>

      {/* Upload controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center gap-4 mb-6">
        {/* Hidden input */}
        <input
          type="file"
          accept="image/*"
          capture="environment"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
        />

        <div className="flex max-sm:flex-col gap-2 w-full justify-center items-center">
          {/* Camera Icon Button */}
          <button
            onClick={handleCameraClick}
            className="flex items-center justify-center w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-md"
          >
            <Camera className="w-6 h-6" />
          </button>

          {/* Analyze Button */}
          <button
            onClick={handleImageUpload}
            disabled={isLoading || !selectedFile}
            className="w-full sm:w-auto px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition duration-200 shadow-md disabled:bg-gray-400 disabled:cursor-not-allowed max-sm:w-40"
          >
            {isLoading ? "Analyzing..." : "Get Calories"}
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="p-4 bg-red-100 text-red-700 border border-red-300 rounded-lg mb-6 text-center">
          {error}
        </div>
      )}

      {/* Results Section */}
      <div className="flex flex-col items-center gap-6">
        {previewImage && (
          <div className="flex justify-center mb-4">
            <img
              src={previewImage}
              alt="Food preview"
              className="w-full max-w-sm h-auto rounded-lg shadow-md object-cover"
              style={{ maxHeight: "320px" }}
            />
          </div>
        )}

        {foodData && (
          <div className="p-6 bg-green-50 border border-green-200 rounded-lg shadow-sm w-full sm:w-3/5">
            <h3 className="text-2xl font-extrabold text-gray-600 mb-4 text-center">
              Analysis Result
            </h3>
            <div className="space-y-4">
              <div className="flex justify-center items-center gap-3">
                <span className="text-gray-600 font-medium">Food Item:</span>
                <span className="text-2xl font-bold text-gray-900 ">
                  {foodData.foodName}
                </span>
              </div>
              <div className="flex justify-center items-center gap-3">
                <span className="text-gray-600 font-medium">
                  Estimated Calories:
                </span>
                <span className="text-3xl font-bold text-green-700 flex gap-2 items-center">
                  {foodData.calories}
                  <span className="text-lg text-gray-700">kcal</span>
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePage;
