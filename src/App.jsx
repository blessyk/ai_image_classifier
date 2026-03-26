import { useEffect, useState } from "react";
import ImageUpload from "./component/ImageUpload";
import PredictionResult from "./component/PredictionResult";
import { loadModel, predictImage } from "./utils/model"

function App() {
  const [image, setImage] = useState(null)
  const [predictions, setPredictions] = useState([])

  useEffect(() => {
    loadModel()
  }, [])

  const handlePredict = async () => {
    const img = document.getElementById("uploadedImage")
    const results = await predictImage(img)
    setPredictions(results)
  }

  return (
    <div>
      <h1>AI Image Classifier</h1>
      <ImageUpload setImage={setImage} />
      {image && (
        <>
          <img
            id="uploadedImage"
            src={image}
            alt="uploaded"
            width="200"
          /><br />
          <button onClick={handlePredict}>Predict</button>
        </>
      )}
      <PredictionResult predictions={predictions} />
    </div>
  )
}

export default App;