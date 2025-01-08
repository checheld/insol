'use client'

import { ChangeEvent, FC, useEffect, useState } from 'react'
import './styles.sass'

interface IProps {
  onFilesSelected: (arg: File[]) => void
}

const FilesInput: FC<IProps> = ({ onFilesSelected }) => {
  const [files, setFiles] = useState<File[]>([])

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    console.log(typeof event)
    const selectedFiles = event.target.files
    if (selectedFiles && selectedFiles.length > 0) {
      const newFiles = Array.from(selectedFiles) as File[]
      setFiles(prevFiles => [...prevFiles, ...newFiles])
    }
  }
  const handleDrop = (event: any) => {
    event.preventDefault()
    const droppedFiles = event.dataTransfer.files
    if (droppedFiles.length > 0) {
      const newFiles = Array.from(droppedFiles) as File[]
      setFiles(prevFiles => [...prevFiles, ...newFiles])
    }
  }

  const handleRemoveFile = (index: number) => {
    setFiles(prevFiles => prevFiles.filter((_, i) => i !== index))
  }

  useEffect(() => {
    onFilesSelected(files)
  }, [files, onFilesSelected])

  return (
    <div className='filesInput' onDrop={handleDrop} onDragOver={event => event.preventDefault()}>
      <div className='filesInput__container'>
        <input id='file-input' type='file' name='file' onChange={handleFileChange} multiple />
        <span>... or drag and drop files here or </span>
        <label htmlFor='file-input'>click to upload</label>
      </div>
      {files.length > 0 && (
        <div className='filesInput__list'>
          {files.map((file, index) => (
            <div className='filesInput__item' key={index}>
              <div className='filesInput__item__type'>File</div>
              <div className='filesInput__item__close' onClick={() => handleRemoveFile(index)}>
                X
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default FilesInput
