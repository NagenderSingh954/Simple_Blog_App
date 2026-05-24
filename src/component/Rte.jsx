import React from 'react'
import { Editor } from '@tinymce/tinymce-react'
import { Controller } from 'react-hook-form'

function Rte({
  name,
  control,
  label,
  defaultValue = '',
  ...rest
}) {
  return (
    <>
      <div className='w-full'>
      {label && <label className='inline-block mb-1 pl-1'>{label}</label>}
      <Controller
        name={name || 'content'}
        control={control}
        render={({ field: { onChange } }) => (
          <Editor
             apiKey='35xdmrjhjk09ui6o8dv3pvu0zcecttuyupmrho75h7sfl5em'
            initialValue={defaultValue}
            init={
              {
                branding: false,
                height: 800,
                menubar: true,
                plugins: [
                  'accordion',
                  'advlist',
                  'anchor',
                  'autolink',
                  'autoresize',
                  'autosave',
                  'charmap',
                  'code',
                  'codesample',
                  'directionality',
                  'emoticons',
                  'fullscreen',
                  'help',
                  'hr',
                  'image',
                  'importcss',
                  'insertdatetime',
                  'link',
                  'lists',
                  'media',
                  'nonbreaking',
                  'pagebreak',
                  'preview',
                  'quickbars',
                  'save',
                  'searchreplace',
                  'table',
                  'template',
                  'visualblocks',
                  'visualchars',
                  'wordcount'
                ],
                toolbar: 'undo redo | formatselect | bold italic backcolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | removeformat | help',
                content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }'
              }
            }
            onEditorChange={onChange}
          />
        )}
      />
  </div>
    </>
  )
}

export default Rte