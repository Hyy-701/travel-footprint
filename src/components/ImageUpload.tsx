import { useRef, useState } from 'react'
import { supabase } from '../lib/supabase'

interface Props {
  photos: string[]
  onChange: (urls: string[]) => void
}

export default function ImageUpload({ photos, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploading(true)
    const urls: string[] = []

    for (const file of Array.from(files)) {
      const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${file.name.split('.').pop()}`
      const { data, error } = await supabase.storage
        .from('travel-photos')
        .upload(name, file)

      if (error) {
        alert('上传失败: ' + error.message)
        setUploading(false)
        return
      }
      if (data) {
        const { data: { publicUrl } } = supabase.storage.from('travel-photos').getPublicUrl(data.path)
        urls.push(publicUrl)
      }
    }

    onChange([...photos, ...urls])
    setUploading(false)
    if (inputRef.current) inputRef.current.value = ''
  }

  const removePhoto = (index: number) => {
    onChange(photos.filter((_, i) => i !== index))
  }

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-2">
        {photos.map((url, i) => (
          <div key={i} className="relative w-20 h-20 rounded-md overflow-hidden border border-gray-200">
            <img src={url} alt="" className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => removePhoto(i)}
              className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs flex items-center justify-center cursor-pointer"
            >
              x
            </button>
          </div>
        ))}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleUpload}
        className="hidden"
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className="text-sm text-primary-600 border border-primary-300 rounded-md px-3 py-1 hover:bg-primary-50 transition-colors disabled:opacity-50 cursor-pointer"
      >
        {uploading ? '上传中...' : '+ 添加照片'}
      </button>
    </div>
  )
}
