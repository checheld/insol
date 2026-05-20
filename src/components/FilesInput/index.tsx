'use client'

import { ChangeEvent, FC, useEffect, useState } from 'react'

import './styles.sass'
import { Attachment } from '@/common/interfaces'

interface IProps {
  isCleared: boolean
  onFilesSelected: (arg: Attachment[]) => void
}

const FilesInput: FC<IProps> = ({ isCleared, onFilesSelected }) => {
  const [files, setFiles] = useState<Attachment[]>([])

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files
    if (selectedFiles && selectedFiles.length > 0) {
      Promise.all(
        Array.from(selectedFiles).map(async file => ({
          filename: file.name,
          Base64Content: Buffer.from(await file.arrayBuffer()).toString('base64'),
          contentType: file.type
        }))
      ).then(filesArray => {
        setFiles(prevFiles => [...prevFiles, ...filesArray])
      })
    }
  }
  const handleDrop = (event: any) => {
    event.preventDefault()
    const droppedFiles = event.dataTransfer.files as FileList
    if (droppedFiles.length > 0) {
      Promise.all(
        Array.from(droppedFiles).map(async file => ({
          filename: file.name,
          Base64Content: Buffer.from(await file.arrayBuffer()).toString('base64'),
          contentType: file.type
        }))
      ).then(filesArray => {
        setFiles(prevFiles => [...prevFiles, ...filesArray])
      })
    }
  }

  const handleRemoveFile = (index: number) => {
    setFiles(prevFiles => prevFiles.filter((_, i) => i !== index))
  }

  useEffect(() => {
    onFilesSelected(files)
  }, [files, onFilesSelected])

  useEffect(() => {
    if (isCleared) setFiles([])
  }, [isCleared])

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
