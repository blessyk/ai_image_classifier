import React from 'react'

export default function PredictionResult({predictions}) {
  return (
    <div>
        <h3>Predictions:</h3>
        {predictions.map((item, index) => (
            <p key ={index}>
                {item.className} - {(item.probability * 100).toFixed(3)}%

            </p>
        ))}
    </div>
  )
}
