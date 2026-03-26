import {useState} from 'react'

export default function ImageUpload({setImage}){
    const [preview, setPreview] = useState(null)

    const handleUpload = (e) => {
        const file = e.target.files[0]
        const imageURL = URL.createObjectURL(file)

        setPreview(imageURL)
        setImage(imageURL)
        console.log(preview)
    }

    return(
        <div>
            <input type = "file" onChange={handleUpload}/>
            {preview && <img src={preview} alt = "preview" width = "200"/>}
        </div>
    )
}